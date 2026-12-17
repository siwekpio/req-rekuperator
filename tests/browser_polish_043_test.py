# Copyright (c) 2026 siwekpio
# SPDX-License-Identifier: GPL-3.0-only
"""RC3 tiles, history UI and theoretical fireplace preview; mocked HA."""
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
html=(root/'browser_harness.html').read_text(encoding='utf-8').replace('<script src="../www/rekuperator-js.js"></script>', '<script>'+(root.parent/'www/rekuperator-js.js').read_text(encoding='utf-8')+'</script>')
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None,args=['--no-sandbox'])
    for width in (320,390,1680):
        page=browser.new_page(viewport={'width':width,'height':780}); errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html)
        card=page.locator('req-rekuperator-card')
        page.evaluate('''()=>{const h=TEST.hass,attr=key=>({reqnet_entry_id:'demo-integration-entry',reqnet_key:key});
        const vis={auto:true,manual:true,airing:true,holiday:true,cleaning:false,fireplace:false,power:true,bypass:true,comfort:true};
        const base=Date.now()-120000;const ev=(t,state)=>({last_changed:new Date(base+t*1000).toISOString(),state});
        h.states['sensor.my_req_diagnostyka']={state:'Połączono',attributes:{...attr('diagnostyka'),reqnet_known_mode_profile:true,reqnet_card_preferences:{version:1,revision:0,pc:{...vis},android:{...vis},durations:{}},reqnet_device_metadata:{max_airflow:370,source:'MQTT'},reqnet_mode_configuration:{factorfortheventilation:100,factorforthecleaning:80,factorforthefireplace:70,factorfortheholiday:25,factorforthehypertension:25},reqnet_alarm_codes:{error_code:{code:5,label:'Błąd testowy'},message_code:{code:11,label:'Ochrona przed zamarzaniem'}}}};
        for(const key of ['error_code','message_code'])h.states['sensor.my_req_'+key]={state:'0',attributes:attr(key)};
        window.histCalls=0;h.callApi=async(method,path)=>{histCalls++;const id=new URLSearchParams(path.split('?')[1]).get('filter_entity_id');const code=id?.endsWith('error_code')?'5':'11';return [[ev(0,'0'),ev(1,code),ev(8,'0'),ev(11,code),ev(18,'0')]]};
        TEST.ctl.hass=h;
        }''')
        geom=card.evaluate('''c=>{const tiles=[...c.shadowRoot.querySelectorAll('.tile')];return tiles.map(t=>{const a=t.getBoundingClientRect(),m=t.querySelector('.metric-meter').getBoundingClientRect(),f=t.querySelector('.tile-foot');return {top:a.top,meter:m.top-a.top,gap:f.getBoundingClientRect().top-m.bottom,foot:f.getBoundingClientRect().height,border:getComputedStyle(f).borderTopWidth}})}''')
        print(width,'geometry',geom)
        assert all(t['border']=='0px' for t in geom),geom
        assert all(t['gap']>=7.5 for t in geom),geom
        if width<=600: assert all(t['gap']<=13 for t in geom),geom
        assert max(t['meter'] for t in geom)-min(t['meter'] for t in geom)<=1.5,geom
        chart=card.locator('[data-action="charts"]');assert chart.is_visible() and chart.evaluate('e=>parseFloat(getComputedStyle(e).borderTopWidth)')>0
        assert abs(chart.bounding_box()['height']-card.locator('.tile-foot [data-action="comfort"]').bounding_box()['height'])<=1.5
        card.locator('[data-action="settings"]').click()
        toggle=card.locator('[data-action="mode-settings-toggle"]');assert toggle.locator('svg').count()==1
        toggle.click();assert toggle.get_attribute('aria-expanded')=='true'
        n=page.evaluate('TEST.calls.length')
        card.locator('[data-action="mode-edit"][data-mode="fireplace"]').click()
        preview=card.locator('[data-fireplace-preview]');assert '259 m³/h' in preview.inner_text() and '194 m³/h' in preview.inner_text() and '65 m³/h' in preview.inner_text()
        card.locator('[data-action="adjust"][data-key="factorforthefireplace"][data-delta="1"]').click();assert '278 m³/h' in preview.inner_text() and '208 m³/h' in preview.inner_text()
        card.locator('[data-action="adjust"][data-key="factorforthefireplace"][data-delta="-1"]').click()
        card.locator('[data-action="adjust"][data-key="factorforthehypertension"][data-delta="1"]').click();assert '259 m³/h' in preview.inner_text() and '181 m³/h' in preview.inner_text() and '78 m³/h' in preview.inner_text()
        page.evaluate('delete TEST.hass.states["sensor.my_req_diagnostyka"].attributes.reqnet_device_metadata.max_airflow')
        card.locator('[data-action="adjust"][data-key="factorforthehypertension"][data-delta="1"]').click();assert 'brak potwierdzonych danych' in preview.inner_text()
        card.locator('[data-action="mode-editor-close"]').click();assert page.evaluate('TEST.calls.length')==n
        card.locator('[data-action="settings-alarms-toggle"]').click();out=card.locator('[data-ha-alarm-history]');out.locator('.req040-group').first.wait_for()
        group=out.locator('.req040-group').first
        assert '0 godz. 0 min 17 s rozpiętości' in group.inner_text()
        group.locator('[data-action="ha-alarm-group-toggle"]').click()
        assert '0 godz. 0 min 17 s / 0 godz. 0 min 14 s' in out.inner_text()
        assert card.evaluate('c=>[c._haAlarmDuration(0),c._haAlarmDuration(3661),c._haAlarmDuration(90061),c._haAlarmDuration(null)]')==['0 godz. 0 min 0 s','1 godz. 1 min 1 s','25 godz. 1 min 1 s','—']
        opt=card.locator('[data-action="ha-options-toggle"]');assert opt.is_visible() and not card.locator('#ha-history-options').is_visible()
        assert out.locator('.req043-error').first.evaluate('e=>getComputedStyle(e).color')=='rgb(255, 133, 133)'
        assert out.locator('.req043-message').first.evaluate('e=>getComputedStyle(e).color')=='rgb(242, 191, 112)'
        opt.click();assert card.locator('#ha-history-options').is_visible()
        for action in ('ha-alarm-range','ha-alarm-filter','ha-alarm-view','ha-alarm-gap'):
            assert card.locator(f'[data-action="{action}"]').first.is_visible()
        card.locator('[data-action="ha-alarm-view"][data-view="detail"]').click();assert opt.is_visible() and not card.locator('[data-ha-gap-controls]').is_visible()
        card.locator('[data-action="ha-alarm-filter"][data-filter="error_code"]').click();assert out.locator('.ha-alarm-event').count()==2
        opt.click();assert not card.locator('#ha-history-options').is_visible() and 'Szczegółowy' in card.locator('[data-ha-options-summary]').inner_text()
        assert page.evaluate('histCalls')==2
        card.locator('[data-action="close"]').click();card.locator('[data-action="settings"]').click();card.locator('[data-settings-tab="karta"]').click()
        card.locator('[data-action="card-settings-tab"][data-tab="visibility"]').click()
        assert card.locator('[data-action="pref-toggle"][data-profile="pc"]').count()==9 and card.locator('[data-action="pref-toggle"][data-profile="android"]').count()==9
        card.locator('[data-action="card-settings-tab"][data-tab="profile"]').click();assert card.locator('[data-action="profile-select"]').count()==3
        assert not errors,errors
        assert not page.evaluate('document.documentElement.scrollWidth>innerWidth+1')
        print('RC3 tiles/history/fireplace/card settings',width,'PASS');page.close()
    browser.close()
