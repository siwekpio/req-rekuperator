# SPDX-License-Identifier: GPL-3.0-only
"""Approved diagnostic dictionary, matching browser data and no stale advice."""
import json
import re
from pathlib import Path
from time import monotonic
from types import SimpleNamespace
from unittest import TestCase
from test_metadata_filters_0115 import C, Hass, message, work
from test_coordinator_diagnostics import S
from req_012_backend.alarm_details import ALARM_DETAILS, UNKNOWN_DETAIL, alarm_details
from req_012_backend.protocol import ALARM_LABELS

class AlarmDetailsTests(TestCase):
    def test_dictionary_matches_frontend(self):
        js=(Path(__file__).resolve().parents[1]/'www/rekuperator-js.js').read_text()
        for name,expected in [('REQ_ALARM_DETAILS', {str(k):v for k,v in ALARM_DETAILS.items()}),('REQ_UNKNOWN_ALARM',UNKNOWN_DETAIL)]:
            value=json.loads(re.search(r'^const '+name+r' = (.+);$',js,re.M)[1]);self.assertEqual(value,expected)
        self.assertEqual(len(ALARM_DETAILS),26)
        for code,detail in ALARM_DETAILS.items():
            self.assertEqual(set(detail),{'label','description','cause','user_advice','installer_advice'})
            self.assertTrue(all(detail.values()))
            self.assertEqual(ALARM_LABELS[code],detail['label'])
        self.assertNotIn('2000',ALARM_DETAILS[13]['cause'])
        self.assertNotIn('50 ppm',ALARM_DETAILS[13]['cause'])
    def test_unknown_and_inactive(self):
        for code in (15,17,19,30,999):self.assertEqual(alarm_details(code),UNKNOWN_DETAIL)
        for code in (0,None,False,-1,1.5,'1'):self.assertIsNone(alarm_details(code))
        copy=alarm_details(1);copy['label']='test';self.assertNotEqual(alarm_details(1),copy)
    def test_sensor_attributes_and_staleness(self):
        c=C.ReqCoordinator(Hass(),'AA:BB:CC:DD:EE:FF')
        entry=SimpleNamespace(data={'mac':c.mac},entry_id='demo',title='Demo')
        def update(error,comm):
            w=work();w[40]=error;w[41]=comm
            c._handle_work(message(json.dumps({'CurrentWorkParametersResult':True,'Values':w})))
        update(1,26)
        a=S.ReqSensor(c,entry,'error_code','Kod błędu',None,None)
        b=S.ReqSensor(c,entry,'message_code','Kod komunikatu',None,None)
        for sensor,code in [(a,1),(b,26)]:
            self.assertEqual(sensor.native_value,code)
            for k in ('description','cause','user_advice','installer_advice'):
                self.assertEqual(sensor.extra_state_attributes['reqnet_'+k],ALARM_DETAILS[code][k])
        update(999,0)
        self.assertEqual(a.extra_state_attributes['reqnet_cause'],UNKNOWN_DETAIL['cause'])
        self.assertNotIn('reqnet_description',b.extra_state_attributes)
        c.last_work_at=monotonic()-151
        self.assertFalse(a.available);self.assertNotIn('reqnet_cause',a.extra_state_attributes)
        c.stop()
