# Copyright (c) 2026 siwekpio
# SPDX-License-Identifier: GPL-3.0-only
"""MQTT subscriptions, periodically requested REQNET snapshots, and commands."""
from __future__ import annotations

from datetime import datetime, timedelta, timezone
import asyncio
import aiohttp
import json
import logging
from time import monotonic
from typing import Any

from homeassistant.components import mqtt
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.storage import Store
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator

from .const import (
    SCAN_INTERVAL_SECONDS, STALE_SECONDS, TEMPERATURES_RESULT,
    COMMAND_CONFIRM_TIMEOUT, COMMAND_POLL_SECONDS,
    TOPIC_TEMPERATURES, TOPIC_WORK, WORK_RESULT,
    TOPIC_CONFIG, CONFIG_RESULT, CONFIG_INTERVAL_SECONDS, CONFIG_STALE_SECONDS,
)
from .network import is_allowed_lan_ipv4
from .protocol import (
    build_values, command_matches_work, decode_temperatures, decode_work, normalize_mac,
    decode_filter_config, identify_device, VERIFIED_MODELS, valid_filter_write,
    decode_message_history, TEMPORARY_START, TEMPORARY_STOP, MODE_FACTORS,
    known_mode_profile, valid_factor, valid_mode_duration, optional_int, MODE_DEFAULTS,
)

_LOGGER = logging.getLogger(__name__)
HISTORY_RESPONSE_TIMEOUT = 10
HOLIDAY_SECONDS_PER_DAY = 24 * 60 * 60


