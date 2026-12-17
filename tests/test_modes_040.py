# Copyright (c) 2026 siwekpio
# SPDX-License-Identifier: GPL-3.0-only
"""0.4.0 candidate: pure protocol + fake MQTT, not physical acceptance."""
import asyncio
import json
from unittest import TestCase, IsolatedAsyncioTestCase
from unittest.mock import patch
from time import monotonic
from test_metadata_filters_0115 import C, Hass, work, message
from req_012_backend import protocol as P


def frame(mode=8, length=101):
    v = work(length=length)
    v[0], v[10], v[40], v[41], v[72], v[73] = 1, mode, 0, 0, 0, 0
    v[16:26] = [80,80,25,100,80,100,20,70,30,20]
    if length > 92: v[92]=30
    return v


def payload(v):
    return message(json.dumps({'CurrentWorkParametersResult':True,'Values':v}))


class Protocol040(TestCase):
    def test_confirmed_ui_limits_and_types(self):
        for mode in ('airing','cleaning','fireplace'):
            self.assertTrue(all(P.valid_mode_duration(mode,n) for n in range(5,96,5)))
            self.assertFalse(any(P.valid_mode_duration(mode,n) for n in (0,4,6,96,True,15.0,'15')))
        self.assertTrue(all(P.valid_mode_duration('holiday',n) for n in range(1,31)))
        self.assertFalse(any(P.valid_mode_duration('holiday',n) for n in (0,31,True,1.0,'1')))
        self.assertFalse(P.valid_mode_duration('unknown',15))
        for key,(idx,lo,hi) in P.MODE_FACTORS.items():
            self.assertTrue(all(P.valid_factor(key,n) for n in range(lo,hi+1,5)))
            self.assertFalse(any(P.valid_factor(key,n) for n in (lo-5,hi+5,lo+1,True,float(lo),'30')))
        self.assertFalse(P.valid_factor('temp1',30))
        self.assertEqual(P.MODE_DEFAULTS['holiday']['duration'],7)
        self.assertEqual(P.MODE_DEFAULTS['holiday']['factors'],{'factorfortheholiday':25})
        self.assertEqual(P.MODE_DEFAULTS['fireplace']['factors'],{'factorforthefireplace':100,'factorforthehypertension':30})

    def test_separate_protection_and_heater(self):
        for prot,heat,msg in ((0,0,0),(1,0,11),(1,1,11),(1,0,0)):
            v=frame();v[73],v[72],v[41]=prot,heat,msg
            d=P.build_values(v,None)
            self.assertIs(d['ochrona_przed_zamarzaniem'],bool(prot))
            self.assertIs(d['grzalka_wstepna'],bool(heat))
            self.assertEqual(d['message_code'],msg)
        for bad in (None,2,-1,True,0.5,[],{}):
            v=frame();v[73]=bad
            self.assertIsNone(P.build_values(v,None)['ochrona_przed_zamarzaniem'])
        self.assertIsNone(P.build_values(None,None)['ochrona_przed_zamarzaniem'])

    def test_profile_and_telemetry(self):
        v=frame();self.assertTrue(P.known_mode_profile(v));self.assertFalse(P.known_mode_profile(v[:84]))
        for i in (15,90,91,93):
            x=v.copy();x[i]=0;self.assertFalse(P.known_mode_profile(x))
        self.assertEqual(P.mode_configuration(v)['factorforthehypertension'],30)
        self.assertIsNone(P.mode_configuration(v[:84])['factorforthehypertension'])
        v[45],v[47],v[29],v[31]=0,1,0,0
        self.assertEqual(P.build_values(v,None)['peripherals']['cooler_config_raw'],1)
        self.assertEqual(P.build_values(v,None)['peripherals']['cooler_status'],0)

    def test_timers_and_stop_confirmation(self):
        for mode in (4,5,6):
            v=frame(mode);v[11],v[12]=14,50
            self.assertEqual(P.temporary_remaining_seconds(v),890)
            self.assertIsNone(P.temporary_remaining_seconds(frame()))
            v[12]=60;self.assertIsNone(P.temporary_remaining_seconds(v))
        for function,code in P.TEMPORARY_STOP.items():
            self.assertTrue(P.command_matches_work(function,'',frame(8),frame(code)))
            self.assertFalse(P.command_matches_work(function,'',frame(code),frame(code)))
            self.assertFalse(P.command_matches_work(function,'',frame(0),frame(code)))
            self.assertFalse(P.command_matches_work(function,'',frame(8),frame(9)))
        v=frame(3);v[14]=2
        self.assertTrue(P.command_matches_work('TurnOnHoliday',{'days':2},v))
        self.assertFalse(P.command_matches_work('TurnOnHoliday',{'days':1},v))
        self.assertIsNone(P.build_values(frame(),None)['urlop_pozostalo_dni'])

    def test_partial_factor_confirmation(self):
        old=frame();v=old.copy();v[19]=95
        self.assertTrue(P.command_matches_work('ConfigurationForTemporaryWorkModes',{'factorfortheventilation':95},v,old))
        v[20]=75
        self.assertFalse(P.command_matches_work('ConfigurationForTemporaryWorkModes',{'factorfortheventilation':95},v,old))
        self.assertFalse(P.command_matches_work('ConfigurationForTemporaryWorkModes',{'temp1':20},v,old))

    def test_preferences_compatibility_conflict_isolation(self):
        default=P.card_preferences(None)
        self.assertTrue(default['pc']['airing']);self.assertFalse(default['android']['fireplace'])
        new=P.update_card_preference(default,0,'pc','airing',False)
        self.assertTrue(default['pc']['airing']);self.assertTrue(new['android']['airing']);self.assertFalse(new['pc']['airing'])
        self.assertRaises(ValueError,P.update_card_preference,new,0,'android','airing',False)
        new2=P.update_card_preference(new,1,'durations','holiday',3)
        self.assertEqual(new2['durations'],{'holiday':3});self.assertEqual(new2['revision'],2)
        for profile,key,value in [('android','fastheating',True),('pc','airing',1),('durations','airing',16),('durations','holiday',True)]:
            self.assertRaises(ValueError,P.update_card_preference,new2,2,profile,key,value)
        self.assertEqual(P.card_preferences({'version':99,'pc':{'airing':False}}),default)


