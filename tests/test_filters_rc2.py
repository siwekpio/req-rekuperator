# Copyright (c) 2026 siwekpio
# SPDX-License-Identifier: GPL-3.0-only
"""RC2: simulated broker, state-confirmed filter configuration; no physical writes."""
import asyncio
import json
from time import monotonic
from unittest import IsolatedAsyncioTestCase, TestCase
from unittest.mock import patch

from test_metadata_filters_0115 import C, Hass, config, message, work
from req_012_backend.protocol import valid_filter_write


class WriteValidation(TestCase):
    def test_local_limits_and_types(self):
        for pair in ((90,10),(1,0),(365,364)):
            self.assertTrue(valid_filter_write(*pair))
        for pair in ((0,0),(366,10),(90,90),(90,-1),(True,0),(90,False),(90.0,10),(90,'10'),(90,None)):
            self.assertFalse(valid_filter_write(*pair))


class FilterWriteTests(IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.c=C.ReqCoordinator(Hass(),'AA:BB:CC:DD:EE:FF')
        self.c._handle_work(message(json.dumps({'CurrentWorkParametersResult':True,'Values':work()})))
        self.c._handle_config(message(config()))
        self.calls=[]
        self.saved_timeout=C.COMMAND_CONFIRM_TIMEOUT; self.saved_poll=C.COMMAND_POLL_SECONDS
        C.COMMAND_CONFIRM_TIMEOUT=.16; C.COMMAND_POLL_SECONDS=.025

    async def asyncTearDown(self):
        self.c.stop()
        if self.c._config_task:
            await asyncio.gather(self.c._config_task,return_exceptions=True)
        C.COMMAND_CONFIRM_TIMEOUT=self.saved_timeout; C.COMMAND_POLL_SECONDS=self.saved_poll

    async def test_save_once_and_matching_readback(self):
        before=self.c.last_work_at
        async def pub(hass,topic,body,**kwargs):
            self.calls.append((topic.split('/')[-1],body,kwargs))
            if topic.endswith('/SetFiltersParameters'):
                self.assertIsNone(self.c.filter_config)
            if topic.endswith('/GetWorkParameters'):
                self.c._handle_config(message(config(20,120)))
        with patch.object(C.mqtt,'async_publish',pub):
            await self.c.set_filter_config(120,20,90,10)
        self.assertEqual([x[0] for x in self.calls],['SetFiltersParameters','GetWorkParameters'])
        self.assertEqual(json.loads(self.calls[0][1]),{'daysbefore':20,'messagefrequency':120})
        self.assertEqual(self.calls[1][1],'')
        self.assertTrue(all(x[2]=={'qos':0,'retain':False} for x in self.calls))
        self.assertEqual(self.c.last_work_at,before)
        self.assertEqual(self.c.work[83],79)
        self.assertEqual(self.c.filter_config,{'cycle_days':120,'warning_days':20})
        self.assertEqual(self.c.last_command_status,'potwierdzone')

    async def test_no_confirmation_from_retained_early_wrong_or_work(self):
        async def pub(hass,topic,body,**kwargs):
            self.calls.append(topic.split('/')[-1])
            if topic.endswith('/SetFiltersParameters'):
                self.c._handle_config(message(config(20,120)))  # arrives before publish returned
            if topic.endswith('/GetWorkParameters'):
                self.c._handle_config(message(config(20,120),True))
                self.c._handle_config(message(config(10,120)))  # cycle only
                self.c._handle_work(message(json.dumps({'CurrentWorkParametersResult':True,'Values':work()})))
        with patch.object(C.mqtt,'async_publish',pub):
            with self.assertRaisesRegex(C.HomeAssistantError,'Brak potwierdzenia'):
                await self.c.set_filter_config(120,20,90,10)
        self.assertEqual(self.calls.count('SetFiltersParameters'),1)
        self.assertGreaterEqual(self.calls.count('GetWorkParameters'),1)
        self.assertNotIn('ReplaceFilters',self.calls)
        self.assertEqual(self.c.last_command_status,'niepewne')
        self.assertEqual(self.c.filter_config,{'cycle_days':120,'warning_days':10})
        self.assertFalse(self.c._command_active)

    async def test_reject_invalid_stale_conflict_noop_and_concurrent(self):
        async def pub(*args,**kwargs):self.calls.append(args)
        with patch.object(C.mqtt,'async_publish',pub):
            for args in ((0,0,90,10),(120,120,90,10),(120,20,99,10),(120,20,90,False),(90,10,90,10)):
                if args==(90,10,90,10):await self.c.set_filter_config(*args)
                else:
                    with self.assertRaises(C.HomeAssistantError):await self.c.set_filter_config(*args)
            self.c._filter_config_at=monotonic()-1201
            with self.assertRaises(C.HomeAssistantError):await self.c.set_filter_config(120,20,90,10)
            self.c._handle_config(message(config()))
            self.c._command_active=True
            with self.assertRaisesRegex(C.HomeAssistantError,'Inne polecenie'):
                await self.c.set_filter_config(120,20,90,10)
        self.assertEqual(self.calls,[])

    async def test_publish_error_keeps_old_values_as_stale_no_retry(self):
        async def pub(hass,topic,body,**kwargs):
            self.calls.append(topic.split('/')[-1]);raise OSError('simulated MQTT failure')
        with patch.object(C.mqtt,'async_publish',pub):
            with self.assertRaises(C.HomeAssistantError):await self.c.set_filter_config(120,20,90,10)
        self.assertEqual(self.calls,['SetFiltersParameters'])
        self.assertIsNone(self.c.filter_config)
        self.assertEqual(self.c.last_known_filter_config,{'cycle_days':90,'warning_days':10})
        self.assertEqual(self.c.last_command_status,'niepewne')
        self.c._handle_config(message('{bad'))
        self.assertEqual(self.c.last_known_filter_config,{'cycle_days':90,'warning_days':10})

    async def test_open_accordion_read_is_rate_limited_and_only_read(self):
        async def sub(hass,topic,handler,qos):return lambda:None
        async def pub(hass,topic,body,**kwargs):self.calls.append((topic.split('/')[-1],body,kwargs))
        with patch.object(C.mqtt,'async_subscribe',sub,create=True),patch.object(C.mqtt,'async_publish',pub):
            await self.c.refresh_filter_config();await self.c._config_task
            await self.c.refresh_filter_config()
            self.assertEqual(len(self.calls),1)
            self.c._last_config_poll_at=monotonic()-6
            await self.c.refresh_filter_config();await self.c._config_task
        self.assertEqual(self.calls,[('GetWorkParameters','',{'qos':0,'retain':False})]*2)
