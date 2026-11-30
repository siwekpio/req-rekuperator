# Copyright (c) 2026 siwekpio
# SPDX-License-Identifier: GPL-3.0-only
"""New metadata/filter tests; HA and broker are simulated."""
import asyncio
import json
from datetime import datetime, timedelta, timezone
from time import monotonic
from types import SimpleNamespace
from unittest import IsolatedAsyncioTestCase, TestCase
from unittest.mock import patch

from test_coordinator_diagnostics import C, Hass
from req_012_backend.protocol import decode_filter_config, identify_device


def work(length=101, code=6):
    values = [0] * length
    values[1], values[15], values[55], values[83] = 370, code, 7.2, 79
    if length > 93:
        values[86], values[90], values[91], values[93] = 0, 9, 25, 113
    return values


def config(warning=10, cycle=90, length=50, success=True):
    values = [0] * length
    if length > 43:
        values[42], values[43] = warning, cycle
    return json.dumps({'GetWorkParametersResult': success, 'Values': values})


def message(payload, retain=False):
    return SimpleNamespace(payload=payload, retain=retain)


class ProtocolTests(TestCase):
    def test_model_mqtt_http_and_optional_fields(self):
        meta = identify_device(work(), None)
        self.assertEqual((meta['model'], meta['nominal_airflow'], meta['max_airflow']), ('reQ V.400 HRV', 400, 370))
        self.assertEqual((meta['firmware'], meta['wifi_api'], meta['mount']), ('9.25', 113, None))
        short = identify_device(work(84), {'DeviceType': '6', 'RecuperatorSoftwareVersion': '9.25', 'APIVersion': '113'})
        self.assertEqual((short['source'], short['firmware'], short['wifi_api']), ('MQTT', '9.25', 113))
        self.assertEqual(identify_device(None, {'DeviceType': 6})['model'], 'reQ V.400 HRV')
        self.assertIsNone(identify_device(None, None)['model'])

    def test_unknown_codes_conflicts_and_malformed_fields(self):
        for code in (1, 8, 99, 0, True, [], 10**400, '6.5'):
            with self.subTest(code=code):
                self.assertIsNone(identify_device(work(code=code), None)['model'])
        conflict = identify_device(work(), {'DeviceType': 8})
        self.assertEqual((conflict['source'], conflict['mqtt_code'], conflict['http_code']), ('conflict', 6, 8))
        self.assertIsNone(conflict['model'])
        self.assertEqual(identify_device(work(code=0), {'DeviceType': 6})['source'], 'HTTP')
        for code, label in ((1,'L'), (2,'R'), (0,None), (9,None)):
            values = work(); values[86] = code
            self.assertEqual(identify_device(values, None)['mount'], label)

    def test_config_valid_and_short(self):
        self.assertEqual(decode_filter_config(config()), {'cycle_days':90,'warning_days':10})
        self.assertEqual(decode_filter_config(config(0, 90, 44))['warning_days'], 0)
        for payload in (config(length=43), config(success=False), config(91,90), config(-1,90),
                        config(0,0), config(True,90), config(10,90.5), config(10,[]), '[]', '{'):
            with self.subTest(payload=payload):
                with self.assertRaises(ValueError): decode_filter_config(payload)


