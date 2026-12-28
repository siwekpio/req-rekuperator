# Copyright (c) 2026 siwekpio
# SPDX-License-Identifier: GPL-3.0-only
"""0.4.1 frontend regression in Chromium with mocked Home Assistant only."""
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
html = (root / 'browser_harness.html').read_text(encoding='utf-8').replace(
    '<script src="../www/rekuperator-js.js"></script>',
    '<script>' + (root.parent / 'www/rekuperator-js.js').read_text(encoding='utf-8') + '</script>'
)

with sync_playwright() as p:
    browser = p.chromium.launch(
        headless=True,
        executable_path='/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None,
        args=['--no-sandbox'],
    )
    for width in (320, 390, 1680):
        page = browser.new_page(viewport={'width': width, 'height': 900})
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_content(html, wait_until='load')
        card = page.locator('req-rekuperator-card')
        page.evaluate('''()=>{
          const h=TEST.hass,entry='demo-integration-entry';
          const attr=(key)=>({reqnet_entry_id:entry,reqnet_key:key});
          const vis={auto:true,manual:true,airing:true,holiday:true,cleaning:false,fireplace:false,power:true,bypass:true,comfort:true};
          const prefs={version:1,revision:0,pc:{...vis},android:{...vis},durations:{}};
          const diag=h.states['sensor.my_req_diagnostyka']={state:'Połączono',attributes:{}};
          diag.attributes={...attr('diagnostyka'),reqnet_known_mode_profile:true,reqnet_card_preferences:prefs,
            reqnet_mode_configuration:{factorfortheventilation:100,factorforthecleaning:80,factorforthefireplace:100,factorfortheholiday:25,factorforthehypertension:30},
            reqnet_alarm_codes:{error_code:{code:0,label:''},message_code:{code:0,label:''}},
            reqnet_peripherals:{heater_config_raw:0,cooler_config_raw:0,parallel_mode:0},
            reqnet_device_metadata:{max_airflow:370,source:'MQTT'}};
          h.states['sensor.my_req_aktualny_tryb'].state='Tryb ręczny';
          h.states['binary_sensor.my_req_ochrona_przed_zamarzaniem']={state:'off',attributes:attr('ochrona_przed_zamarzaniem')};
          window.setMode=m=>{h.states['sensor.my_req_aktualny_tryb'].state=m;TEST.ctl.hass=h;};
          window.setPower=v=>{h.states['switch.my_req_zasilanie'].state=v?'on':'off';TEST.ctl.hass=h;};
          window.setVis=(profile,key,val)=>{prefs[profile][key]=val;prefs.revision++;TEST.ctl.hass=h;};
          h.callService=async(domain,service,data)=>{
            TEST.calls.push({domain,service,data});
            if(service==='set_card_preference'){
              if(data.revision!==prefs.revision)throw Error('revision conflict');
              prefs[data.profile][data.key]=data.value;prefs.revision++;
              TEST.ctl.hass=h;
            }else if(service==='set_mode_factor'){
              const f=diag.attributes.reqnet_mode_configuration;
              if(f[data.key]!==data.expected)throw Error('stale expected');
              f[data.key]=data.value;TEST.ctl.hass=h;
            }else if(service==='restore_mode_defaults'){
              const d={airing:{duration:15,factors:{factorfortheventilation:100}},
                cleaning:{duration:15,factors:{factorforthecleaning:80}},
                fireplace:{duration:15,factors:{factorforthefireplace:100,factorforthehypertension:30}},
                holiday:{duration:7,factors:{factorfortheholiday:25}}}[data.mode];
              prefs.durations[data.mode]=d.duration;prefs.revision++;
              Object.assign(diag.attributes.reqnet_mode_configuration,d.factors);TEST.ctl.hass=h;
            }
          };
          TEST.ctl.hass=h;
        }''')
        page.wait_for_timeout(80)

        # 1. Exactly 4 visible buttons stretch across the full .modes bar with equal widths.
        bar = card.locator('.modes').bounding_box()
        vis_btns = [card.locator(f'.modes [data-action="{k}"]').bounding_box() for k in ('auto', 'manual', 'airing', 'holiday')]
        widths = [b['width'] for b in vis_btns]
        assert max(widths) - min(widths) <= 2.0, (width, widths)
        assert abs(vis_btns[0]['x'] - bar['x']) <= 2.0, (width, vis_btns[0], bar)
        assert abs((vis_btns[-1]['x'] + vis_btns[-1]['width']) - (bar['x'] + bar['width'])) <= 2.0, (width, vis_btns[-1], bar)

        # 2. Measured labels never overflow their button outlines.
        for k in ('auto', 'manual', 'airing', 'holiday'):
            btn = card.locator(f'.modes [data-action="{k}"]')
            assert btn.evaluate('(e)=>e.scrollWidth<=e.clientWidth+1'), (width, k)
            if width >= 1200:
                assert btn.locator('.label-full').evaluate('(e)=>getComputedStyle(e).display') != 'none', (width, k)

        # 3. Hiding Manual or Auto NEVER creates a fallback row with Auto/Manual buttons.
        profile = 'pc' if width > 600 else 'android'
        page.evaluate(f"setVis('{profile}','manual',false);setMode('Tryb ręczny')")
        page.wait_for_timeout(40)
        assert not card.locator('[data-mode-summary]').is_visible(), (width, 'manual hidden fallback')
        page.evaluate(f"setVis('{profile}','auto',false);setMode('Tryb inteligentny')")
        page.wait_for_timeout(40)
        assert not card.locator('[data-mode-summary]').is_visible(), (width, 'auto hidden fallback')
        for temp_mode in ('Przewietrzanie', 'Oczyszczanie', 'Kominek'):
            page.evaluate(f"setMode('{temp_mode}')")
            page.wait_for_timeout(30)
            assert not card.locator('[data-mode-summary]').is_visible(), (width, temp_mode)
        page.evaluate(f"setVis('{profile}','auto',true);setVis('{profile}','manual',true);setMode('Tryb ręczny')")

        # 4. Mode cards align their Konfiguruj buttons on PC.
        card.locator('[data-action="settings"]').click()
        card.locator('[data-action="mode-settings-toggle"]').click()
        if width >= 900:
            holiday_btn = card.locator('.req042-mode-card [data-mode="holiday"]').bounding_box()
            fireplace_btn = card.locator('.req042-mode-card [data-mode="fireplace"]').bounding_box()
            assert abs(holiday_btn['y'] - fireplace_btn['y']) <= 2.0, (holiday_btn, fireplace_btn)

        # 5. Simplified unified mode editor: no presets, single Save, Wydajność label, hint when disabled.
        card.locator('[data-action="mode-edit"][data-mode="airing"]').click()
        dlg = card.locator('.dialog')
        assert dlg.locator('[data-action="mode-preset-time"]').count() == 0
        assert dlg.locator('[data-action="mode-save-duration"]').count() == 0
        assert dlg.locator('[data-action="mode-save-factor"]').count() == 0
        assert 'Wydajność' in dlg.inner_text()
        assert 'Odczyt centrali:' not in dlg.inner_text()
        assert dlg.locator('[data-action="mode-save-all"]').is_visible()
        assert not dlg.locator('[data-mode-write-hint]').is_visible()

        # Disabling write conditions disables Save + Reset and shows hint live.
        page.evaluate("setPower(false)")
        page.wait_for_timeout(40)
        assert dlg.locator('[data-action="mode-save-all"]').is_disabled()
        assert dlg.locator('[data-action="mode-reset"]').is_disabled()
        assert dlg.locator('[data-mode-write-hint]').is_visible()
        page.evaluate("setPower(true)")
        page.wait_for_timeout(40)
        assert not dlg.locator('[data-action="mode-save-all"]').is_disabled()
        assert not dlg.locator('[data-mode-write-hint]').is_visible()

        # Sequential save writes duration then factor; fireplace saves both factors.
        card.locator('[data-action="adjust"][data-key="duration"][data-delta="1"]').click()
        card.locator('[data-action="adjust"][data-key="factorfortheventilation"][data-delta="-1"]').click()
        card.locator('[data-action="mode-save-all"]').click()
        page.wait_for_function("!TEST.ctl._busy && TEST.ctl._modeEditorNotice.includes('Zapisano czas')")
        assert page.evaluate("TEST.calls.slice(-2).map(x=>x.service)") == ['set_card_preference', 'set_mode_factor']

        # Canceling reset returns to the editor; confirming reset keeps editor open.
        card.locator('[data-action="mode-reset"]').click()
        card.locator('[data-action="close"]').last.click()
        assert card.locator('[data-action="mode-save-all"]').is_visible()
        card.locator('[data-action="mode-reset"]').click()
        card.locator('[data-action="mode-reset-confirm"]').click()
        page.wait_for_function("!TEST.ctl._busy && TEST.ctl._modeEditorNotice.includes('przywrócone')")
        assert card.locator('[data-action="mode-save-all"]').is_visible()

        # Version string is 0.4.1.
        card.locator('[data-action="close"]').last.click()
        card.locator('[data-settings-tab="karta"]').click()
        assert '0.4.1' in card.locator('[data-visibility-settings]').inner_text()

        assert not errors, errors
        assert not page.evaluate('document.documentElement.scrollWidth>innerWidth+1')
        print('0.4.1 browser regression', width, 'PASS')
        page.close()
    browser.close()