class MQTT040(IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.c=C.ReqCoordinator(Hass(),'02:00:00:00:00:01');self.c._handle_work(payload(frame()))
        self.old=(C.COMMAND_CONFIRM_TIMEOUT,C.COMMAND_POLL_SECONDS);C.COMMAND_CONFIRM_TIMEOUT=.12;C.COMMAND_POLL_SECONDS=.02
        self.calls=[]
    async def asyncTearDown(self):
        self.c.stop()
        if self.c._config_task:await asyncio.gather(self.c._config_task,return_exceptions=True)
        C.COMMAND_CONFIRM_TIMEOUT,C.COMMAND_POLL_SECONDS=self.old

    async def test_start_stop_and_factor_one_write(self):
        next_frame=frame(5);next_frame[11],next_frame[12]=4,55
        async def pub(hass,topic,body,**kw):
            self.calls.append((topic.split('/')[-1],body,kw))
            if topic.endswith('/CurrentWorkParameters'):self.c._handle_work(payload(next_frame))
        with patch.object(C.mqtt,'async_publish',pub):
            await self.c.start_temporary_mode('cleaning',5)
            self.assertEqual(self.calls[0][:2],('TurnOnCleaning','{"time":5}'))
            next_frame=frame(8)
            await self.c.stop_temporary_mode('cleaning')
            self.assertEqual(self.calls[2][:2],('TurnOffCleaning',''))
            next_frame=frame(8);next_frame[19]=95
            await self.c.set_mode_factor('factorfortheventilation',95,100)
            self.assertEqual(self.calls[4][:2],('ConfigurationForTemporaryWorkModes','{"factorfortheventilation":95}'))
            self.assertTrue(all(x[2]=={'qos':0,'retain':False} for x in self.calls))
            self.assertEqual(len(self.calls),6)
            self.assertEqual(self.c.last_command_status,'potwierdzone')

    async def test_fireplace_holiday_formats(self):
        next_frame=frame(6);next_frame[11]=4;next_frame[12]=55
        async def pub(hass,topic,body,**kw):
            self.calls.append((topic.split('/')[-1],body))
            if topic.endswith('/CurrentWorkParameters'):self.c._handle_work(payload(next_frame))
        with patch.object(C.mqtt,'async_publish',pub):
            await self.c.start_temporary_mode('fireplace',5)
            self.assertEqual(self.calls[0],('TurnOnFireplace','{"time":5}'))
            next_frame=frame(9);await self.c.stop_temporary_mode('fireplace')
            next_frame=frame(3);next_frame[14]=2
            await self.c.start_temporary_mode('holiday',2)
            self.assertEqual(self.calls[4],('TurnOnHoliday','{"days":2}'))
            next_frame=frame(9);await self.c.stop_temporary_mode('holiday')
            self.assertEqual(self.calls[6],('TurnOffHoliday',''))

    async def test_invalid_stale_wrong_profile_and_peripheral_commands(self):
        async def pub(*args,**kw):self.calls.append(args)
        with patch.object(C.mqtt,'async_publish',pub):
            for call in (lambda:self.c.start_temporary_mode('fireplace',6),lambda:self.c.stop_temporary_mode('holiday'),lambda:self.c.set_mode_factor('factorfortheventilation',95,90),lambda:self.c.command('TurnOnFastCooling',{'time':5}),lambda:self.c.set_mode_factor('temp1',30,20)):
                with self.assertRaises(C.HomeAssistantError):await call()
            v=frame();v[93]=112;self.c._handle_work(payload(v))
            with self.assertRaises(C.HomeAssistantError):await self.c.start_temporary_mode('cleaning',5)
            v=frame();v[40]=5;self.c._handle_work(payload(v))
            with self.assertRaises(C.HomeAssistantError):await self.c.start_temporary_mode('cleaning',5)
            self.c._handle_work(payload(frame()));self.c.last_work_at=monotonic()-151
            with self.assertRaises(C.HomeAssistantError):await self.c.set_mode_factor('factorfortheventilation',95,100)
        self.assertEqual(self.calls,[])

    async def test_timeout_never_retries_mutation(self):
        async def pub(hass,topic,body,**kw):
            self.calls.append(topic.split('/')[-1])
            if topic.endswith('/CurrentWorkParameters'):self.c._handle_work(payload(frame()))
        with patch.object(C.mqtt,'async_publish',pub):
            with self.assertRaisesRegex(C.HomeAssistantError,'Brak potwierdzenia'):
                await self.c.start_temporary_mode('cleaning',5)
        self.assertEqual(self.calls.count('TurnOnCleaning'),1)
        self.assertEqual(self.c.last_command_status,'niepewne')


class RestoreDefaultsRC4(IsolatedAsyncioTestCase):
    async def test_fireplace_defaults_are_written_one_at_a_time(self):
        c=C.ReqCoordinator(Hass(),'02:00:00:00:00:45')
        current=frame(8);current[21]=80;current[92]=20
        c._handle_work(payload(current))
        calls=[]

        async def publish(hass,topic,body,**kwargs):
            name=topic.rsplit('/',1)[-1]
            calls.append((name,body,kwargs))
            if name=='ConfigurationForTemporaryWorkModes':
                values=json.loads(body)
                for key,value in values.items():
                    current[P.MODE_FACTORS[key][0]]=value
            elif name=='CurrentWorkParameters':
                c._handle_work(payload(current))

        with patch.object(C.mqtt,'async_publish',publish):
            result=await c.restore_mode_factors('fireplace')
        writes=[json.loads(body) for name,body,_ in calls if name=='ConfigurationForTemporaryWorkModes']
        self.assertEqual(writes,[{'factorforthefireplace':100},{'factorforthehypertension':30}])
        self.assertEqual(result,{'factorforthefireplace':100,'factorforthehypertension':30})
        self.assertEqual(current[21],100);self.assertEqual(current[92],30)
        self.assertTrue(all(kwargs=={'qos':0,'retain':False} for _,_,kwargs in calls))
        c.stop()

    async def test_restore_defaults_stops_after_first_unconfirmed_write(self):
        c=C.ReqCoordinator(Hass(),'02:00:00:00:00:46')
        current=frame(8);current[21]=80;current[92]=20
        c._handle_work(payload(current))
        calls=[]
        async def publish(hass,topic,body,**kwargs):
            calls.append(topic.rsplit('/',1)[-1])
            # Never return a matching snapshot for the first factor write.
            if topic.endswith('/CurrentWorkParameters'):
                c._handle_work(payload(current))
        old_timeout=C.COMMAND_CONFIRM_TIMEOUT;old_poll=C.COMMAND_POLL_SECONDS
        C.COMMAND_CONFIRM_TIMEOUT=.06;C.COMMAND_POLL_SECONDS=.01
        try:
            with patch.object(C.mqtt,'async_publish',publish):
                with self.assertRaises(C.HomeAssistantError):
                    await c.restore_mode_factors('fireplace')
        finally:
            C.COMMAND_CONFIRM_TIMEOUT=old_timeout;C.COMMAND_POLL_SECONDS=old_poll;c.stop()
        self.assertEqual(calls.count('ConfigurationForTemporaryWorkModes'),1)



class PreferenceDispatch040(IsolatedAsyncioTestCase):
    async def test_real_dispatch_preserves_other_entry_options_no_mqtt(self):
        import ast
        from pathlib import Path
        from types import SimpleNamespace
        from unittest.mock import Mock
        p=Path(__file__).resolve().parents[1]/'custom_components/req_rekuperator/__init__.py'
        method=next(n for n in ast.parse(p.read_text()).body if isinstance(n,ast.AsyncFunctionDef) and n.name=='async_setup')
        for arg in method.args.args:arg.annotation=None
        method.returns=None
        globs={'DOMAIN':'req_rekuperator','SERVICE_SCHEMAS':{'set_card_preference':None},'StaticPathConfig':lambda *args:args,'Path':Path,'__file__':str(p),'HomeAssistantError':C.HomeAssistantError,'ServiceCall':object,'update_card_preference':P.update_card_preference}
        exec(compile(ast.fix_missing_locations(ast.Module(body=[method],type_ignores=[])),str(p),'exec'),globs)
        entries={k:SimpleNamespace(domain='req_rekuperator',options={'unrelated':{'x':1}}) for k in ('a','b')}
        handlers={}
        async def register_static(_):pass
        def register(domain,action,handler,**kwargs):handlers[action]=handler
        def update(entry,options):entry.options=options
        coordinators={k:SimpleNamespace(data={},async_set_updated_data=Mock(),command=Mock()) for k in entries}
        hass=SimpleNamespace(data={'req_rekuperator':coordinators},http=SimpleNamespace(async_register_static_paths=register_static),services=SimpleNamespace(has_service=lambda *a:False,async_register=register),config_entries=SimpleNamespace(async_get_entry=entries.get,async_update_entry=update))
        self.assertTrue(await globs['async_setup'](hass,{}))
        def call(entry_id,revision,value):return handlers['set_card_preference'](SimpleNamespace(data={'entry_id':entry_id,'revision':revision,'profile':'pc','key':'airing','value':value}))
        await call('a',0,False)
        self.assertEqual(entries['a'].options['unrelated'],{'x':1})
        self.assertEqual(entries['b'].options,{'unrelated':{'x':1}})
        self.assertFalse(entries['a'].options['card_preferences_040']['pc']['airing'])
        self.assertTrue(entries['a'].options['card_preferences_040']['android']['airing'])
        with self.assertRaises(C.HomeAssistantError):await call('a',0,True)
        entries['a'].options['card_preferences_040']['version']=2
        with self.assertRaises(C.HomeAssistantError):await call('a',0,True)
        coordinators['a'].command.assert_not_called();coordinators['b'].command.assert_not_called()
        coordinators['a'].async_set_updated_data.assert_called_once()