class CoordinatorTests(IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.c = C.ReqCoordinator(Hass(), 'AA:BB:CC:DD:EE:FF')
        self.c._handle_work(message(json.dumps({'CurrentWorkParametersResult':True,'Values':work()})))

    async def asyncTearDown(self):
        self.c.stop()
        if self.c._config_task:
            await asyncio.gather(self.c._config_task, return_exceptions=True)

    async def test_config_freshness_invalid_retained_and_no_ack(self):
        stamp = self.c.last_work_at
        waiter = asyncio.get_running_loop().create_future()
        self.c._command_waiter = waiter
        self.c._handle_config(message(config(), True))
        self.assertIsNone(self.c.filter_config)
        self.c._handle_config(message(config()))
        self.assertEqual(self.c.filter_config['warning_days'],10)
        self.assertEqual(self.c.last_work_at,stamp)
        self.assertFalse(waiter.done())
        self.c._handle_config(message(config(20,100), True))
        self.assertEqual(self.c.filter_config['cycle_days'],90)
        self.c._filter_config_at = monotonic()-1201
        self.assertIsNone(self.c.filter_config)
        self.c._handle_config(message(config()))
        self.c._handle_config(message(config(length=3)))
        self.assertIsNone(self.c.filter_config)
        self.assertTrue(self.c.is_fresh)
        self.assertEqual(self.c.data['dni_do_wymiany_filtrow'],79)
        waiter.cancel()

    async def test_http_error_and_stale_metadata(self):
        self.c.api_info = {'DeviceType':8}
        self.c.api_last_success = datetime.now(timezone.utc)
        self.assertEqual(self.c.device_metadata['source'],'conflict')
        self.c.api_error = 'failure'
        self.assertEqual(self.c.device_metadata['model'],'reQ V.400 HRV')
        self.c.api_error = None
        self.c.api_last_success -= timedelta(seconds=1201)
        self.assertEqual(self.c.device_metadata['source'],'MQTT')
        self.c.last_work_at = monotonic()-151
        self.assertIsNone(self.c.device_metadata['model'])

    async def test_poll_once_per_interval_optional_and_unsubscribe(self):
        events=[]
        async def sub(hass, topic, handler, qos):
            events.append(('sub',topic))
            return lambda: events.append(('unsub',topic))
        async def pub(hass, topic, body, **kwargs):
            events.append(('pub',topic,body,kwargs))
            if topic.endswith('/GetWorkParameters'):
                raise RuntimeError('simulated unavailable topic')
        with patch.object(C.mqtt,'async_subscribe',sub,create=True), patch.object(C.mqtt,'async_publish',pub):
            await self.c._async_update_data()
            await self.c._config_task
            self.assertTrue(self.c.is_fresh)
            await self.c._async_update_data()
            self.assertEqual(len([e for e in events if e[0]=='pub' and e[1].endswith('/GetWorkParameters')]),1)
            self.c._last_config_poll_at = monotonic()-601
            await self.c._async_update_data(); await self.c._config_task
            self.assertEqual(len([e for e in events if e[0]=='sub']),1)
            sends=[e for e in events if e[0]=='pub' and e[1].endswith('/GetWorkParameters')]
            self.assertEqual(len(sends),2)
            self.assertTrue(all(e[2:]==('',{'qos':0,'retain':False}) for e in sends))
            self.c.stop()
            self.assertEqual(len([e for e in events if e[0]=='unsub']),1)

    async def test_registry_scoped_update_and_custom_model_preserved(self):
        import sys
        from unittest.mock import Mock
        from types import ModuleType
        dev=SimpleNamespace(id='own',model=None,config_entries={'entry-a'})
        registry=SimpleNamespace(async_get_device_by_identifier=Mock(return_value=dev))
        def update(id, *, model):
            self.assertEqual(id,'own');dev.model=model
        registry.async_update_device=Mock(side_effect=update)
        mod=ModuleType('homeassistant.helpers.device_registry');mod.async_get=lambda hass:registry
        listeners=[]
        self.c.async_add_listener=lambda fn:(listeners.append(fn) or (lambda:None))
        import homeassistant.helpers as helpers
        with patch.dict(sys.modules,{'homeassistant.helpers.device_registry':mod}), patch.object(helpers,'device_registry',mod,create=True):
            self.c.async_bind_device_registry('entry-a')
            self.assertEqual(dev.model,'reQ V.400 HRV')
            registry.async_get_device_by_identifier.assert_called_with(('req_rekuperator',self.c.mac),'entry-a')
            self.c.api_info={'DeviceType':8};self.c.api_last_success=datetime.now(timezone.utc)
            listeners[0]();self.assertIsNone(dev.model)
            dev.model='User model';self.c.api_error='unavailable';listeners[0]()
            self.assertEqual(dev.model,'User model')
            self.assertEqual(registry.async_update_device.call_count,2)
