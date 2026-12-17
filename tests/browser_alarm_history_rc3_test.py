# SPDX-License-Identifier: GPL-3.0-only
"""Recorder alarm episodes, read-only and mocked HA; no physical MQTT."""
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
html=(root/'browser_harness.html').read_text().replace('<script src="../www/rekuperator-js.js"></script>', '<script>'+(root.parent/'www/rekuperator-js.js').read_text()+'</script>')
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None,args=['--no-sandbox'])
    for width in (320,390,1680):
        page=browser.new_page(viewport={'width':width,'height':850});errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(html,wait_until='load');card=page.locator('req-rekuperator-card')
        # Pure logic also checks boundary samples, unknowns, no invented zero and changed code.
        page.evaluate('''()=>{
            const assert=(x,m)=>{if(!x)throw Error(m)};
            const base=Date.now()-1000000, end=base+900000;
            const rows=arr=>arr.map(([s,c])=>({state:c,last_changed:new Date(base+s*1000).toISOString()}));
            const calc=(arr,current='0')=>reqAlarmEpisodes(rows(arr),base,end,'error_code',current).episodes;
            let x=calc([[-10,'1'],[10,'0'],[20,'1'],[30,'unavailable'],[40,'1'],[50,'2'],[60,'0']]);
            assert(x.length===4,'episode count');assert(!x[0].startKnown&&x[0].status==='cleared','boundary');
            assert(x[1].startKnown&&x[1].status==='gap'&&x[1].end===null,'gap');
            assert(!x[2].startKnown&&x[2].status==='changed','after gap');assert(x[3].startKnown&&x[3].status==='cleared','known switch');
            assert(calc([[10,'1']], '1')[0].status==='open','open');
            assert(calc([[10,'1']], '0')[0].status==='uncertain','mismatch');
            assert(calc([[10,'unknown'],[20,'0']]).length===0,'unknown not positive');
            assert(calc([[0,'0'],[10,'99'],[20,'99'],[30,'0']])[0].end===base+30000,'duplicates');
            assert(calc([[0,'0'],[10,'1'],[20,''],[30,'0']])[0].status==='gap','empty not zero');
            assert(calc([[0,'0'],[10,'1'],[20,'-1'],[30,'0']])[0].status==='gap','negative not zero');
            assert(calc([[0,'0'],[10,'1'],[1000,'0']],'1')[0].status==='open','future ignored');
        }''')
        page.evaluate('''()=>{
          const h=TEST.hass,entry='demo-integration-entry';
          for(const [id,key] of [['sensor.renamed_error','error_code'],['sensor.renamed_message','message_code']])h.states[id]={state:'0',attributes:{reqnet_entry_id:entry,reqnet_key:key}};
          h.states['sensor.other_error']={state:'1',attributes:{reqnet_entry_id:'other-entry',reqnet_key:'error_code'}};
          h.states['sensor.my_req_diagnostyka']={state:'Brak odpowiedzi',attributes:{reqnet_entry_id:entry,reqnet_key:'diagnostyka',reqnet_message_history_status:'timeout',reqnet_message_history:{kind:'complete',rows:[{code:26,label:'Zbliża się wymiana filtrów',device_time:'2026-11-30T08:30'}]}}};
          window.historyCalls=[];window.historyMode='normal';
          h.callApi=async(method,path)=>{
            historyCalls.push({method,path});const id=new URLSearchParams(path.split('?')[1]).get('filter_entity_id');
            if(!['sensor.renamed_error','sensor.renamed_message'].includes(id))throw Error('wrong id');
            if(historyMode==='partial'&&id.endsWith('message'))throw Error('permission');
            if(historyMode==='empty')return [];
            const now=Date.now();const rec=(sec,state)=>({last_changed:new Date(now-sec*1000).toISOString(),state});
            if(historyMode==='many')return [[rec(4000,'0'),...Array.from({length:60},(_,i)=>rec(3900-i*20,i%2?'0':'1'))]];
            if(historyMode==='bad')return [[{entity_id:'sensor.other_error',...rec(400,'1')}]];
            return id.endsWith('error')?[[rec(4000,'0'),rec(3000,'1'),rec(2940,'0'),rec(2000,'99'),rec(1900,'unavailable'),rec(1800,'99'),rec(1700,'0')]]:[[rec(4000,'0'),rec(3500,'26'),rec(3400,'0')]];
          };TEST.ctl.hass=h;
        }''')
        card.locator('[data-action="settings"]').click();card.locator('[data-action="settings-alarms-toggle"]').click()
        panel=card.locator('#settings-alarms');out=panel.locator('[data-ha-alarm-history]');out.locator('.ha-alarm-event').first.wait_for()
        assert panel.locator('[data-action="refresh-message-history"]').is_disabled()
        assert panel.locator('[data-action="ha-alarm-refresh"]').is_enabled()
        assert out.locator('.ha-alarm-event').count()==4
        panel.locator('[data-action="ha-options-toggle"]').click()
        panel.locator('[data-action="ha-alarm-view"][data-view="detail"]').click()
        assert '0 godz. 1 min 0 s' in out.inner_text() and 'Przerwa danych' in out.inner_text() and 'Nieustalony' in out.inner_text()
        assert page.evaluate('historyCalls.length')==2 and page.evaluate('TEST.calls.length')==0
        out.locator('[data-action="ha-alarm-detail"]').first.click();modal=card.locator('.alarm-detail')
        assert 'Historia Home Assistant' in modal.inner_text() and 'Nieznany kod' in modal.inner_text()
        assert 'Odczyty w chwili' not in modal.inner_text();modal.locator('[data-action="alarm-detail-close"]').click()
        assert page.evaluate('historyCalls.length')==2
        panel.locator('[data-action="alarm-history-tab"][data-tab="device"]').click();panel.locator('[data-action="alarm-history-detail"]').click();assert 'Kategoria historyczna nieustalona' in modal.inner_text();modal.locator('[data-action="alarm-detail-close"]').click()
        panel.locator('[data-action="alarm-history-tab"][data-tab="ha"]').click();page.evaluate('historyMode="partial"');panel.locator('[data-action="ha-alarm-range"][data-days="1"]').click();out.get_by_text('Komunikaty: historia niedostępna',exact=False).wait_for();assert out.locator('.ha-alarm-event').count()==3
        page.evaluate('historyMode="empty"');panel.locator('[data-action="ha-alarm-refresh"]').click();out.get_by_text('Błędy: brak zapisanych stanów',exact=False).wait_for();assert out.locator('.ha-alarm-event').count()==0
        page.evaluate('historyMode="many"');panel.locator('[data-action="ha-alarm-range"][data-days="30"]').click();out.get_by_text('Strona 1/3',exact=False).wait_for();assert out.locator('.ha-alarm-event').count()==25
        out.locator('[data-action="ha-alarm-page"][data-delta="1"]').click();assert 'Strona 2/3' in out.inner_text()
        page.evaluate('historyMode="bad"');panel.locator('[data-action="ha-alarm-refresh"]').click();out.get_by_text('Błędy: historia niedostępna',exact=False).wait_for();assert out.locator('.ha-alarm-event').count()==0
        assert page.evaluate('historyCalls.every(c=>c.method==="GET"&&!c.path.includes("other_error"))')
        assert not errors,errors
        print('RC3 Recorder episodes',width,'PASS');page.close()
    browser.close()
