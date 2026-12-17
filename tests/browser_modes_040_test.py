# Copyright (c) 2026 siwekpio
# SPDX-License-Identifier: GPL-3.0-only
"""0.4.0 UI candidate: no real HA or physical device."""
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
html=(root/'browser_harness.html').read_text(encoding='utf-8').replace('<script src="../www/rekuperator-js.js"></script>', '<script>'+(root.parent/'www/rekuperator-js.js').read_text(encoding='utf-8')+'</script>')
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None,args=['--no-sandbox'])
    for width in (320,390,1680):
        page=browser.new_page(viewport={'width':width,'height':900});errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html,wait_until='load')
        card=page.locator('req-rekuperator-card');chart=page.locator('req-rekuperator-charts')
        page.evaluate('''()=>{
            const h=TEST.hass,entry='demo-integration-entry';const attr=(key)=>({reqnet_entry_id:entry,reqnet_key:key});
            const vis={auto:true,manual:true,airing:true,holiday:true,cleaning:false,fireplace:false,power:true,bypass:true,comfort:true};
            const prefs={version:1,revision:0,pc:{...vis},android:{...vis},durations:{}};
            h.states['sensor.my_req_diagnostyka']={state:'Połączono',attributes:{...attr('diagnostyka'),reqnet_known_mode_profile:true,reqnet_card_preferences:prefs,
                reqnet_mode_configuration:{factorfortheventilation:100,factorforthecleaning:80,factorforthefireplace:100,factorfortheholiday:25,factorforthehypertension:30},reqnet_alarm_codes:{error_code:{code:0,label:''},message_code:{code:0,label:''}},reqnet_peripherals:{heater_config_raw:0,cooler_config_raw:0,parallel_mode:0}}};
            for(const [key,value] of [['error_code','0'],['message_code','0'],['urlop_pozostalo_dni','2']])h.states['sensor.my_req_'+key]={state:value,attributes:attr(key)};
            h.states['binary_sensor.my_req_ochrona_przed_zamarzaniem']={state:'on',attributes:attr('ochrona_przed_zamarzaniem')};
            h.states['sensor.my_req_przewietrzanie_pozostalo_sekund']={state:'890',attributes:{...attr('przewietrzanie_pozostalo_sekund'),reqnet_sample_utc:new Date().toISOString()}};
            h.states['sensor.my_req_tryb_nadrzedny_pozostalo_sekund']={state:'890',attributes:{...attr('tryb_nadrzedny_pozostalo_sekund'),reqnet_sample_utc:new Date().toISOString()}};
            h.callService=async(domain,service,data)=>{
                TEST.calls.push({domain,service,data});
                if(service==='set_card_preference'){
                    if(data.revision!==prefs.revision)throw Error('conflict');
                    prefs[data.profile][data.key]=data.value;prefs.revision++;
                    TEST.ctl.hass=h;
                }else if(service==='set_mode_factor'){
                    if(h.states['sensor.my_req_diagnostyka'].attributes.reqnet_mode_configuration[data.key]!==data.expected)throw Error('stale expected');
                    h.states['sensor.my_req_diagnostyka'].attributes.reqnet_mode_configuration[data.key]=data.value;
                    TEST.ctl.hass=h;
                }else if(service==='restore_mode_defaults'){
                    const defaults={airing:{duration:15,factors:{factorfortheventilation:100}},cleaning:{duration:15,factors:{factorforthecleaning:80}},fireplace:{duration:15,factors:{factorforthefireplace:100,factorforthehypertension:30}},holiday:{duration:7,factors:{factorfortheholiday:25}}}[data.mode];
                    prefs.durations[data.mode]=defaults.duration;prefs.revision++;
                    Object.assign(h.states['sensor.my_req_diagnostyka'].attributes.reqnet_mode_configuration,defaults.factors);
                    TEST.ctl.hass=h;
                }
            };
            TEST.ctl.hass=h;TEST.chart.hass=h;
            if(TEST.chart._config.charts.some(c=>c.series.some(x=>x.entity==='binary_sensor.my_req_ochrona_przed_zamarzaniem')))throw Error('protection must stay off default charts');
            window.setMode=m=>{h.states['sensor.my_req_aktualny_tryb'].state=m;TEST.ctl.hass=h;};
            window.setProfileReady=v=>{h.states['sensor.my_req_diagnostyka'].attributes.reqnet_known_mode_profile=v;TEST.ctl.hass=h;};
            // Parser/grouping tests: only observed zero bridges, never a missing-data bridge.
            const base=Date.now()-1000000;const ev=a=>a.map(([t,state])=>({state,last_changed:new Date(base+t*1000).toISOString()}));
            const ep=a=>reqAlarmEpisodes(ev(a),base,base+900000,'error_code','0').episodes;
            const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
            assert(reqGroupAlarmEpisodes(ep([[0,'0'],[1,'5'],[10,'0'],[13,'5'],[20,'0']]),10).length===1,'short zero bridge');
            assert(reqGroupAlarmEpisodes(ep([[0,'0'],[1,'5'],[10,'0'],[11,'unknown'],[12,'0'],[13,'5'],[20,'0']]),10).length===2,'unknown bridge');
            assert(reqGroupAlarmEpisodes(ep([[0,'0'],[1,'5'],[10,'6'],[11,'0'],[13,'5'],[20,'0']]),10).length===3,'different code');
            assert(reqGroupAlarmEpisodes(ep([[0,'0'],[1,'5'],[10,'0'],[21,'5'],[30,'0']]),10).length===2,'long bridge');
        }''')
        card.locator('[data-action="settings"]').click();card.locator('[data-settings-tab="karta"]').click()
        def pref(profile,key):return card.locator(f'[data-action="pref-toggle"][data-profile="{profile}"][data-key="{key}"]')
        card.locator('[data-action="card-settings-tab"][data-tab="profile"]').click();card.locator('[data-action="profile-select"][data-profile="pc"]').click();card.locator('[data-action="card-settings-tab"][data-tab="visibility"]').click()
        pref('pc','airing').click();page.wait_for_function('!TEST.ctl._prefsBusy')
        assert pref('pc','airing').inner_text()=='Nie';card.locator('[data-action="card-settings-tab"][data-tab="visibility"]').click();assert pref('android','airing').inner_text()=='Tak';card.locator('[data-action="card-settings-tab"][data-tab="visibility"]').click()
        assert not card.locator('.modes [data-action="airing"]').is_visible()
        pref('pc','cleaning').click();page.wait_for_function('!TEST.ctl._prefsBusy')
        assert card.locator('.modes [data-action="cleaning"]').is_visible()
        card.locator('[data-action="card-settings-tab"][data-tab="profile"]').click();card.locator('[data-action="profile-select"][data-profile="android"]').click()
        assert card.locator('.modes [data-action="airing"]').is_visible() and not card.locator('.modes [data-action="cleaning"]').is_visible()
        card.locator('[data-action="card-settings-tab"][data-tab="profile"]').click();card.locator('[data-action="profile-select"][data-profile="pc"]').click();card.locator('[data-action="card-settings-tab"][data-tab="visibility"]').click()
        card.locator('.settings-dialog [data-action="close"]').click();page.evaluate("setMode('Przewietrzanie')")
        assert not card.locator('.modes [data-action="airing"]').is_visible()
        assert card.locator('[data-mode-summary] [data-action="stop-mode"]').is_visible()
        assert 'Ochrona przed zamarzaniem' in card.locator('[data-mode-summary]').inner_text()
        card.locator('[data-action="stop-mode"]').click();card.locator('[data-action="stop-mode-confirm"]').click()
        page.wait_for_function('!TEST.ctl._busy');assert page.evaluate('TEST.calls.at(-1).service')=='stop_temporary_mode'
        # New command uses explicit time; hiding/visibility never activates fast modes.
        page.evaluate("setMode('Tryb ręczny')")
        card.locator('.modes [data-action="cleaning"]').click();assert card.locator('[data-draft="duration"]').get_attribute('step')=='5'
        card.locator('[data-action="new-mode-confirm"]').click();page.wait_for_function('!TEST.ctl._busy')
        assert page.evaluate('TEST.calls.at(-1).data.mode')=='cleaning'
        page.evaluate('setProfileReady(false)');assert not card.locator('.modes [data-action="cleaning"]').is_visible();page.evaluate('setProfileReady(true)')
        # Local duration preference distinct from single-coefficient physical write.
        card.locator('[data-action="settings"]').click();card.locator('[data-settings-tab="rekuperator"]').click();card.locator('[data-action="mode-settings-toggle"]').click()
        card.locator('[data-action="mode-edit"][data-mode="holiday"]').click();assert card.locator('[data-control="duration"] input').input_value()=='7'
        card.locator('[data-action="adjust"][data-key="duration"][data-delta="1"]').click()
        card.locator('[data-action="mode-save-duration"]').click();page.wait_for_function("!TEST.ctl._busy && TEST.ctl._modeEditorNotice.includes('zapisany')")
        assert page.evaluate('TEST.calls.at(-1).data.profile')=='durations'
        card.locator('[data-action="mode-editor-close"]').click()
        card.locator('[data-action="mode-edit"][data-mode="airing"]').click();
        card.locator('[data-action="adjust"][data-key="factorfortheventilation"][data-delta="-1"]').click()
        card.locator('[data-action="mode-save-factor"][data-key="factorfortheventilation"]').click();page.wait_for_function('!TEST.ctl._busy')
        assert page.evaluate('TEST.calls.at(-1).data.value')==95 and page.evaluate('TEST.calls.at(-1).data.expected')==100
        card.locator('[data-action="mode-editor-close"]').click();card.locator('.settings-dialog [data-action="close"]').click()
        # History from HA: eight intervals become one group, filter and expand without extra requests.
        page.evaluate('''()=>{
            const h=TEST.hass;window.histCalls=0;h.callApi=async(method,path)=>{histCalls++;const id=new URLSearchParams(path.split('?')[1]).get('filter_entity_id');const base=Date.now()-120000;const ev=(t,state)=>({last_changed:new Date(base+t*1000).toISOString(),state});
            if(id?.endsWith('error_code'))return [[ev(0,'0'),...Array.from({length:8},(_,i)=>[ev(1+i*10,'5'),ev(8+i*10,'0')]).flat()]];
            if(id?.endsWith('message_code'))return [[ev(0,'0'),ev(1,'11'),ev(20,'0')]];return [];};TEST.ctl.hass=h;
        }''')
        card.locator('[data-action="settings"]').click();card.locator('[data-action="settings-alarms-toggle"]').click()
        out=card.locator('[data-ha-alarm-history]');out.locator('.req040-group').wait_for();assert out.locator('.ha-alarm-event').count()==2
        assert not card.locator('#ha-history-options').is_visible()
        card.locator('[data-action="ha-options-toggle"]').click()
        card.locator('[data-action="ha-alarm-filter"][data-filter="error_code"]').click();assert out.locator('.ha-alarm-event').count()==1
        card.locator('[data-action="ha-alarm-group-toggle"]').click();assert out.locator('.ha-alarm-child').count()==8
        card.locator('[data-action="ha-alarm-view"][data-view="detail"]').click();assert out.locator('.ha-alarm-event').count()==8
        card.locator('[data-action="ha-alarm-filter"][data-filter="message_code"]').click();assert out.locator('.ha-alarm-event').count()==1
        assert page.evaluate('histCalls')==2
        assert not errors,errors
        assert not page.evaluate('document.documentElement.scrollWidth>innerWidth+1')
        print('0.4.0 mode/profile/history browser',width,'PASS');page.close()
    browser.close()
