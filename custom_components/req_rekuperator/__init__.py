# Copyright (c) 2026 siwekpio
# SPDX-License-Identifier: GPL-3.0-only
"""Independent reQ REQNET MQTT integration for Home Assistant."""
from __future__ import annotations

import logging
from pathlib import Path

import voluptuous as vol
from homeassistant.components import mqtt
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.exceptions import ConfigEntryNotReady, HomeAssistantError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import device_registry as dr

from .const import DOMAIN, PLATFORMS
from .coordinator import ReqCoordinator
from .protocol import update_card_preference, MODE_DEFAULTS

_LOGGER = logging.getLogger(__name__)

# Integration is configured exclusively using UI/config entries, not YAML.
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

SERVICE_SCHEMAS = {
    "temporary_mode": vol.Schema({vol.Required("entry_id"): str, vol.Required("mode"): vol.In(["airing", "cleaning", "fireplace", "holiday"]), vol.Required("duration"): int}),
    "stop_temporary_mode": vol.Schema({vol.Required("entry_id"): str, vol.Required("mode"): vol.In(["airing", "cleaning", "fireplace", "holiday"])}),
    "set_mode_factor": vol.Schema({vol.Required("entry_id"): str, vol.Required("key"): str, vol.Required("value"): int, vol.Required("expected"): int}),
    "restore_mode_defaults": vol.Schema({vol.Required("entry_id"): str, vol.Required("mode"): vol.In(tuple(MODE_DEFAULTS)), vol.Required("revision"): int}),
    "set_card_preference": vol.Schema({vol.Required("entry_id"): str, vol.Required("revision"): int, vol.Required("profile"): str, vol.Required("key"): str, vol.Required("value"): vol.Any(bool, int)}),
    "manual_airflow": vol.Schema({vol.Required("entry_id"): str,
                                   vol.Required("supply"): vol.All(vol.Coerce(int), vol.Range(min=80, max=370)),
                                   vol.Required("extract"): vol.All(vol.Coerce(int), vol.Range(min=80, max=370))}),
    "airing": vol.Schema({vol.Required("entry_id"): str,
                           vol.Required("minutes"): vol.All(vol.Coerce(int), vol.Range(min=5, max=95))}),
    "bypass": vol.Schema({vol.Required("entry_id"): str,
                           vol.Required("mode"): vol.All(vol.Coerce(int), vol.In([0, 1, 2]))}),
    "replace_filters": vol.Schema({vol.Required("entry_id"): str}),
    "refresh_message_history": vol.Schema({vol.Required("entry_id"): str}),
    "refresh_filter_config": vol.Schema({vol.Required("entry_id"): str}),
    "set_filter_config": vol.Schema({vol.Required("entry_id"): str,
                                     vol.Required("cycle_days"): int,
                                     vol.Required("warning_days"): int,
                                     vol.Required("expected_cycle_days"): int,
                                     vol.Required("expected_warning_days"): int}),
}


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    """Register explicit entry-targeted services exactly once."""
    hass.data.setdefault(DOMAIN, {})
    # Bundled frontend is accessible from HA, including HACS installations.
    # Intentionally do not mutate Lovelace's resource storage (might be YAML mode).
    await hass.http.async_register_static_paths([
        StaticPathConfig("/req-rekuperator", str(Path(__file__).parent / "frontend"), False)
    ])
    for action, schema in SERVICE_SCHEMAS.items():
        if hass.services.has_service(DOMAIN, action):
            continue

        async def dispatch(call: ServiceCall, service_action: str = action) -> None:
            entry_id = call.data["entry_id"]
            coordinator: ReqCoordinator | None = hass.data[DOMAIN].get(entry_id)
            if coordinator is None:
                raise HomeAssistantError("REQNET config entry not found or not loaded")
            if service_action == "set_card_preference":
                entry = hass.config_entries.async_get_entry(entry_id)
                if entry is None or entry.domain != DOMAIN:
                    raise HomeAssistantError("Brak wpisu integracji")
                # HA event loop: no await between revision check and options update.
                try:
                    prefs = update_card_preference(entry.options.get("card_preferences_040"),
                        call.data["revision"], call.data["profile"], call.data["key"], call.data["value"])
                except ValueError as exc:
                    raise HomeAssistantError(str(exc)) from exc
                hass.config_entries.async_update_entry(entry, options={**entry.options, "card_preferences_040": prefs})
                coordinator.async_set_updated_data(coordinator.data)
            elif service_action == "temporary_mode":
                await coordinator.start_temporary_mode(call.data["mode"], call.data["duration"])
            elif service_action == "stop_temporary_mode":
                await coordinator.stop_temporary_mode(call.data["mode"])
            elif service_action == "set_mode_factor":
                await coordinator.set_mode_factor(call.data["key"], call.data["value"], call.data["expected"])
            elif service_action == "restore_mode_defaults":
                entry = hass.config_entries.async_get_entry(entry_id)
                mode = call.data["mode"]
                if entry is None or entry.domain != DOMAIN:
                    raise HomeAssistantError("Brak wpisu integracji")
                try:
                    # Validate revision and all affected device values before any write.
                    prefs = update_card_preference(
                        entry.options.get("card_preferences_040"), call.data["revision"],
                        "durations", mode, MODE_DEFAULTS[mode]["duration"]
                    )
                    coordinator.validate_mode_factor_defaults(mode)
                except ValueError as exc:
                    raise HomeAssistantError(str(exc)) from exc
                # The local duration is independent of MQTT. Device factors are then
                # restored one at a time, each requiring a fresh state confirmation.
                hass.config_entries.async_update_entry(
                    entry, options={**entry.options, "card_preferences_040": prefs}
                )
                coordinator.async_set_updated_data(coordinator.data)
                try:
                    await coordinator.restore_mode_factors(mode)
                except HomeAssistantError as exc:
                    raise HomeAssistantError(
                        "Domyślny czas zapisano w HA, ale przywracanie współczynników centrali "
                        "zostało przerwane. Część wcześniejszych współczynników mogła już zostać "
                        "zmieniona. Sprawdź aktualne odczyty przed kolejnym zapisem. Nie ponawiaj "
                        f"automatycznie. Szczegóły: {exc}"
                    ) from exc
            elif service_action == "manual_airflow":
                supply = call.data["supply"]
                extract = call.data["extract"]
                if (supply - 80) % 10 or (extract - 80) % 10:
                    raise HomeAssistantError("Manual airflow must use steps of 10 m³/h")
                device_max = (coordinator.data or {}).get("max_airflow")
                if device_max is not None and (supply > device_max or extract > device_max):
                    raise HomeAssistantError("Manual airflow exceeds device maximum")
                await coordinator.command("ManualMode", {
                    "airflowvalue": supply, "valueofairextraction": extract,
                })
            elif service_action == "airing":
                await coordinator.command("TurnOnAiring", {"time": call.data["minutes"]})
            elif service_action == "bypass":
                await coordinator.command("SetByPassMode", {"mode": call.data["mode"]})
            elif service_action == "replace_filters":
                await coordinator.command("ReplaceFilters", "")
            elif service_action == "refresh_message_history":
                await coordinator.refresh_message_history()
            elif service_action == "refresh_filter_config":
                await coordinator.refresh_filter_config()
            elif service_action == "set_filter_config":
                await coordinator.set_filter_config(call.data["cycle_days"], call.data["warning_days"],
                                                    call.data["expected_cycle_days"], call.data["expected_warning_days"])

        hass.services.async_register(DOMAIN, action, dispatch, schema=schema)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up MQTT subscribe/poll, then entity platforms."""
    if not await mqtt.async_wait_for_mqtt_client(hass):
        raise ConfigEntryNotReady("MQTT integration is not available")
    coordinator = ReqCoordinator(hass, entry.data["mac"], entry.data.get("host", ""))
    try:
        await coordinator.async_start()
        hass.data.setdefault(DOMAIN, {})[entry.entry_id] = coordinator
        await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    except Exception:
        coordinator.stop()
        hass.data.get(DOMAIN, {}).pop(entry.entry_id, None)
        raise
    # Optional, one-time cleanup of an old, unverified device model. A registry
    # failure after the platforms and MQTT have started must never turn this
    # otherwise working config entry into a failed/half-loaded setup.
    try:
        registry = dr.async_get(hass)
        # In HA 2026.8+ identifiers are scoped to the config entry.
        lookup = getattr(registry, "async_get_device_by_identifier", None)
        if callable(lookup):
            device = lookup((DOMAIN, entry.data["mac"]), entry.entry_id)
        else:
            device = registry.async_get_device(identifiers={(DOMAIN, entry.data["mac"])})
            if device is not None and entry.entry_id not in device.config_entries:
                device = None
        if device is not None and device.model == "reQ V.400 HRV L (weryfikacja modelu zalecana)":
            registry.async_update_device(device.id, model=None)
    except Exception:
        _LOGGER.warning("Optional legacy model cleanup was skipped", exc_info=True)
    # Optional registry metadata must not affect setup or stable entity IDs.
    try:
        bind = getattr(coordinator, "async_bind_device_registry", None)
        if callable(bind):
            bind(entry.entry_id)
    except Exception:
        _LOGGER.warning("Optional REQNET model registry binding skipped", exc_info=True)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    if await hass.config_entries.async_unload_platforms(entry, PLATFORMS):
        coordinator = hass.data.get(DOMAIN, {}).pop(entry.entry_id, None)
        if coordinator:
            coordinator.stop()
        return True
    return False
