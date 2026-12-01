# Copyright (c) 2026 siwekpio
# SPDX-License-Identifier: GPL-3.0-only
"""Pure REQNET protocol parsing and validation, intentionally HA-independent."""
from __future__ import annotations

import json
from datetime import datetime
import math
import re

from .const import BYPASS_LABELS, MODE_LABELS
from .alarm_details import ALARM_DETAILS

MAC_PATTERN = re.compile(r"^[0-9A-F]{2}(?::[0-9A-F]{2}){5}$")


def normalize_mac(value: str) -> str:
    """Accept colon, dash or compact MAC; reject malformed topic components."""
    raw = re.sub(r"[^0-9a-fA-F]", "", value.strip()).upper()
    if len(raw) != 12 or not re.fullmatch(r"[0-9A-F]{12}", raw):
        raise ValueError("Invalid MAC address")
    mac = ":".join(raw[i:i + 2] for i in range(0, 12, 2))
    if not MAC_PATTERN.fullmatch(mac):
        raise ValueError("Invalid MAC address")
    return mac


def decode_work(payload: str | bytes) -> list:
    document = json.loads(payload)
    if not isinstance(document, dict) or document.get("CurrentWorkParametersResult") is not True:
        raise ValueError("CurrentWorkParametersResult is not true")
    values = document.get("Values")
    if not isinstance(values, list) or len(values) < 84:
        raise ValueError("REQNET Values requires at least 84 elements")
    return values


def decode_temperatures(payload: str | bytes) -> dict:
    document = json.loads(payload)
    fields = ("IntakeTemp", "SupplyTemp", "ExtractTemp", "LauncherTemp")
    if (not isinstance(document, dict) or document.get("CurrentTemperaturesResult", True) is not True
            or not any(key in document for key in fields)
            or any(isinstance(document[key], (list, dict)) for key in fields if key in document)):
        # Temperature fields are scalars; nested JSON is malformed telemetry,
        # and should not be retained in a coordinator's last sample.
        raise ValueError("Invalid CurrentTemperaturesResult")
    return document


def num(values: list | None, index: int) -> float | None:
    if values is None or len(values) <= index or values[index] is None or isinstance(values[index], bool):
        return None
    try:
        value = float(values[index])
        return value if math.isfinite(value) else None
    except (TypeError, ValueError, OverflowError):
        # An invalid (but JSON-parseable) huge integer is not telemetry.
        return None


def intval(values: list | None, index: int) -> int | None:
    number = num(values, index)
    if number is None or not number.is_integer():
        return None
    return int(number)


# Only the model association verified on a physical reQ device is enabled.
# Other codes remain raw diagnostics until their local API mapping is verified.
VERIFIED_MODELS = {6: ("reQ V.400 HRV", "HRV", 400)}


def bounded_int(value, low=0, high=2147483647):
    """Validate an integer protocol field, not a boolean or an arbitrary object."""
    if isinstance(value, str):
        if not re.fullmatch(r"[0-9]{1,10}", value.strip()):
            return None
        value = int(value.strip())
    elif isinstance(value, float):
        if not math.isfinite(value) or not value.is_integer():
            return None
        value = int(value)
    if isinstance(value, bool) or not isinstance(value, int) or not low <= value <= high:
        return None
    return value


def optional_int(values, index, low=0, high=2147483647):
    return bounded_int(values[index], low, high) if values is not None and len(values) > index else None


ALARM_LABELS = {code: detail["label"] for code, detail in ALARM_DETAILS.items()}


def alarm_label(code):
    if code is None:
        return "Brak danych"
    if code == 0:
        return "Brak aktywnego kodu"
    return ALARM_LABELS.get(code, "Nieznany kod")


def decode_message_history(payload: str | bytes) -> dict:
    """Documented device log (max 15 rows); do not infer empty from missing Rows.

    Device wall-clock time, not HA UTC. Two-digit year is displayed as 20xx.
    No inferred severity: the historic row does not identify field 40 vs 41.
    """
    if len(payload) > 16384:
        raise ValueError("Oversized history")
    doc = json.loads(payload)
    if not isinstance(doc, dict) or doc.get("GetTheListOfMessagesResult") is not True:
        raise ValueError("Invalid GetTheListOfMessagesResult")
    keys = {k for k in doc if k.isdecimal()}
    if "Rows" not in doc and not keys:
        return {"kind": "unspecified", "rows": []}
    count = bounded_int(doc.get("Rows"), 0, 15)
    if count is None or keys != {str(i) for i in range(count)}:
        raise ValueError("Invalid history row count")
    rows = []
    for i in range(count):
        raw = doc[str(i)]
        if not isinstance(raw, list) or len(raw) != 6:
            raise ValueError("Invalid history row")
        code, hour, minute, day, month, year = (bounded_int(v) for v in raw)
        if None in (code, hour, minute, day, month, year):
            raise ValueError("Invalid history fields")
        if 0 <= year <= 99:
            full_year = 2000 + year
        elif 2000 <= year <= 2099:
            full_year = year
        else:
            raise ValueError("Invalid device year")
        dt = datetime(full_year, month, day, hour, minute)
        rows.append({"code": code, "label": alarm_label(code) if code else "Kod 0",
                     "device_time": dt.isoformat(timespec="minutes"), "year_raw": year})
    return {"kind": "complete", "rows": rows}


