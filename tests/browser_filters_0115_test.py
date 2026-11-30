# Copyright (c) 2026 siwekpio
# SPDX-License-Identifier: GPL-3.0-only
"""RC2 simulated HA: read-only open, edit protection, confirmed marker and reset."""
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
          const h=window.TEST.hass;
          h.states['sensor.my_req_diagnostyka']={state:'Połączono',attributes:{
            reqnet_entry_id:'demo-integration-entry',reqnet_key:'diagnostyka',
            reqnet_device_metadata:{model:'reQ V.400 HRV',code:6,source:'MQTT',exchanger:'HRV',mount:null,nominal_airflow:400,max_airflow:370,firmware:'9.25',wifi_api:113},
            reqnet_filter_config:{cycle_days:90,warning_days:10}}};
          h.states['sensor.my_req_dni_do_wymiany_filtrow'].state='79';
          window.TEST.ctl._config.filter_auto_config=false;
          window.TEST.ctl._config.filter_cycle_days=180;
          window.TEST.ctl.hass=h;
          h.callService=(domain,service,data)=>{
            window.TEST.calls.push({domain,service,data});
            if(service==='set_filter_config')return new Promise((resolve,reject)=>{window.SAVE={resolve,reject};});
            return Promise.resolve();
          };
          window.TEST.ctl.hass=h;
        }''')
        meter=card.locator('[data-meter="filters"]');assert meter.get_attribute('aria-valuemax')=='90'
        assert card.locator('.tile-filters [data-action="filters"]').count()==0
        card.locator('[data-action="settings"]').click()
        assert card.locator('[role="tab"]').all_text_contents()==['Rekuperator','Karta']
        assert card.locator('#settings-tab-rekuperator').get_attribute('aria-selected')=='true'
        assert not card.locator('#settings-info').is_visible() and not card.locator('#settings-filters').is_visible()
        card.locator('[data-action="settings-info-toggle"]').click()
        rows=card.locator('#settings-info .settings-item');assert rows.first.locator('strong').inner_text()=='reQ V.400 HRV'
        assert '370 m³/h' in rows.all_inner_texts()[7] and not rows.filter(has_text='Cykl filtrów').count()
        card.locator('[data-action="settings-info-toggle"]').click()
        card.locator('[data-action="settings-filters-toggle"]').click()
        panel=card.locator('#settings-filters'); cycle=panel.locator('#filter-cycle'); warning=panel.locator('#filter-warning')
        save=panel.locator('[data-action="filter-save"]');marker=panel.locator('[data-filter-threshold]')
        assert cycle.input_value()=='90' and warning.input_value()=='10' and save.is_disabled()
        assert 'Aktualne dane' in panel.locator('[data-filter-source]').inner_text()
        assert marker.is_visible() and marker.evaluate('(e)=>getComputedStyle(e).width')=='3px'
        assert 'Próg:' not in panel.inner_text() and '0 dni' not in panel.locator('.filter-summary').inner_text()
        assert panel.locator('[data-filter-percent]').inner_text()=='87%' # 79/90 -> floor
        page.evaluate("TEST.hass.states['sensor.my_req_dni_do_wymiany_filtrow'].state='78';TEST.ctl.hass=TEST.hass")
        assert panel.locator('[data-filter-percent]').inner_text()=='86%'
        page.evaluate("TEST.hass.states['sensor.my_req_diagnostyka'].attributes.reqnet_filter_config={cycle_days:95,warning_days:15};TEST.ctl.hass=TEST.hass")
        assert panel.locator('[data-filter-percent]').inner_text()=='82%'
        page.evaluate("TEST.hass.states['sensor.my_req_dni_do_wymiany_filtrow'].state='29';TEST.hass.states['sensor.my_req_diagnostyka'].attributes.reqnet_filter_config={cycle_days:100,warning_days:10};TEST.ctl.hass=TEST.hass")
        assert panel.locator('[data-filter-percent]').inner_text()=='29%' # avoid floating-point roundoff
        page.evaluate("TEST.hass.states['sensor.my_req_dni_do_wymiany_filtrow'].state='79';TEST.hass.states['sensor.my_req_diagnostyka'].attributes.reqnet_filter_config={cycle_days:90,warning_days:10};TEST.ctl.hass=TEST.hass")
        before=marker.evaluate('e=>e.style.left')
        assert page.evaluate('window.TEST.calls.map(c=>c.service)')==['refresh_filter_config']
        warning.fill('20'); assert not save.is_disabled()
        assert marker.evaluate('e=>e.style.left')==before  # only confirmed configuration sets marker
        page.evaluate('''() => {window.TEST.ctl.hass=window.TEST.hass;}''')
        assert warning.input_value()=='20'  # a normal update cannot overwrite an edit
        page.evaluate('''() => {window.TEST.hass.states['sensor.my_req_diagnostyka'].attributes.reqnet_filter_config={cycle_days:100,warning_days:15};window.TEST.ctl.hass=window.TEST.hass;}''')
        assert warning.input_value()=='20' and save.is_disabled()
        assert 'zmieniła się' in panel.locator('[data-filter-draft-status]').inner_text()
        panel.locator('[data-action="filter-cancel"]').click()
        assert cycle.input_value()=='100' and warning.input_value()=='15'
        cycle.fill('120'); warning.fill('25')
        before=marker.evaluate('e=>e.style.left')
        save.click();page.wait_for_function('window.SAVE !== undefined')
        assert save.is_disabled() and 'Oczekiwanie' in save.inner_text()
        assert marker.evaluate('e=>e.style.left')==before
        call=page.evaluate('window.TEST.calls.at(-1)')
        assert call=={'domain':'req_rekuperator','service':'set_filter_config','data':{'entry_id':'demo-integration-entry','cycle_days':120,'warning_days':25,'expected_cycle_days':100,'expected_warning_days':15}},call
        page.evaluate('''() => {const a=window.TEST.hass.states['sensor.my_req_diagnostyka'].attributes;a.reqnet_filter_config={cycle_days:120,warning_days:25};window.TEST.ctl.hass=window.TEST.hass;window.SAVE.resolve();}''')
        page.wait_for_function('!window.TEST.ctl._busy')
        assert cycle.input_value()=='120' and warning.input_value()=='25' and save.is_disabled()
        assert 'potwierdził' in panel.locator('[data-filter-notice]').inner_text()
        assert marker.evaluate('e=>e.style.left')!=before
        assert panel.locator('[data-filter-remaining]').inner_text()=='79 dni'
        assert meter.get_attribute('aria-valuemax')=='120'
        # Failed write: keep true readings, report error, never retry.
        warning.fill('26');page.evaluate('window.SAVE=undefined');save.click();page.wait_for_function('window.SAVE !== undefined')
        page.evaluate('window.SAVE.reject(new Error("Brak potwierdzenia"))');page.wait_for_function('!window.TEST.ctl._busy')
        assert 'Brak potwierdzenia' in panel.locator('[data-filter-notice]').inner_text()
        assert warning.input_value()=='26'
        assert page.evaluate('window.TEST.calls.filter(c=>c.service==="set_filter_config").length')==2
        panel.locator('[data-action="filter-cancel"]').click()
        # Reset moved out of main view and requires explicit second click.
        panel.locator('[data-action="filters"]').click()
        assert panel.locator('[data-filter-reset-confirm]').is_visible()
        assert page.evaluate('window.TEST.calls.filter(c=>c.service==="replace_filters").length')==0
        panel.locator('[data-action="filters-cancel"]').click()
        panel.locator('[data-action="filters"]').click();panel.locator('[data-action="filters-confirm"]').click()
        page.wait_for_function('!window.TEST.ctl._busy')
        assert page.evaluate('window.TEST.calls.filter(c=>c.service==="replace_filters").length')==1
        assert panel.locator('[data-filter-remaining]').inner_text()=='79 dni'  # no optimistic reset
        # Loss of fresh config: preserve last-known values, block writes/reset and remove marker.
        page.evaluate('''() => {const a=window.TEST.hass.states['sensor.my_req_diagnostyka'].attributes;a.reqnet_filter_config_last_known=a.reqnet_filter_config;a.reqnet_filter_config=null;window.TEST.ctl.hass=window.TEST.hass;}''')
        assert 'nieaktualne' in panel.locator('[data-filter-source]').inner_text()
        assert cycle.input_value()=='120' and cycle.is_disabled() and save.is_disabled() and panel.locator('[data-action="filters"]').is_disabled()
        assert not marker.is_visible() and meter.get_attribute('aria-valuemax') is None
        page.evaluate('''() => {const a=window.TEST.hass.states['sensor.my_req_diagnostyka'].attributes;a.reqnet_filter_config_last_known=null;window.TEST.ctl.hass=window.TEST.hass;}''')
        assert cycle.input_value()=='' and warning.input_value()=='' and 'Brak danych' in panel.locator('[data-filter-source]').inner_text()
        # Return to real configuration and check marker geometry on narrow and wide screens.
        page.evaluate('''() => {const a=window.TEST.hass.states['sensor.my_req_diagnostyka'].attributes;a.reqnet_filter_config={cycle_days:90,warning_days:10};window.TEST.ctl.hass=window.TEST.hass;}''')
        assert cycle.input_value()=='90' and warning.input_value()=='10'
        page.screenshot(path=str(Path('/tmp')/f'rc3_filters_{width}.png'),full_page=False)
        assert not page.evaluate('document.documentElement.scrollWidth > window.innerWidth + 1')
        assert not errors,errors
        print('0.1.15 RC3 filters/metadata',width,'PASS');page.close()
    browser.close()
