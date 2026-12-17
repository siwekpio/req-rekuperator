# Copyright (c) 2026 siwekpio
# SPDX-License-Identifier: GPL-3.0-only
"""RC4 holiday deadline/persistence tests with simulated MQTT and HA storage."""
import asyncio
import json
from datetime import datetime, timedelta, timezone
from types import SimpleNamespace
from unittest import IsolatedAsyncioTestCase
from unittest.mock import AsyncMock

from test_metadata_filters_0115 import C, Hass, message
from test_modes_040 import frame, payload
from test_coordinator_diagnostics import Store


class HolidayTimerRC4(IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        Store._values.clear()
        self.hass = Hass()
        self.c = C.ReqCoordinator(self.hass, '02:00:00:00:00:44')
        self.tasks = []

    async def asyncTearDown(self):
        self.c.stop()
        pending = list(self.c._holiday_persist_tasks)
        if self.c._holiday_expiry_task:
            self.c._holiday_expiry_task.cancel()
            pending.append(self.c._holiday_expiry_task)
        if pending:
            await asyncio.gather(*pending, return_exceptions=True)

    async def _flush_store(self, coordinator=None):
        coordinator = coordinator or self.c
        pending = list(coordinator._holiday_persist_tasks)
        if pending:
            await asyncio.gather(*pending, return_exceptions=True)

    async def test_detected_app_transition_is_exact_24h_and_persistent(self):
        manual = frame(8)
        self.c._handle_work(payload(manual))
        holiday = frame(3)
        holiday[14] = 1
        self.c._handle_work(payload(holiday))

        timer = self.c._holiday_timer
        self.assertIsNotNone(timer)
        self.assertEqual(timer['source'], 'observed')
        self.assertEqual(timer['duration_seconds'], 86400)
        self.assertFalse(timer['auto_stop_attempted'])
        await self._flush_store()

        # REQNET's day field rolls to zero at midnight. It must not end or
        # restart the exact 24-hour timer captured on the mode transition.
        holiday[14] = 0
        self.c._handle_work(payload(holiday))
        snapshot = self.c.holiday_timer
        self.assertTrue(snapshot['known'])
        self.assertGreater(snapshot['remaining_seconds'], 86300)
        self.assertLessEqual(snapshot['remaining_seconds'], 86400)

        restored = C.ReqCoordinator(self.hass, self.c.mac)
        await restored._async_load_holiday_timer()
        self.assertEqual(restored._holiday_timer['started_at'], timer['started_at'])
        self.assertEqual(restored._holiday_timer['duration_seconds'], 86400)
        restored._handle_work(payload(holiday))
        self.assertIsNotNone(restored._holiday_expiry_task)
        restored.stop()

    async def test_interrupted_one_shot_is_not_retried_after_restart(self):
        Store._values[self.c._holiday_store.key] = {
            'version':1,'started_at':datetime.now(timezone.utc).isoformat(),
            'duration_days':1,'duration_seconds':86400,'source':'observed',
            'auto_stop_attempted':True,'auto_stop_result':'attempting'
        }
        restored=C.ReqCoordinator(self.hass,self.c.mac)
        await restored._async_load_holiday_timer()
        self.assertTrue(restored._holiday_timer['auto_stop_attempted'])
        self.assertEqual(restored._holiday_timer['auto_stop_result'],'unconfirmed')
        restored._handle_work(payload(frame(3)))
        self.assertIsNone(restored._holiday_expiry_task)
        restored.stop()

    async def test_initially_active_holiday_without_start_is_unknown_not_guessed(self):
        holiday = frame(3)
        holiday[14] = 1
        self.c._handle_work(payload(holiday))
        self.assertIsNone(self.c._holiday_timer)
        self.assertEqual(self.c.holiday_timer, {'known': False, 'status': 'start_unknown'})
        self.assertIsNone(self.c._holiday_expiry_task)

    async def test_integration_start_uses_selected_days(self):
        self.c._handle_work(payload(frame(8)))
        next_frame = frame(3)
        next_frame[14] = 2
        calls = []

        async def publish(hass, topic, body, **kwargs):
            calls.append((topic.rsplit('/', 1)[-1], body))
            if topic.endswith('/CurrentWorkParameters'):
                self.c._handle_work(payload(next_frame))

        from unittest.mock import patch
        with patch.object(C.mqtt, 'async_publish', publish):
            await self.c.start_temporary_mode('holiday', 2)

        self.assertEqual(calls[0], ('TurnOnHoliday', '{"days":2}'))
        self.assertEqual(self.c._holiday_timer['source'], 'integration')
        self.assertEqual(self.c._holiday_timer['duration_seconds'], 2 * 86400)
        await self._flush_store()
        self.assertEqual(Store._values[self.c._holiday_store.key]['duration_days'], 2)

    async def test_expiry_sends_one_stop_and_never_retries(self):
        self.c._handle_work(payload(frame(3)))
        self.c._holiday_timer = {
            'version': 1,
            'started_at': (datetime.now(timezone.utc) - timedelta(days=1, seconds=2)).isoformat(),
            'duration_days': 1,
            'duration_seconds': 86400,
            'source': 'observed',
            'auto_stop_attempted': False,
            'auto_stop_result': None,
        }
        async def unconfirmed_stop(mode):
            persisted=Store._values[self.c._holiday_store.key]
            self.assertTrue(persisted['auto_stop_attempted'])
            self.assertEqual(persisted['auto_stop_result'],'attempting')
            raise C.HomeAssistantError('simulated unconfirmed command')
        stop = AsyncMock(side_effect=unconfirmed_stop)
        self.c.stop_temporary_mode = stop
        await self.c._async_holiday_expiry()
        self.assertEqual(stop.await_count, 1)
        self.assertTrue(self.c._holiday_timer['auto_stop_attempted'])
        self.assertEqual(self.c._holiday_timer['auto_stop_result'], 'unconfirmed')
        await self._flush_store()
        restored=C.ReqCoordinator(self.hass,self.c.mac);await restored._async_load_holiday_timer()
        self.assertEqual(restored._holiday_timer['auto_stop_result'],'unconfirmed')
        restored.stop()
        await self.c._async_holiday_expiry()
        self.assertEqual(stop.await_count, 1)

    async def test_expiry_can_end_holiday_while_fan_power_is_off(self):
        off = frame(3)
        off[0] = 0
        self.c._handle_work(payload(off))
        self.c._holiday_timer = {
            'version': 1,
            'started_at': (datetime.now(timezone.utc) - timedelta(days=1, seconds=2)).isoformat(),
            'duration_days': 1,
            'duration_seconds': 86400,
            'source': 'observed',
            'auto_stop_attempted': False,
            'auto_stop_result': None,
        }
        stop = AsyncMock()
        self.c.stop_temporary_mode = stop
        await self.c._async_holiday_expiry()
        stop.assert_awaited_once_with('holiday')
        self.assertTrue(self.c._holiday_timer['auto_stop_attempted'])


if __name__ == '__main__':
    import unittest
    unittest.main()