def decode_filter_config(payload: str | bytes) -> dict:
    """Read just the documented filter fields; never expose the full configuration."""
    document = json.loads(payload)
    if not isinstance(document, dict) or document.get("GetWorkParametersResult") is not True:
        raise ValueError("GetWorkParametersResult is not true")
    values = document.get("Values")
    if not isinstance(values, list) or len(values) < 44:
        raise ValueError("Missing filter configuration fields")
    warning = optional_int(values, 42)
    cycle = optional_int(values, 43, 1)
    if warning is None or cycle is None or warning > cycle:
        raise ValueError("Invalid filter cycle or warning threshold")
    return {"cycle_days": cycle, "warning_days": warning}


# Local write safety policy, NOT a verified device/firmware limit.
FILTER_WRITE_MAX_DAYS = 365


def valid_filter_write(cycle, warning):
    return (type(cycle) is int and type(warning) is int and
            1 <= cycle <= FILTER_WRITE_MAX_DAYS and 0 <= warning < cycle)


def identify_device(work: list | None, api: dict | None) -> dict:
    """Resolve fresh MQTT/HTTP metadata without guessing unknown model or mounting codes."""
    api = api or {}
    mqtt_code = optional_int(work, 15)
    http_code = bounded_int(api.get("DeviceType"))
    # Zero is not a documented model number; preserve it as raw metadata only.
    conflict = bool(mqtt_code and http_code and mqtt_code != http_code)
    if conflict:
        code, source = None, "conflict"
    elif mqtt_code:
        code, source = mqtt_code, "MQTT"
    elif http_code is not None:
        code, source = http_code, "HTTP"
    elif mqtt_code is not None:
        code, source = mqtt_code, "MQTT"
    else:
        code, source = None, None
    model, exchanger, nominal = VERIFIED_MODELS.get(code, (None, None, None))
    mount = optional_int(work, 86)
    major, build = optional_int(work, 90, 1), optional_int(work, 91)
    firmware = f"{major}.{build}" if major is not None and build is not None else None
    http_firmware = api.get("RecuperatorSoftwareVersion")
    if firmware is None and isinstance(http_firmware, str) and re.fullmatch(r"[0-9]{1,10}(?:\.[0-9]{1,10}){0,2}", http_firmware):
        firmware = http_firmware
    wifi = optional_int(work, 93, 1)
    if wifi is None:
        wifi = bounded_int(api.get("APIVersion"), 1)
    return {"code": code, "mqtt_code": mqtt_code, "http_code": http_code,
            "source": source, "model": model, "exchanger": exchanger,
            "nominal_airflow": nominal, "max_airflow": optional_int(work, 1, 1),
            "mount_code": mount, "mount": {1: "L", 2: "R"}.get(mount),
            "firmware": firmware, "wifi_api": wifi}


def airing_remaining_seconds(work: list | None) -> int | None:
    """Reported time of an active airing cycle; never infer it from the UI.

    REQNET Values[10] selects the active mode; Values[11] and [12] are
    respectively remaining minutes and seconds. A failed/missing reading
    must not be represented as zero (which would imply completion).
    """
    if intval(work, 10) != 4:
        return None
    minutes = intval(work, 11)
    seconds = intval(work, 12)
    if minutes is None or seconds is None or not (0 <= minutes <= 95 and 0 <= seconds < 60):
        return None
    return minutes * 60 + seconds


