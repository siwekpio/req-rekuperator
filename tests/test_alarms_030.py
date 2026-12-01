# SPDX-License-Identifier: GPL-3.0-only
"""Documented read-only history, independent current code fields and simulated MQTT."""
import asyncio
import json
from time import monotonic
from unittest import TestCase, IsolatedAsyncioTestCase
from unittest.mock import patch
from test_metadata_filters_0115 import C, Hass, message, work
from test_coordinator_diagnostics import S
from req_012_backend.protocol import ALARM_LABELS, alarm_label, build_values, decode_message_history
from types import SimpleNamespace

def history(*rows):
    return json.dumps({'GetTheListOfMessagesResult':True,'Rows':len(rows),**{str(i):row for i,row in enumerate(rows)}})

class AlarmTests(TestCase):
    def test_dictionary_and_code_fields(self):
        self.assertEqual(len(ALARM_LABELS),26)
        for code in (15,17,19,30,999):self.assertEqual(alarm_label(code),'Nieznany kod')
        for code in ALARM_LABELS:self.assertNotEqual(alarm_label(code),'Nieznany kod')
        w=work();w[40]=8;w[41]=26
        d=build_values(w,None);self.assertEqual((d['error_code'],d['message_code']),(8,26))
        for v in (None,False,-1,1.5,[],10**400):
            w[40]=v;self.assertIsNone(build_values(w,None)['error_code'])
        self.assertIsNone(build_values(None,None)['message_code'])
        w[40]=0;self.assertEqual(build_values(w,None)['error_code'],0)

    def test_documented_history_and_unknown(self):
        result=decode_message_history(history([14,16,7,11,3,20],[999,8,2,29,2,2024]))
        self.assertEqual(result['rows'][0]['device_time'],'2020-03-11T16:07')
        self.assertEqual(result['rows'][0]['year_raw'],20)
        self.assertEqual(result['rows'][1]['label'],'Nieznany kod')
        self.assertNotIn('severity',result['rows'][0])
        self.assertEqual(len(decode_message_history(history(*[[1,0,0,1,1,26]]*15))['rows']),15)

    def test_empty_ambiguous_malformed(self):
        self.assertEqual(decode_message_history(history()),{'kind':'complete','rows':[]})
        self.assertEqual(decode_message_history('{"GetTheListOfMessagesResult":true}'),{'kind':'unspecified','rows':[]})
        for raw in ('{}','[]','{','{"GetTheListOfMessagesResult":true,"Rows":1}',
                    '{"GetTheListOfMessagesResult":true,"Rows":0,"0":[]}',
                    history([14,24,7,11,3,20]),history([14,16,7,29,2,23]),
                    history([True,16,7,11,3,20]),history([14,16,7,11,3]),
                    history(*[[1,0,0,1,1,26]]*16),' '*17000):
            with self.subTest(raw=raw[:90]):
                with self.assertRaises(ValueError):decode_message_history(raw)

class HistoryCoordinatorTests(IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.c=C.ReqCoordinator(Hass(),'AA:BB:CC:DD:EE:FF')
        w=work();w[40]=1;w[41]=26
        self.c._handle_work(message(json.dumps({'CurrentWorkParametersResult':True,'Values':w})))
        self.events=[]
    async def asyncTearDown(self):
        self.c.stop()
        if self.c._history_task:await asyncio.gather(self.c._history_task,return_exceptions=True)
    async def sub(self,hass,topic,handler,qos):
        self.events.append(('sub',topic));return lambda:self.events.append(('unsub',topic))
    async def test_history_read_rate_limit_retained_and_no_ack(self):
        stamp=self.c.last_work_at
        self.c._command_waiter=asyncio.get_running_loop().create_future()
        async def pub(hass,topic,body,**kw):
            self.events.append(('pub',topic,body,kw))
            self.c._handle_message_history(message(history([1,0,0,1,1,26]),True))
            self.c._handle_message_history(message(history([26,9,10,30,11,26])))
        with patch.object(C.mqtt,'async_subscribe',self.sub,create=True),patch.object(C.mqtt,'async_publish',pub):
            await self.c.refresh_message_history();await self.c.refresh_message_history();await self.c._history_task
            await self.c.refresh_message_history()
        self.assertEqual(self.events,[('sub','AA:BB:CC:DD:EE:FF/GetTheListOfMessagesResult'),('pub','AA:BB:CC:DD:EE:FF/GetTheListOfMessages','',{'qos':0,'retain':False})])
        self.assertEqual(self.c.history_status,'received');self.assertEqual(self.c.history_result['rows'][0]['code'],26)
        self.assertEqual(self.c.last_work_at,stamp);self.assertFalse(self.c._command_waiter.done())
        self.c._command_waiter.cancel()
        self.c.stop();self.assertEqual(self.events[-1][0],'unsub')
    async def test_timeout_and_invalid_keep_prior_history(self):
        self.c.history_result=decode_message_history(history([26,9,10,30,11,26]))
        before=self.c.history_result
        async def pub(*a,**k):self.c._handle_message_history(message(history(),True))
        with patch.object(C.mqtt,'async_subscribe',self.sub,create=True),patch.object(C.mqtt,'async_publish',pub),patch.object(C,'HISTORY_RESPONSE_TIMEOUT',.02):
            await self.c.refresh_message_history();await self.c._history_task
        self.assertEqual(self.c.history_status,'timeout');self.assertIs(self.c.history_result,before)
        self.c._handle_message_history(message(history()));self.assertIs(self.c.history_result,before)
        self.c._last_history_request=monotonic()-6
        async def malformed(*a,**k):self.c._handle_message_history(message('{}'))
        with patch.object(C.mqtt,'async_publish',malformed):
            await self.c.refresh_message_history();await self.c._history_task
        self.assertEqual(self.c.history_status,'invalid');self.assertIs(self.c.history_result,before)
        self.assertTrue(self.c.is_fresh)
    async def test_stale_and_unload(self):
        self.c.last_work_at=monotonic()-151
        await self.c.refresh_message_history();self.assertIsNone(self.c._history_task)
        self.c.last_work_at=monotonic()
        async def pub(*a,**k):pass
        with patch.object(C.mqtt,'async_subscribe',self.sub,create=True),patch.object(C.mqtt,'async_publish',pub):
            await self.c.refresh_message_history();await asyncio.sleep(.01);self.c.stop();await asyncio.gather(self.c._history_task,return_exceptions=True)
        self.assertIsNone(self.c._history_waiter);self.assertEqual(self.events[-1][0],'unsub')
    async def test_sensor_diagnostics_and_unknown(self):
        entry=SimpleNamespace(data={'mac':self.c.mac},entry_id='demo',title='Demo')
        sensor=S.ReqSensor(self.c,entry,'error_code','Kod błędu',None,None)
        self.assertEqual(sensor.native_value,1);self.assertTrue(sensor.available)
        self.assertEqual(sensor.extra_state_attributes['reqnet_code_label'],alarm_label(1))
        diag=S.ReqDiagnostics(self.c,entry)
        self.assertEqual(diag.extra_state_attributes['reqnet_alarm_codes']['message_code']['code'],26)
        self.c.last_work_at=monotonic()-151
        self.assertFalse(sensor.available);self.assertIsNone(diag.extra_state_attributes['reqnet_alarm_codes']['error_code']['code'])
