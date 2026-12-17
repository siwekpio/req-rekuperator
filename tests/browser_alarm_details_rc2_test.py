# SPDX-License-Identifier: GPL-3.0-only
"""Read-only details for current and historic codes; simulated HA only."""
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
        page.evaluate('''()=>{const h=TEST.hass;h.states['sensor.my_req_diagnostyka']={state:'Połączono',attributes:{reqnet_entry_id:'demo-integration-entry',reqnet_key:'diagnostyka',reqnet_alarm_codes:{error_code:{code:13,label:'Czujnik CO₂'},message_code:{code:26,label:'Zbliża się wymiana filtrów'}},reqnet_filter_config:{cycle_days:90,warning_days:10},reqnet_message_history_status:'received',reqnet_message_history:{kind:'complete',rows:[{code:26,label:'Zbliża się wymiana filtrów',device_time:'2026-11-30T08:30'},{code:999,label:'<img src=x onerror=alert(1)>',device_time:'2026-11-29T08:30'}]}}};TEST.ctl.hass=h}''')
        status=card.locator('[data-status]');assert status.locator('button').count()==2
        status.locator('[data-alarm-key="error_code"]').click()
        modal=card.locator('.alarm-detail');assert modal.is_visible()
        assert '560 ppm' in modal.inner_text() and 'Możliwe przyczyny' in modal.inner_text()
        assert '2000' not in modal.inner_text()
        assert not modal.locator('details p').is_visible();modal.locator('summary').click();assert modal.locator('details p').is_visible()
        assert page.evaluate('TEST.calls.length')==0
        modal.locator('[data-action="alarm-detail-close"]').click();assert modal.count()==0
        status.locator('[data-alarm-key="message_code"]').click();assert '90 dni' in modal.inner_text() and '88 dni' in modal.inner_text()
        modal.locator('[data-action="alarm-detail-close"]').click()
        card.locator('[data-action="settings"]').click();card.locator('[data-action="settings-alarms-toggle"]').click()
        panel=card.locator('#settings-alarms');assert panel.is_visible();panel.locator('[data-action="alarm-history-tab"][data-tab="device"]').click()
        calls=page.evaluate('TEST.calls.length')
        panel.locator('[data-action="alarm-history-detail"]').first.click()
        assert '2026-11-30 08:30' in modal.inner_text() and 'Kategoria historyczna nieustalona' in modal.inner_text()
        assert 'Odczyty w chwili' not in modal.inner_text() and '88 dni' not in modal.inner_text()
        modal.locator('[data-action="alarm-detail-close"]').click();assert panel.is_visible()
        panel.locator('[data-action="alarm-history-detail"]').nth(1).click()
        assert 'Nieznany kod' in modal.inner_text() and modal.locator('img').count()==0
        modal.locator('[data-action="alarm-detail-close"]').click();assert panel.is_visible()
        assert page.evaluate('TEST.calls.length')==calls
        page.evaluate('''()=>{const d=TEST.hass.states['sensor.my_req_diagnostyka'];d.state='Brak odpowiedzi';TEST.ctl.hass=TEST.hass}''')
        assert panel.locator('[data-action="alarm-detail"]').count()==0
        assert not errors,errors
        print('RC2 details',width,'PASS')
        page.close()
    browser.close()