def build_values(work: list | None, temp: dict | None) -> dict:
    """Return states keyed by logical function, never guess absent measurements."""
    result = {}
    key_map = {
        "aktualna_temperatura": 2, "predkosc_nawiewu": 3,
        "predkosc_wywiewu": 4, "zadany_nawiew_reczny": 5,
        "zadany_wyciag_reczny": 6, "wilgotnosc": 7, "co2": 8,
        "temperatura_komfortu": 67, "moc_wentylatora_nawiewnego": 81,
        "moc_wentylatora_wywiewnego": 82, "dni_do_wymiany_filtrow": 83,
    }
    for key, index in key_map.items():
        result[key] = num(work, index)
    temperatures = {
        "temperatura_czerpnia": ("IntakeTemp", 55),
        "temperatura_wyrzutnia": ("LauncherTemp", 56),
        "temperatura_nawiew": ("SupplyTemp", 57),
        "temperatura_wywiew": ("ExtractTemp", 58),
    }
    for key, (field, index) in temperatures.items():
        value = (temp or {}).get(field)
        parsed = None
        if value is not None and not isinstance(value, bool):
            try:
                candidate = float(value)
                if math.isfinite(candidate):
                    parsed = candidate
            except (ValueError, TypeError, OverflowError):
                pass
        # Work payload has matching temp fields, used when separate temp response is absent.
        result[key] = parsed if parsed is not None else num(work, index)
    mode = intval(work, 10)
    bypass = intval(work, 39)
    heater = intval(work, 72)
    power = intval(work, 0)
    result["aktualny_tryb"] = MODE_LABELS.get(mode, f"Nieznany ({mode})" if mode is not None else None)
    result["stan_bypassu"] = BYPASS_LABELS.get(bypass)
    result["grzalka_wstepna"] = heater == 1 if heater in (0, 1) else None
    result["przewietrzanie_pozostalo_sekund"] = airing_remaining_seconds(work)
    result["zasilanie"] = power == 1 if power in (0, 1) else None
    result["status_komunikat"] = (
        "Urządzenie włączone" if power == 1 else "Urządzenie wyłączone" if power == 0 else None
    )
    supply_power = result["moc_wentylatora_nawiewnego"]
    extract_power = result["moc_wentylatora_wywiewnego"]
    combined_power = (supply_power + extract_power) if supply_power is not None and extract_power is not None else None
    result["sumaryczny_pobor_mocy"] = (
        round(combined_power) if combined_power is not None and math.isfinite(combined_power) else None
    )
    intake = result["temperatura_czerpnia"]
    supply = result["temperatura_nawiew"]
    extract = result["temperatura_wywiew"]
    efficiency = None
    # A temperature ratio is not heat recovery when either air stream is stopped.
    supply_flow = result["predkosc_nawiewu"]
    extract_flow = result["predkosc_wywiewu"]
    if (power == 1 and supply_flow is not None and supply_flow > 0
            and extract_flow is not None and extract_flow > 0
            and all(x is not None for x in (intake, supply, extract))
            and bypass in (0, 2) and heater == 0):
        delta = extract - intake
        if abs(delta) >= 3.0:
            estimate = (supply - intake) / delta * 100
            if 0 <= estimate <= 100:
                efficiency = round(estimate)
    result["sprawnosc"] = efficiency
    result["max_airflow"] = num(work, 1)
    result["mode_code"] = mode
    result["bypass_code"] = bypass
    result["grzalka_code"] = heater
    result["error_code"] = optional_int(work, 40)
    result["message_code"] = optional_int(work, 41)
    return result


# Confirm a *subsequent* CurrentWorkParametersResult, never the MQTT publish.
# REQNET provides no command correlation id or explicit acknowledgement topic;
# this verifies reported state, not causal execution of the command.
def command_matches_work(function: str, payload: dict | str, work: list | None,
                         before: list | None = None) -> bool:
    """Whether a new, validated device snapshot shows the requested effect.

    A one-shot filter reset is confirmed only by a visible increase in the
    device's days-to-change reading; no inferred 90-day reset is assumed.
    """
    if work is None:
        return False
    mode = intval(work, 10)
    if function == "TurnOn":
        return intval(work, 0) == 1
    if function == "TurnOff":
        return intval(work, 0) == 0
    if function == "AutomaticMode":
        return mode == 9
    if function == "TurnOnHoliday":
        return mode == 3
    if function == "ManualMode":
        return (isinstance(payload, dict) and mode == 8 and
                num(work, 5) == payload.get("airflowvalue") and
                num(work, 6) == payload.get("valueofairextraction"))
    if function == "TurnOnAiring":
        if not isinstance(payload, dict) or mode != 4:
            return False
        seconds = airing_remaining_seconds(work)
        requested = payload.get("time")
        return (isinstance(requested, int) and not isinstance(requested, bool) and
                seconds is not None and 0 < seconds <= requested * 60)
    if function == "SetComfortTemperature":
        return (isinstance(payload, dict) and
                num(work, 67) is not None and
                isinstance(payload.get("temperature"), (int, float)) and
                not isinstance(payload.get("temperature"), bool) and
                abs(num(work, 67) - payload["temperature"]) <= 0.1)
    if function == "SetByPassMode":
        if not isinstance(payload, dict):
            return False
        requested = payload.get("mode")
        state = intval(work, 39)
        # Auto may report closed (2) or open (3), depending on the damper.
        return state in ((2, 3) if requested == 2 else (requested,))
    if function == "ReplaceFilters":
        old = num(before, 83)
        new = num(work, 83)
        return old is not None and new is not None and new >= old + 1
    return False
