# SPDX-License-Identifier: GPL-3.0-only
"""Simulated HA: simultaneous codes, independent read-only history, unavailable and XSS."""
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
html=(root/'browser_harness.html').read_text().replace('<script src="../www/rekuperator-js.js"></script>', '<script>'+(root.parent/'www/rekuperator-js.js').read_text()+'</script>')
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None,args=['--no-sandbox'])
    for width in (390,1680):
        page=browser.new_page(viewport={'width':width,'height':900});errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(html,wait_until='load');card=page.locator('req-rekuperator-card')
        page.evaluate('''() => {
          const h=TEST.hass;
          h.states['sensor.my_req_diagnostyka']={state:'Połączono',attributes:{
            reqnet_entry_id:'demo-integration-entry',reqnet_key:'diagnostyka',
            reqnet_alarm_codes:{error_code:{code:1,label:'Czujnik temperatury nawiewu'},message_code:{code:26,label:'Zbliża się wymiana filtrów'}},reqnet_message_history_status:'not_requested'}};
          TEST.ctl.hass=h;
        }''')
        status=card.locator('[data-status]');assert 'Błąd 1' in status.inner_text() and 'Komunikat 26' in status.inner_text()
        assert 'error' in card.locator('.status').get_attribute('class')
        card.locator('[data-action="settings"]').click()
        assert not card.locator('#settings-alarms').is_visible()
        card.locator('[data-action="settings-alarms-toggle"]').click()
        panel=card.locator('#settings-alarms');assert panel.is_visible();panel.locator('[data-action="alarm-history-tab"][data-tab="device"]').click()
        assert page.evaluate('TEST.calls.at(-1)')=={'domain':'req_rekuperator','service':'refresh_message_history','data':{'entry_id':'demo-integration-entry'}}
        page.evaluate('''()=>{const a=TEST.hass.states['sensor.my_req_diagnostyka'].attributes;a.reqnet_message_history_status='pending';TEST.ctl.hass=TEST.hass}''')
        assert panel.locator('[data-action="refresh-message-history"]').is_disabled()
        page.evaluate('''()=>{const a=TEST.hass.states['sensor.my_req_diagnostyka'].attributes;a.reqnet_message_history_status='received';a.reqnet_message_history_utc='2026-11-30T09:00:00Z';a.reqnet_message_history={kind:'complete',rows:[{code:999,label:'<img src=x onerror=alert(1)>',device_time:'2026-11-30T08:30'}]};TEST.ctl.hass=TEST.hass}''')
        assert '999' in panel.inner_text() and '2026-11-30 08:30' in panel.inner_text()
        assert panel.locator('img').count()==0
        page.evaluate('''()=>{const a=TEST.hass.states['sensor.my_req_diagnostyka'].attributes;a.reqnet_message_history={kind:'unspecified',rows:[]};a.reqnet_alarm_codes.error_code={code:0,label:'Brak aktywnego kodu'};TEST.ctl.hass=TEST.hass}''')
        assert 'Nie potwierdzono pustego' in panel.inner_text() and 'Komunikat 26' in status.inner_text()
        page.evaluate('''()=>{const a=TEST.hass.states['sensor.my_req_diagnostyka'].attributes;a.reqnet_message_history={kind:'complete',rows:[]};TEST.ctl.hass=TEST.hass}''')
        assert 'Rows = 0' in panel.inner_text()
        panel.locator('[data-action="refresh-message-history"]').click()
        assert page.evaluate('TEST.calls.filter(c=>c.service==="refresh_message_history").length')==2
        page.evaluate('''()=>{const d=TEST.hass.states['sensor.my_req_diagnostyka'];d.attributes.reqnet_message_history_status='timeout';d.state='Brak odpowiedzi';TEST.ctl.hass=TEST.hass}''')
        assert 'Brak danych' in panel.inner_text() and 'Ostatni zachowany' in panel.inner_text()
        assert 'Brak aktualnej odpowiedzi MQTT' in status.inner_text()
        assert panel.locator('[data-action="refresh-message-history"]').is_disabled()
        assert not errors,errors
        print('0.3.0 alarms + history',width,'PASS')
        page.close()
    browser.close()