class ReqCoordinator(DataUpdateCoordinator[dict[str, Any]]):
    """Push updates whenever MQTT responds, poll read-only commands periodically."""

    def __init__(self, hass: HomeAssistant, mac: str, host: str = "") -> None:
        super().__init__(hass, _LOGGER, name=f"REQNET {mac}",
                         update_interval=timedelta(seconds=SCAN_INTERVAL_SECONDS))
        self.mac = mac
        self.host = host
        # Keep last confirmed MQTT timestamp for diagnostics, never use stale samples
        # to populate live sensor states.
        self.last_work_utc: datetime | None = None
        self.api_info: dict[str, Any] = {}
        self.api_last_success: datetime | None = None
        self.api_last_attempt: datetime | None = None
        self.api_error: str | None = None
        self._last_api_poll_at: float | None = None
        self._api_task: asyncio.Task | None = None
        self._stopped = False
        self._config_task: asyncio.Task | None = None
        self._config_subscribed = False
        self._last_config_poll_at: float | None = None
        self._filter_config: dict | None = None
        self._filter_config_at: float | None = None
        self.last_known_filter_config: dict | None = None
        self.last_known_filter_config_utc: datetime | None = None
        self.filter_config_utc: datetime | None = None
        self._history_task: asyncio.Task | None = None
        self._history_waiter: asyncio.Future | None = None
        self._history_subscribed = False
        self._last_history_request: float | None = None
        self.history_result: dict | None = None
        self.history_status = "not_requested"
        self.history_utc: datetime | None = None
        self._registry_signature = None
        self.work: list | None = None
        self.temperatures: dict | None = None
        self.last_work_at: float | None = None
        self.last_temp_at: float | None = None
        self._unsub: list = []
        # Holiday timing is integration-owned metadata, not a value inferred
        # from the controller's midnight-based day counter. Persist the exact
        # observed start and duration so HA restarts do not reset the deadline.
        self._holiday_store = Store(
            hass, 1, f"req_rekuperator_{self.mac.replace(':', '').lower()}_holiday"
        )
        self._holiday_store_lock = asyncio.Lock()
        self._holiday_timer: dict | None = None
        self._holiday_expiry_task: asyncio.Task | None = None
        self._holiday_persist_tasks: set[asyncio.Task] = set()
        self._holiday_pending_days: int | None = None
        self._holiday_stop_in_progress = False
        self._last_observed_mode: int | None = None
        # Single in-flight command per device (including other users / clients).
        self._command_active = False
        self._command_waiter: asyncio.Future | None = None
        self._command_function: str | None = None
        self._command_payload: dict | str = ""
        self._command_before: list | None = None
        self.last_command: str | None = None
        self.last_command_at: datetime | None = None
        self.last_command_status: str | None = None
        self.last_command_detail: str | None = None
        self.async_set_updated_data(build_values(None, None))

    @property
    def is_fresh(self) -> bool:
        return self.last_work_at is not None and monotonic() - self.last_work_at < STALE_SECONDS

    async def async_start(self) -> None:
        """Load persistent timers, then subscribe before the first read-only poll."""
        await self._async_load_holiday_timer()
        for topic, handler in ((WORK_RESULT, self._handle_work),
                               (TEMPERATURES_RESULT, self._handle_temperatures)):
            unsub = await mqtt.async_subscribe(self.hass, f"{self.mac}/{topic}", handler, 0)
            self._unsub.append(unsub)
        # Even if no response arrives, entities stay unavailable rather than faking a value.
        await self.async_refresh()

    async def _async_update_data(self) -> dict[str, Any]:
        await mqtt.async_publish(self.hass, f"{self.mac}/{TOPIC_WORK}", "", qos=0, retain=False)
        await mqtt.async_publish(self.hass, f"{self.mac}/{TOPIC_TEMPERATURES}", "", qos=0, retain=False)
        self._schedule_api_check()
        self._schedule_config_check()
        return build_values(self.work, self._fresh_temperatures()) if self.is_fresh else build_values(None, None)

    @property
    def filter_config(self) -> dict | None:
        if (self.is_fresh and self._filter_config_at is not None and
                monotonic() - self._filter_config_at < CONFIG_STALE_SECONDS):
            return self._filter_config
        return None

    @property
    def device_metadata(self) -> dict:
        api_fresh = (self.api_last_success is not None and not self.api_error and
                     (datetime.now(timezone.utc) - self.api_last_success).total_seconds() < CONFIG_STALE_SECONDS)
        return identify_device(self.work if self.is_fresh else None,
                               self.api_info if api_fresh else None)

    def _schedule_config_check(self, force: bool = False) -> None:
        """Optional read-only poll; independent of the live telemetry/command path."""
        if (self._stopped or (self._command_active and self._command_function == "SetFiltersParameters")
                or (self._config_task is not None and not self._config_task.done())):
            return
        now = monotonic()
        if self._last_config_poll_at is not None and now - self._last_config_poll_at < (5 if force else CONFIG_INTERVAL_SECONDS):
            return
        self._last_config_poll_at = now
        self._config_task = self.hass.async_create_task(self._poll_filter_config())

    async def refresh_filter_config(self) -> None:
        """Request fresh settings when the accordion opens; rate-limited, read only."""
        self._schedule_config_check(force=True)

    async def set_filter_config(self, cycle, warning, expected_cycle, expected_warning) -> None:
        """Reject stale editor baselines and send both parameters in one message."""
        if not valid_filter_write(cycle, warning):
            raise HomeAssistantError("Nieprawidłowe ustawienia filtrów (lokalny zakres zapisu: cykl 1–365, próg od 0 do cyklu minus 1)")
        if type(expected_cycle) is not int or type(expected_warning) is not int or self.filter_config != {
                "cycle_days": expected_cycle, "warning_days": expected_warning}:
            raise HomeAssistantError("Brak aktualnej konfiguracji lub zmiana ustawień w centrali — odśwież dane, nie wysłano polecenia")
        await self.command("SetFiltersParameters", {"daysbefore": warning, "messagefrequency": cycle})

    async def _poll_filter_config(self) -> None:
        try:
            if not self._config_subscribed:
                unsubscribe = await mqtt.async_subscribe(
                    self.hass, f"{self.mac}/{CONFIG_RESULT}", self._handle_config, 0)
                if self._stopped:
                    unsubscribe()
                    return
                self._unsub.append(unsubscribe)
                self._config_subscribed = True
            if not self._stopped:
                await asyncio.wait_for(mqtt.async_publish(
                    self.hass, f"{self.mac}/{TOPIC_CONFIG}", "", qos=0, retain=False), timeout=5)
        except asyncio.CancelledError:
            raise
        except Exception:
            # The optional request must not mark live telemetry unavailable.
            _LOGGER.debug("Optional REQNET filter configuration request failed", exc_info=True)

    @callback
    def _handle_config(self, message: mqtt.ReceiveMessage) -> None:
        if self._stopped or getattr(message, "retain", False):
            return
        try:
            self._filter_config = decode_filter_config(message.payload)
        except (ValueError, TypeError, KeyError, UnicodeError, RecursionError, OverflowError):
            self._filter_config = None
            self._filter_config_at = None
            self.filter_config_utc = None
            _LOGGER.debug("Ignoring malformed GetWorkParametersResult")
        else:
            self._filter_config_at = monotonic()
            self.filter_config_utc = datetime.now(timezone.utc)
            self.last_known_filter_config = dict(self._filter_config)
            self.last_known_filter_config_utc = self.filter_config_utc
            waiter = self._command_waiter
            if (self.is_fresh and waiter is not None and not waiter.done() and
                    self._command_function == "SetFiltersParameters" and
                    self._filter_config == {"cycle_days": self._command_payload.get("messagefrequency"),
                                            "warning_days": self._command_payload.get("daysbefore")}):
                waiter.set_result(True)
        # A config frame cannot satisfy a work-state command or refresh work timestamps.
        self.async_set_updated_data(build_values(self.work, self._fresh_temperatures())
                                    if self.is_fresh else build_values(None, None))

    def _notify_history(self) -> None:
        if not self._stopped:
            self.async_set_updated_data(build_values(self.work, self._fresh_temperatures())
                                        if self.is_fresh else build_values(None, None))

    async def refresh_message_history(self) -> None:
        """Optional on-demand read, independent of all commands and telemetry."""
        if self._stopped or not self.is_fresh:
            return
        if self._history_task is not None and not self._history_task.done():
            return
        now = monotonic()
        if self._last_history_request is not None and now - self._last_history_request < 5:
            return
        self._last_history_request = now
        self.history_status = "pending"
        self._notify_history()
        self._history_task = self.hass.async_create_task(self._poll_message_history())

    async def _poll_message_history(self) -> None:
        try:
            if not self._history_subscribed:
                unsubscribe = await asyncio.wait_for(mqtt.async_subscribe(
                    self.hass, f"{self.mac}/GetTheListOfMessagesResult", self._handle_message_history, 0), 5)
                if self._stopped:
                    unsubscribe()
                    return
                self._unsub.append(unsubscribe)
                self._history_subscribed = True
            if self._stopped:
                return
            self._history_waiter = asyncio.get_running_loop().create_future()
            await asyncio.wait_for(mqtt.async_publish(
                self.hass, f"{self.mac}/GetTheListOfMessages", "", qos=0, retain=False), 5)
            result = await asyncio.wait_for(self._history_waiter, HISTORY_RESPONSE_TIMEOUT)
            if result is None:
                raise ValueError("Invalid device history")
            self.history_result = result
            self.history_utc = datetime.now(timezone.utc)
            self.history_status = "received"
        except asyncio.CancelledError:
            raise
        except asyncio.TimeoutError:
            self.history_status = "timeout"
        except Exception:
            self.history_status = "invalid"
            _LOGGER.debug("Optional REQNET message history request failed", exc_info=True)
        finally:
            if self._history_waiter is not None and not self._history_waiter.done():
                self._history_waiter.cancel()
            self._history_waiter = None
            self._notify_history()

    @callback
    def _handle_message_history(self, message: mqtt.ReceiveMessage) -> None:
        waiter = self._history_waiter
        if self._stopped or getattr(message, "retain", False) or waiter is None or waiter.done():
            return
        try:
            result = decode_message_history(message.payload)
        except (ValueError, TypeError, KeyError, UnicodeError, RecursionError, OverflowError):
            waiter.set_result(None)
        else:
            waiter.set_result(result)

    def async_bind_device_registry(self, entry_id: str) -> None:
        """Refresh an existing scoped device's model; never create or rename a device."""
        managed = {model[0] for model in VERIFIED_MODELS.values()}

        @callback
        def refresh_model() -> None:
            if self._stopped:
                return
            metadata = self.device_metadata
            code, source, model = metadata["code"], metadata["source"], metadata["model"]
            # No evidence (e.g. MQTT timeout) must not erase persistent metadata.
            if not code and source != "conflict":
                return
            signature = (code, source, model)
            if self._registry_signature == signature:
                return
            try:
                from homeassistant.helpers import device_registry as dr
                registry = dr.async_get(self.hass)
                identifier = ("req_rekuperator", self.mac)
                lookup = getattr(registry, "async_get_device_by_identifier", None)
                if callable(lookup):
                    device = lookup(identifier, entry_id)
                else:
                    device = registry.async_get_device(identifiers={identifier})
                    if device is not None and entry_id not in device.config_entries:
                        device = None
                if device is None:
                    return
                if (device.model is None or device.model in managed) and device.model != model:
                    registry.async_update_device(device.id, model=model)
                self._registry_signature = signature
            except Exception:
                self._registry_signature = signature
                _LOGGER.warning("Optional REQNET model registry update skipped", exc_info=True)

        self._unsub.append(self.async_add_listener(refresh_model))
        refresh_model()

    def _schedule_api_check(self) -> None:
        """HTTP status is supplemental; its failure must never break MQTT polling."""
        if self._stopped or not self.host:
            return
        # Legacy config entries were created before REQ-005 validation existed.
        # Never make HTTP requests to a stored non-RFC1918 target, including
        # special IPs; MQTT polling and control are deliberately unaffected.
        if not is_allowed_lan_ipv4(self.host):
            self.api_error = "Niedozwolony adres lokalnego API REQNET (wymagany prywatny IPv4 LAN)"
            self.api_info = {}
            return
        now = monotonic()
        if self._api_task is not None and not self._api_task.done():
            return
        if self._last_api_poll_at is not None and now - self._last_api_poll_at < 600:
            return
        self._last_api_poll_at = now
        self._api_task = self.hass.async_create_task(self._refresh_api_info())

    async def _refresh_api_info(self) -> None:
        # Defense in depth for direct calls, not only the periodic scheduler.
        if not self.host or not is_allowed_lan_ipv4(self.host):
            self.api_error = "Niedozwolony adres lokalnego API REQNET (wymagany prywatny IPv4 LAN)"
            self.api_info = {}
            return
        self.api_last_attempt = datetime.now(timezone.utc)
        try:
            session = async_get_clientsession(self.hass)
            async with session.get(
                f"http://{self.host}/API/RunFunction",
                params={"name": "API"},
                timeout=aiohttp.ClientTimeout(total=7),
                allow_redirects=False,
            ) as response:
                response.raise_for_status()
                info = await response.json(content_type=None)
            if not isinstance(info, dict) or info.get("APIResult") is not True:
                raise ValueError("APIResult is not true")
            if not info.get("MAC") or normalize_mac(str(info["MAC"])) != self.mac:
                raise ValueError("Device MAC does not match config entry")
            # Only read-only, non-secret fields intended for the diagnostics dialog.
            fields = ("DeviceType", "RecuperatorSoftwareVersion", "APIVersion",
                      "WIFIIP", "WIFISignalStrength", "WIFIStatus", "MQTTStatus")
            self.api_info = {field: info.get(field) for field in fields}
            self.api_last_success = datetime.now(timezone.utc)
            self.api_error = None
        except asyncio.CancelledError:
            raise
        except (aiohttp.ClientError, asyncio.TimeoutError, ValueError, TypeError):
            self.api_error = "Nie udało się odczytać lokalnego API REQNET"
            # Old successful metadata remains identifiable as historical, not live.
        finally:
            if not self._stopped:
                self.async_set_updated_data(
                    build_values(self.work, self._fresh_temperatures())
                    if self.is_fresh else build_values(None, None)
                )

    def _fresh_temperatures(self) -> dict | None:
        if self.last_temp_at is not None and monotonic() - self.last_temp_at < STALE_SECONDS:
            return self.temperatures
        return None

    async def _async_load_holiday_timer(self) -> None:
        """Restore only a well-formed timer created by this integration."""
        try:
            raw = await self._holiday_store.async_load()
        except Exception:
            _LOGGER.warning("Could not load persisted REQNET holiday timer", exc_info=True)
            return
        if raw is None:
            return
        try:
            if not isinstance(raw, dict) or raw.get("version") != 1:
                raise ValueError("unsupported holiday timer version")
            started = datetime.fromisoformat(raw["started_at"])
            if started.tzinfo is None:
                raise ValueError("holiday start has no timezone")
            days = raw["duration_days"]
            if type(days) is not int or not 1 <= days <= 30:
                raise ValueError("invalid holiday duration")
            source = raw.get("source")
            if source not in ("integration", "observed"):
                raise ValueError("invalid holiday timer source")
            attempted = raw.get("auto_stop_attempted", False)
            if type(attempted) is not bool:
                raise ValueError("invalid holiday stop status")
            result = raw.get("auto_stop_result")
            if result not in (None, "attempting", "not_sent", "unconfirmed"):
                raise ValueError("invalid holiday stop result")
            # If HA stopped during a one-shot command, the persisted marker
            # prevents a retry. Surface the interrupted result as unconfirmed.
            if attempted and result == "attempting":
                result = "unconfirmed"
            now = datetime.now(timezone.utc)
            if started.astimezone(timezone.utc) > now + timedelta(minutes=5):
                raise ValueError("holiday start is in the future")
            self._holiday_timer = {
                "version": 1,
                "started_at": started.astimezone(timezone.utc).isoformat(),
                "duration_days": days,
                "duration_seconds": days * HOLIDAY_SECONDS_PER_DAY,
                "source": source,
                "auto_stop_attempted": attempted,
                "auto_stop_result": result,
            }
        except (KeyError, TypeError, ValueError, OverflowError):
            _LOGGER.warning("Discarding invalid persisted REQNET holiday timer")
            self._holiday_timer = None
            self._schedule_holiday_persist()

    def _schedule_holiday_persist(self) -> None:
        if self._stopped:
            return
        task = self.hass.async_create_task(self._async_persist_holiday_timer())
        self._holiday_persist_tasks.add(task)
        task.add_done_callback(self._holiday_persist_tasks.discard)

    async def _async_persist_holiday_timer(self) -> None:
        async with self._holiday_store_lock:
            snapshot = dict(self._holiday_timer) if self._holiday_timer else None
            if snapshot is None:
                await self._holiday_store.async_remove()
            else:
                await self._holiday_store.async_save(snapshot)

    @property
    def holiday_timer(self) -> dict | None:
        """Public diagnostic snapshot; None means the controller is not on holiday."""
        if optional_int(self.work, 10) != 3:
            return None
        if self._holiday_timer is None:
            return {"known": False, "status": "start_unknown"}
        started = datetime.fromisoformat(self._holiday_timer["started_at"]).astimezone(timezone.utc)
        ends = started + timedelta(seconds=self._holiday_timer["duration_seconds"])
        remaining = max(0, int((ends - datetime.now(timezone.utc)).total_seconds() + 0.999))
        return {
            "known": True,
            "started_at": started.isoformat(),
            "ends_at": ends.isoformat(),
            "duration_days": self._holiday_timer["duration_days"],
            "remaining_seconds": remaining,
            "source": self._holiday_timer["source"],
            "auto_stop_attempted": self._holiday_timer["auto_stop_attempted"],
            "auto_stop_result": self._holiday_timer.get("auto_stop_result"),
        }

    def _observe_holiday_mode(self, work: list) -> None:
        """Capture an observed 8/9 -> 3 transition; never guess a missed start."""
        mode = optional_int(work, 10)
        previous = self._last_observed_mode
        self._last_observed_mode = mode
        if mode is None:
            return
        if mode != 3:
            if self._holiday_timer is not None:
                self._holiday_timer = None
                self._schedule_holiday_persist()
                task = self._holiday_expiry_task
                if task is not None and not task.done() and not self._holiday_stop_in_progress:
                    task.cancel()
                self._holiday_expiry_task = None
            return
        if self._holiday_timer is None and previous in (8, 9):
            if (optional_int(work, 0) != 1 or optional_int(work, 40) != 0 or
                    optional_int(work, 13) != 0 or not known_mode_profile(work) or
                    self.device_metadata.get("source") == "conflict"):
                return
            days = self._holiday_pending_days
            source = "integration" if days is not None else "observed"
            if days is None:
                days = optional_int(work, 14, 1, 30)
            if type(days) is not int or not 1 <= days <= 30:
                # Values[14] is a calendar-day counter, not a precise start time.
                # Zero/unknown at first observation cannot safely establish a deadline.
                return
            started = self.last_work_utc or datetime.now(timezone.utc)
            self._holiday_timer = {
                "version": 1,
                "started_at": started.astimezone(timezone.utc).isoformat(),
                "duration_days": days,
                "duration_seconds": days * HOLIDAY_SECONDS_PER_DAY,
                "source": source,
                "auto_stop_attempted": False,
                "auto_stop_result": None,
            }
            self._schedule_holiday_persist()
        if self._holiday_timer is not None and not self._holiday_timer["auto_stop_attempted"]:
            if self._holiday_expiry_task is None or self._holiday_expiry_task.done():
                self._holiday_expiry_task = self.hass.async_create_task(self._async_holiday_expiry())

    def _holiday_auto_stop_ready(self) -> bool:
        # Ending Holiday is a mode-only command. It must remain available even
        # when the fan power is OFF or an unrelated alarm is active; the command
        # cannot switch the power on. The fresh mode/profile and single-command
        # interlocks still apply.
        return bool(
            self.is_fresh and optional_int(self.work, 10) == 3 and
            known_mode_profile(self.work) and self.device_metadata.get("source") != "conflict" and
            not self._command_active
        )

    async def _async_holiday_expiry(self) -> None:
        """Send one stop command at the 24-hour deadline; never retry an uncertain action."""
        try:
            while not self._stopped:
                timer = self._holiday_timer
                if timer is None or timer["auto_stop_attempted"]:
                    return
                started = datetime.fromisoformat(timer["started_at"]).astimezone(timezone.utc)
                deadline = started + timedelta(seconds=timer["duration_seconds"])
                remaining = (deadline - datetime.now(timezone.utc)).total_seconds()
                if remaining <= 0:
                    break
                await asyncio.sleep(min(30.0, remaining))
            timer = self._holiday_timer
            if self._stopped or timer is None or timer["auto_stop_attempted"]:
                return
            timer["auto_stop_attempted"] = True
            timer["auto_stop_result"] = "attempting"
            # Persist the one-shot marker before publishing anything. A restart
            # during the command must never cause a duplicate control command.
            await self._async_persist_holiday_timer()
            if not self._holiday_auto_stop_ready():
                timer["auto_stop_result"] = "not_sent"
                await self._async_persist_holiday_timer()
                _LOGGER.warning(
                    "REQNET holiday duration expired, but safe stop conditions were not met; "
                    "no command was sent and no automatic retry will occur"
                )
                return
            self._holiday_stop_in_progress = True
            try:
                await self.stop_temporary_mode("holiday")
            except HomeAssistantError:
                if self._holiday_timer is not None:
                    self._holiday_timer["auto_stop_result"] = "unconfirmed"
                    await self._async_persist_holiday_timer()
                _LOGGER.warning(
                    "REQNET automatic holiday stop was not confirmed; no automatic retry will occur",
                    exc_info=True,
                )
            finally:
                self._holiday_stop_in_progress = False
        except asyncio.CancelledError:
            raise
        except Exception:
            if self._holiday_timer is not None and self._holiday_timer.get("auto_stop_attempted"):
                self._holiday_timer["auto_stop_result"] = "unconfirmed"
                try:
                    await self._async_persist_holiday_timer()
                except Exception:
                    _LOGGER.warning("Could not persist REQNET holiday stop result", exc_info=True)
            _LOGGER.warning("Unexpected error in REQNET holiday timer", exc_info=True)
        finally:
            if self._holiday_expiry_task is asyncio.current_task():
                self._holiday_expiry_task = None

    @callback
    def _handle_work(self, message: mqtt.ReceiveMessage) -> None:
        if getattr(message, "retain", False):
            return  # Retained snapshots can be arbitrarily old.
        try:
            parsed = decode_work(message.payload)
        except (ValueError, TypeError, KeyError, UnicodeError, json.JSONDecodeError, RecursionError, OverflowError):
            _LOGGER.warning("Ignoring malformed CurrentWorkParametersResult")
            return
        self.work = parsed
        self.last_work_at = monotonic()
        self.last_work_utc = datetime.now(timezone.utc)
        self._observe_holiday_mode(parsed)
        self.async_set_updated_data(build_values(self.work, self._fresh_temperatures()))
        # Only a new non-retained, valid response can satisfy a command.
        waiter = self._command_waiter
        if (waiter is not None and not waiter.done() and
                self._command_function is not None and
                command_matches_work(self._command_function, self._command_payload,
                                     parsed, self._command_before)):
            waiter.set_result(True)

    @callback
    def _handle_temperatures(self, message: mqtt.ReceiveMessage) -> None:
        if getattr(message, "retain", False):
            return
        try:
            parsed = decode_temperatures(message.payload)
        except (ValueError, TypeError, KeyError, UnicodeError, json.JSONDecodeError, RecursionError, OverflowError):
            _LOGGER.warning("Ignoring malformed CurrentTemperaturesResult")
            return
        self.temperatures = parsed
        self.last_temp_at = monotonic()
        if self.is_fresh:
            self.async_set_updated_data(build_values(self.work, self._fresh_temperatures()))

    def _command_state(self, function: str, status: str, detail: str) -> None:
        self.last_command = function
        self.last_command_at = datetime.now(timezone.utc)
        self.last_command_status = status
        self.last_command_detail = detail
        self.async_set_updated_data(
            build_values(self.work, self._fresh_temperatures())
            if self.is_fresh else build_values(None, None)
        )

    async def start_temporary_mode(self, mode, duration):
        if not valid_mode_duration(mode, duration):
            raise HomeAssistantError("Nieprawidłowy czas trybu")
        function, _ = TEMPORARY_START[mode]
        if mode == "holiday":
            self._holiday_pending_days = duration
        try:
            await self.command(function, {"days" if mode == "holiday" else "time": duration})
        finally:
            if mode == "holiday":
                self._holiday_pending_days = None
                if self._holiday_timer is not None:
                    try:
                        await self._async_persist_holiday_timer()
                    except Exception:
                        _LOGGER.warning("Could not persist REQNET holiday start", exc_info=True)

    async def stop_temporary_mode(self, mode):
        if mode not in TEMPORARY_START:
            raise HomeAssistantError("Nieobsługiwany tryb")
        function = TEMPORARY_START[mode][0].replace("TurnOn", "TurnOff", 1)
        await self.command(function)
        if mode == "holiday" and self._holiday_timer is None:
            await self._async_persist_holiday_timer()

    def _require_mode_factor_write_ready(self) -> None:
        if (not self.is_fresh or not known_mode_profile(self.work) or
                self.device_metadata.get("source") == "conflict" or
                optional_int(self.work, 0) != 1 or optional_int(self.work, 40) != 0 or
                optional_int(self.work, 13) != 0 or optional_int(self.work, 10) not in (8, 9)):
            raise HomeAssistantError(
                "Zapis współczynników wymaga włączonej centrali w trybie ręcznym lub inteligentnym, "
                "bez błędu i bez trybu współpracującego"
            )

    async def set_mode_factor(self, key, value, expected):
        if not valid_factor(key, value) or type(expected) is not int or not self.is_fresh:
            raise HomeAssistantError("Nieprawidłowa lub nieaktualna nastawa")
        self._require_mode_factor_write_ready()
        if optional_int(self.work, MODE_FACTORS[key][0]) != expected:
            raise HomeAssistantError("Nastawa centrali zmieniła się — odśwież dane")
        if value == expected:
            return
        await self.command("ConfigurationForTemporaryWorkModes", {key: value})

    def validate_mode_factor_defaults(self, mode: str) -> dict[str, int]:
        """Validate every affected factor before the first write is sent."""
        defaults = MODE_DEFAULTS.get(mode)
        if defaults is None:
            raise HomeAssistantError("Nieobsługiwany tryb przywracania ustawień")
        self._require_mode_factor_write_ready()
        baseline = {}
        for key in defaults["factors"]:
            index = MODE_FACTORS[key][0]
            current = optional_int(self.work, index, 0, 100)
            if current is None or not valid_factor(key, current):
                raise HomeAssistantError(f"Brak prawidłowego odczytu współczynnika {key}; nie rozpoczęto przywracania")
            baseline[key] = current
        return baseline

    async def restore_mode_factors(self, mode: str) -> dict[str, int]:
        """Restore only documented initial factors, one confirmed MQTT write at a time."""
        defaults = MODE_DEFAULTS.get(mode)
        if defaults is None:
            raise HomeAssistantError("Nieobsługiwany tryb przywracania ustawień")
        self.validate_mode_factor_defaults(mode)
        factors = defaults["factors"]
        restored = {}
        for key, target in factors.items():
            current = optional_int(self.work, MODE_FACTORS[key][0], 0, 100)
            if current != target:
                await self.set_mode_factor(key, target, current)
            if optional_int(self.work, MODE_FACTORS[key][0], 0, 100) != target:
                raise HomeAssistantError(f"Nie potwierdzono przywrócenia {key}; przerwano bez ponawiania")
            restored[key] = target
        return restored

    async def command(self, function: str, payload: dict | str = "") -> None:
        """Publish once, then demand observed state from a NEW non-retained reply.

        A read-only query can be retried. A state-changing command NEVER is.
        There is no REQNET sequence/correlation identifier; this is a reported
        state check, not proof that this particular publication caused the state.
        """
        allowed = {
            "TurnOn", "TurnOff", "AutomaticMode", "TurnOnHoliday",
            "ManualMode", "TurnOnAiring", "SetComfortTemperature",
            "SetByPassMode", "ReplaceFilters", "SetFiltersParameters",
            "TurnOnCleaning", "TurnOnFireplace", "ConfigurationForTemporaryWorkModes",
            *TEMPORARY_STOP,
        }
        if function not in allowed:
            raise HomeAssistantError("Nieobsługiwane polecenie REQNET")
        if self._stopped:
            raise HomeAssistantError("Integracja REQNET została zatrzymana")
        if self._command_active:
            raise HomeAssistantError(
                "Inne polecenie REQNET oczekuje na potwierdzenie — nie wysłano nowego polecenia"
            )
        if not self.is_fresh:
            raise HomeAssistantError("Brak aktualnego stanu REQNET — nie wysłano polecenia")
        # New writes are restricted to the investigated device profile. Legacy
        # calls retain their behavior. No heater/cooler commands are allowed.
        new_start = function in ("TurnOnCleaning", "TurnOnFireplace") or (function == "TurnOnHoliday" and payload != "")
        new_write = function == "ConfigurationForTemporaryWorkModes"
        if new_start or new_write or function in TEMPORARY_STOP:
            if not known_mode_profile(self.work) or self.device_metadata.get("source") == "conflict":
                raise HomeAssistantError("Nowe sterowanie niezweryfikowane dla tego profilu urządzenia")
        if new_start:
            mode = {"TurnOnCleaning": "cleaning", "TurnOnFireplace": "fireplace", "TurnOnHoliday": "holiday"}[function]
            key = "days" if mode == "holiday" else "time"
            if (not isinstance(payload, dict) or set(payload) != {key} or not valid_mode_duration(mode, payload[key])
                    or optional_int(self.work, 0) != 1 or optional_int(self.work, 40) != 0
                    or optional_int(self.work, 13) != 0 or optional_int(self.work, 10) not in (8, 9)):
                raise HomeAssistantError("Uruchomienie wymaga pracy podstawowej bez błędu i prawidłowego czasu")
        if function in TEMPORARY_STOP and (payload != "" or optional_int(self.work, 10) != TEMPORARY_STOP[function]):
            raise HomeAssistantError("Tryb nie jest już aktywny — nie wysłano polecenia")
        if new_write:
            if (not isinstance(payload, dict) or len(payload) != 1 or
                    not all(valid_factor(k, v) for k, v in payload.items()) or
                    optional_int(self.work, 10) not in (8, 9) or optional_int(self.work, 40) != 0
                    or optional_int(self.work, 0) != 1 or optional_int(self.work, 13) != 0):
                raise HomeAssistantError("Zapis wymaga prawidłowej nastawy i trybu podstawowego bez błędu")
        config_write = function == "SetFiltersParameters"
        if config_write:
            if (not isinstance(payload, dict) or set(payload) != {"daysbefore", "messagefrequency"} or
                    not valid_filter_write(payload["messagefrequency"], payload["daysbefore"]) or
                    self.filter_config is None):
                raise HomeAssistantError("Brak aktualnej konfiguracji filtrów lub nieprawidłowe wartości — nie wysłano polecenia")
            if self.filter_config == {"cycle_days": payload["messagefrequency"], "warning_days": payload["daysbefore"]}:
                return  # no change, no publication
        # Set the interlock synchronously, before the first suspension point.
        self._command_active = True
        waiter = asyncio.get_running_loop().create_future()
        self._command_waiter = None  # arm only after publishing the action
        self._command_function = function
        self._command_payload = payload
        self._command_before = list(self.work) if self.work is not None else None
        attempted = False
        if config_write:
            self._filter_config_at = None  # old values no longer certify the live state
        self._command_state(function, "oczekiwanie", "Wysyłanie polecenia")
        try:
            body = json.dumps(payload, separators=(",", ":")) if isinstance(payload, dict) else payload
            attempted = True
            # Publish timeout cannot prove the command was NOT delivered.
            await asyncio.wait_for(
                mqtt.async_publish(self.hass, f"{self.mac}/{function}", body,
                                   qos=0, retain=False), timeout=7,
            )
            # Do not accept a snapshot obtained before the action publish returned.
            if config_write:
                # Ignore configuration received during action publication for confirmation.
                self._filter_config_at = None
            self._command_waiter = waiter
            self._command_state(function, "oczekiwanie", "Oczekiwanie na stan urządzenia")
            deadline = monotonic() + COMMAND_CONFIRM_TIMEOUT
            while not waiter.done():
                if self._stopped:
                    raise HomeAssistantError("Integracja zatrzymana podczas potwierdzania")
                # Re-request STATUS, not the actuator command. Responses may come
                # during this await and must already have an armed waiter.
                remaining = deadline - monotonic()
                if remaining <= 0:
                    break
                if config_write:
                    self._last_config_poll_at = monotonic()
                await asyncio.wait_for(
                    mqtt.async_publish(self.hass, f"{self.mac}/{TOPIC_CONFIG if config_write else TOPIC_WORK}", "",
                                       qos=0, retain=False),
                    timeout=min(5, remaining),
                )
                if waiter.done():
                    break
                remaining = deadline - monotonic()
                if remaining <= 0:
                    break
                try:
                    await asyncio.wait_for(asyncio.shield(waiter),
                                           timeout=min(COMMAND_POLL_SECONDS, remaining))
                except asyncio.TimeoutError:
                    pass
            if not waiter.done():
                raise HomeAssistantError(
                    "Brak potwierdzenia stanu REQNET. Polecenie mogło zostać wykonane. "
                    "Sprawdź rzeczywisty stan centrali; nie ponawiaj automatycznie."
                )
            # stop() may fail the waiter during unload, do not claim success.
            waiter.result()
            self._command_state(function, "potwierdzone", "Nowy odczyt potwierdza żądany stan")
        except asyncio.CancelledError:
            self._command_state(function, "niepewne" if attempted else "przerwane",
                                "Przerwano oczekiwanie; wynik polecenia może być nieznany" if attempted
                                else "Nie udało się zakończyć wysyłania polecenia")
            raise
        except Exception as exc:
            self._command_state(function, "niepewne" if attempted else "błąd_wysyłania",
                                str(exc))
            if isinstance(exc, HomeAssistantError):
                raise
            raise HomeAssistantError(
                "Błąd komunikacji MQTT; nie można ustalić, czy polecenie zostało wykonane. "
                "Sprawdź centralę przed kolejną próbą."
            ) from exc
        finally:
            if not waiter.done():
                waiter.cancel()
            self._command_waiter = None
            self._command_function = None
            self._command_payload = ""
            self._command_before = None
            self._command_active = False

    def stop(self) -> None:
        self._stopped = True
        if self._holiday_expiry_task is not None and not self._holiday_expiry_task.done():
            self._holiday_expiry_task.cancel()
        self._holiday_expiry_task = None
        waiter = self._command_waiter
        if waiter is not None and not waiter.done():
            waiter.set_exception(HomeAssistantError(
                "Integracja REQNET zatrzymana podczas oczekiwania na potwierdzenie"
            ))
        if self._api_task is not None and not self._api_task.done():
            self._api_task.cancel()
        if self._config_task is not None and not self._config_task.done():
            self._config_task.cancel()
        if self._history_task is not None and not self._history_task.done():
            self._history_task.cancel()
        for unsubscribe in self._unsub:
            unsubscribe()
        self._unsub.clear()
