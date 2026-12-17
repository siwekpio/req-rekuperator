# SPDX-License-Identifier: GPL-3.0-only
"""RC2 dialog/visibility and explicit OFF overlays; mocked HA, no real device."""
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
html=(root/'browser_harness.html').read_text().replace('<script src="../www/rekuperator-js.js"></script>', '<script>'+(root.parent/'www/rekuperator-js.js').read_text()+'</script>')
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None,args=['--no-sandbox'])
    for width in (320,390,1680):
        page=browser.new_page(viewport={'width':width,'height':650},user_agent=('Mozilla/5.0 (Linux; Android 14) Mobile' if width<600 else 'Mozilla/5.0 (X11; Linux x86_64)'))
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html)
        card=page.locator('req-rekuperator-card')
        page.evaluate('''()=>{
            const {hass:h,ctl,chart}=TEST, entry='demo-integration-entry';const attr=key=>({reqnet_entry_id:entry,reqnet_key:key});
            const vis={auto:true,manual:true,airing:true,holiday:true,cleaning:false,fireplace:false,power:true,bypass:true,comfort:true};
            window.prefs={version:1,revision:0,pc:{...vis},android:{...vis},durations:{}};
            h.states['sensor.my_req_diagnostyka']={state:'Połączono',attributes:{...attr('diagnostyka'),reqnet_known_mode_profile:true,reqnet_card_preferences:prefs,reqnet_alarm_codes:{error_code:{code:0,label:''},message_code:{code:11,label:'Ochrona przed zamarzaniem'}},reqnet_mode_configuration:{factorfortheventilation:100,factorforthecleaning:80,factorforthefireplace:100,factorfortheholiday:25,factorforthehypertension:30}}};
            h.states['binary_sensor.my_req_grzalka_wstepna'].state='on';h.states['sensor.my_req_stan_bypassu'].state='Otwarty (Auto)';
            h.states['sensor.my_req_aktualny_tryb'].state='Przewietrzanie';h.states['binary_sensor.my_req_ochrona_przed_zamarzaniem']={state:'on',attributes:attr('ochrona_przed_zamarzaniem')};
            h.callService=async(domain,service,data)=>{TEST.calls.push({domain,service,data});if(service==='set_card_preference'){await new Promise(r=>setTimeout(r,200));if(data.revision!==prefs.revision)throw Error('conflict');prefs[data.profile][data.key]=data.value;prefs.revision++;ctl.hass=h;}};
            window.setPower=v=>{h.states['switch.my_req_zasilanie'].state=v;ctl.hass=h;chart.hass=h;};
            window.setError=v=>{h.states['sensor.my_req_diagnostyka'].attributes.reqnet_alarm_codes.error_code={code:v,label:'Błąd testowy'};ctl.hass=h;};
            ctl.hass=h;chart.hass=h;
            const t=Date.now()-4000000,M=60000;window.t=t;
            const r=(state,m)=>({state,last_changed:new Date(t+m*M).toISOString()});
            h.callApi=async(method,q)=>{const id=new URLSearchParams(q.split('?')[1]).get('filter_entity_id');return id.includes('zasilanie')?[[r('on',0),r('off',10),r('on',20),r('unavailable',30),r('on',40)]]:id.includes('grzalka')?[[r('on',0)]]:id.includes('bypass')?[[r('Otwarty (Auto)',0)]]:[[r('20',0)]];};
            chart._range='Od–do';chart._customRange={start:new Date(t),end:new Date(t+60*M)};chart._loadChart(true);
        }''')
        page.wait_for_function('TEST.chart._currentData?.valuePoints>0&&!TEST.chart._loading')
        assert page.evaluate('TEST.ctl._profile()')==('android' if width<600 else 'pc')
        # Explicit OFF only, errors remain, raw telemetry unchanged, protection entity not removed.
        page.evaluate('setPower("off")');assert 'Rekuperator wyłączony' in card.locator('[data-status]').inner_text()
        assert 'Ochrona' not in card.locator('[data-status]').inner_text()
        assert card.locator('[data-heater-indicator]').get_attribute('opacity')=='0' and not card.locator('[data-mode-summary]').is_visible()
        page.evaluate('setError(5)');assert 'Błąd 5' in card.locator('[data-status]').inner_text() and 'Rekuperator wyłączony' in card.locator('[data-status]').inner_text()
        page.evaluate('setError(0);setPower("unknown")');assert 'Rekuperator wyłączony' not in card.locator('[data-status]').inner_text()
        page.evaluate('setPower("on")');assert card.locator('[data-heater-indicator]').get_attribute('opacity')=='1'
        assert page.evaluate('TEST.hass.states["binary_sensor.my_req_grzalka_wstepna"].state')=='on'
        for idx,cid in enumerate(('temperatures','air-quality','airflow-power')):
            page.evaluate(f'TEST.chart._chartIndex={idx};TEST.chart._loadChart(true)');page.wait_for_function(f'TEST.chart._currentData?.chartId==="{cid}"&&!TEST.chart._loading')
            page.evaluate('''()=>{const c=TEST.chart,p=c._currentData,M=60000;
                const areas=c._activeChart().series.filter(s=>c._operationArea(s));if(areas.length!==2)throw Error('missing operation areas');
                if(c._activeChart().series.some(s=>s.entity.includes('ochrona_przed_zamarzaniem')))throw Error('protection overlay');
                for(const s of areas){const a=p.data.get(s.entity), at=m=>a.some(x=>x.value===1&&x.start<=t+m*M&&x.end>t+m*M);if(!at(5)||at(15)||!at(25)||!at(35))throw Error('OFF mask or unknown semantics');}
                c._viewport={start:t,end:t+60*M};c._draw();const time=t+15*M;c._showTooltip(c._plot.left+c._plot.width*(time-t)/(60*M),c._plot.top+20);
                const tip=c.shadowRoot.querySelector('.tooltip').innerText;if(!tip.includes('Rek. wyłączony')||tip.includes('Grzałka')||tip.includes('Bypass'))throw Error('OFF tooltip '+tip);c._hideTooltip();
                const points=[{time:0,start:0,end:100,value:1}];const mask=c._maskStoppedArea(points,[{start:20,end:40,value:1},{start:60,end:80,value:1}]);if(JSON.stringify(mask.map(x=>[x.start,x.end]))!==JSON.stringify([[0,20],[40,60],[80,100]])||points[0].end!==100)throw Error('exact split');
            }''')
        # Separate edit tab does not select client profile; preference change doesn't recreate dialog or scroll to top.
        card.locator('[data-action="settings"]').click();card.locator('[data-settings-tab="karta"]').click()
        dlg=card.locator('.req042-settings');assert dlg.is_visible()
        assert dlg.bounding_box()['width']>(800 if width>600 else 250)
        assert dlg.bounding_box()['width']<=width
        active='android' if width<600 else 'pc';other='pc' if active=='android' else 'android'
        card.locator('[data-action="card-settings-tab"][data-tab="visibility"]').click()
        assert page.evaluate('TEST.ctl._profile()')==active
        sc=dlg.locator('.req042-scroll');target=card.locator(f'[data-action="pref-toggle"][data-key="comfort"][data-profile="{active}"]');target.scroll_into_view_if_needed()
        page.evaluate('window.dialogBefore=TEST.ctl.shadowRoot.querySelector(".req042-settings");window.scrollBefore=dialogBefore.querySelector(".req042-scroll").scrollTop')
        if width<600: assert page.evaluate('scrollBefore')>0
        target.click();page.wait_for_function('!TEST.ctl._prefsBusy')
        assert page.evaluate('dialogBefore===TEST.ctl.shadowRoot.querySelector(".req042-settings")')
        assert abs(page.evaluate('dialogBefore.querySelector(".req042-scroll").scrollTop-scrollBefore'))<10
        assert target.inner_text()=='Nie' and page.evaluate(f'prefs.{other}.comfort') is True
        assert not card.locator('.tile-foot [data-action="comfort"]').is_visible() and card.locator('[data-readonly="comfort"]').is_visible()
        assert 'Temperatura komfortu' in card.locator('[data-readonly="comfort"]').inner_text()
        assert dlg.locator('[data-action="close"]').bounding_box()['y']+dlg.locator('[data-action="close"]').bounding_box()['height']<=650
        target.click();page.wait_for_function('!TEST.ctl._prefsBusy');assert card.locator('.tile-foot [data-action="comfort"]').is_visible()
        assert 'Temperatura komfortu' in card.locator('.tile-foot [data-action="comfort"]').inner_text()
        bp=card.locator(f'[data-action="pref-toggle"][data-key="bypass"][data-profile="{active}"]');bp.click();page.wait_for_function('!TEST.ctl._prefsBusy')
        assert not card.locator('.tile-foot [data-action="bypass"]').is_visible() and card.locator('[data-readonly="bypass"]').is_visible()
        assert 'Otwarty (Auto)' in card.locator('[data-readonly="bypass"]').inner_text()
        bp.click();page.wait_for_function('!TEST.ctl._prefsBusy');assert card.locator('.tile-foot [data-action="bypass"]').is_visible()
        dlg.locator('[data-action="dismiss-dialog"]').click();assert dlg.count()==0
        # outside and Esc cancel unsent changes; actual comfort control still opens existing selector.
        n=page.evaluate('TEST.calls.length');card.locator('.tile-foot [data-action="comfort"]').click()
        page.keyboard.press('Escape');assert card.locator('.dialog').count()==0 and page.evaluate('TEST.calls.length')==n
        card.locator('.tile-foot [data-action="bypass"]').click();page.mouse.click(2,2);assert card.locator('.dialog').count()==0 and page.evaluate('TEST.calls.length')==n
        # Grouped modes and compact history options, fixed footer.
        card.locator('[data-action="settings"]').click();card.locator('[data-action="mode-settings-toggle"]').click()
        assert card.locator('.req042-mode-card').count()==4
        card.locator('[data-action="mode-edit"][data-mode="fireplace"]').click()
        assert card.locator('[data-control="duration"]').count()==1
        assert card.locator('[data-control="factorforthefireplace"]').count()==1
        assert card.locator('[data-control="factorforthehypertension"]').count()==1
        card.locator('[data-action="mode-editor-close"]').click()
        card.locator('[data-action="settings-alarms-toggle"]').click()
        assert card.locator('[data-history-tab="ha"]').is_visible() and not card.locator('[data-history-tab="device"]').is_visible()
        assert not card.locator('[data-ha-gap-controls]').is_visible();card.locator('[data-action="ha-options-toggle"]').click();assert card.locator('[data-ha-gap-controls]').is_visible()
        assert not errors,errors
        assert not page.evaluate('document.documentElement.scrollWidth>innerWidth+1')
        print('RC2 OFF/overlays, dialogs, profiles, scroll, comfort/bypass, compact settings',width,'PASS');page.close()
    browser.close()
