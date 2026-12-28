# Copyright (c) 2026 siwekpio
# SPDX-License-Identifier: GPL-3.0-only
"""RC4 frontend regression in Chromium with mocked Home Assistant only."""
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
html = (root / 'browser_harness.html').read_text(encoding='utf-8').replace(
    '<script src="../www/rekuperator-js.js"></script>',
    '<script>' + (root.parent / 'www/rekuperator-js.js').read_text(encoding='utf-8') + '</script>'
)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, executable_path='/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None,
                               args=['--no-sandbox'])
    for width in (320, 390, 1680):
        page = browser.new_page(viewport={'width': width, 'height': 900})
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_content(html, wait_until='load')
        card = page.locator('req-rekuperator-card')
        page.evaluate('''()=>{
          const h=TEST.hass,entry='demo-integration-entry';
          const attr=(key)=>({reqnet_entry_id:entry,reqnet_key:key});
          const vis={auto:true,manual:true,airing:true,holiday:true,cleaning:true,fireplace:true,power:true,bypass:true,comfort:true};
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

        # Holiday uses an exact timestamp; it never displays the controller's zero-day counter.
        page.evaluate("""()=>{
          const d=TEST.hass.states['sensor.my_req_diagnostyka'];
          d.attributes.reqnet_holiday_timer={known:true,ends_at:new Date(Date.now()+23*3600000).toISOString(),
            auto_stop_attempted:false,auto_stop_result:null};
          TEST.hass.states['sensor.my_req_aktualny_tryb'].state='Urlop';TEST.ctl.hass=TEST.hass;
        }""")
        page.wait_for_timeout(30)
        pc_countdown = card.locator('[data-air-countdown]')
        mobile_countdown = card.locator('[data-air-countdown-mobile]')
        if width <= 600:
            assert mobile_countdown.is_visible()
            assert '23:' in mobile_countdown.get_attribute('aria-label')
        else:
            assert pc_countdown.is_visible()
            assert '23:' in pc_countdown.inner_text()
        assert not card.locator('[data-mode-summary] [data-action="stop-mode"]').count()
        assert not card.locator('[data-mode-summary]').is_visible()

        # Below 24 hours it switches to HH:MM:SS; when start is unknown it is explicit.
        page.evaluate("""()=>{
          const d=TEST.hass.states['sensor.my_req_diagnostyka'];
          d.attributes.reqnet_holiday_timer.ends_at=new Date(Date.now()+30*60000).toISOString();TEST.ctl.hass=TEST.hass;
        }""")
        page.wait_for_timeout(30)
        if width <= 600:
            assert '00:30:' in mobile_countdown.get_attribute('aria-label')
        else:
            assert '00:30:' in pc_countdown.inner_text()
        page.evaluate("""()=>{TEST.hass.states['sensor.my_req_diagnostyka'].attributes.reqnet_holiday_timer={known:false,status:'start_unknown'};TEST.ctl.hass=TEST.hass;}""")
        page.wait_for_timeout(30)
        assert 'czas rozpoczęcia nieznany' in (mobile_countdown.get_attribute('aria-label') if width<=600 else pc_countdown.inner_text())

        # Local default for holiday is seven days; fireplace editor contains all three fields.
        page.evaluate("setMode('Tryb ręczny')")
        card.locator('[data-action="settings"]').click()
        card.locator('[data-action="mode-settings-toggle"]').click()
        card.locator('[data-action="mode-edit"][data-mode="holiday"]').click()
        assert card.locator('[data-control="duration"] input').input_value() == '7'
        card.locator('[data-action="close"]').last.click()
        card.locator('[data-action="mode-edit"][data-mode="fireplace"]').click()
        assert card.locator('[data-control="duration"]').count() == 1
        assert card.locator('[data-control="factorforthefireplace"]').count() == 1
        assert card.locator('[data-control="factorforthehypertension"]').count() == 1
        assert card.locator('[data-fireplace-preview]').is_visible()
        card.locator('[data-action="mode-reset"]').click()
        assert card.locator('[data-action="mode-reset-confirm"]').is_visible()
        card.locator('[data-action="mode-reset-confirm"]').click()
        page.wait_for_function("TEST.calls.some(x=>x.service==='restore_mode_defaults')")

        # Restore keeps the editor open; close the editor and settings dialog before launch test.
        page.wait_for_function("!TEST.ctl._busy")
        assert card.locator('[data-action="mode-save-all"]').is_visible()
        card.locator('[data-action="close"]').last.click()
        card.locator('.settings-dialog [data-action="close"]').click()
        page.evaluate("setMode('Tryb ręczny')")
        card.locator('.modes [data-action="cleaning"]').click()
        assert card.locator('[data-action="mode-preset-time"][data-value="5"]').is_visible()
        assert card.locator('[data-action="mode-preset-time"][data-value="60"]').is_visible()
        card.locator('[data-action="mode-preset-time"][data-value="30"]').click()
        assert card.locator('[data-control="duration"] input').input_value() == '30'
        card.locator('[data-action="close"]').click()

        # OFF locks all mode, bypass and comfort controls; power remains available.
        page.evaluate("setMode('Urlop');setPower(false)")
        for selector in ['.modes [data-action="auto"]','.modes [data-action="manual"]',
                         '.modes [data-action="airing"]','.modes [data-action="holiday"]',
                         '.modes [data-action="cleaning"]','.modes [data-action="fireplace"]',
                         '.tile-foot [data-action="bypass"]','.tile-foot [data-action="comfort"]']:
            assert card.locator(selector).is_disabled(), (width, selector)
        assert not card.locator('.power').is_disabled()
        assert mobile_countdown.is_visible() if width<=600 else pc_countdown.is_visible()
        assert 'czas rozpoczęcia nieznany' in (mobile_countdown.get_attribute('aria-label') if width<=600 else pc_countdown.inner_text())

        # Measured labels: compact only when text does not fit inside button, never overflowing.
        for btn_action in ('auto', 'airing', 'cleaning'):
            b = card.locator(f'.modes [data-action="{btn_action}"]')
            if b.count() and b.is_visible():
                ov = b.evaluate('(e)=>e.scrollWidth<=e.clientWidth+1')
                assert ov, (width, btn_action)
        if width <= 600:
            gap = card.locator('.tile').first.evaluate('(e)=>getComputedStyle(e).rowGap')
            assert float(gap.replace('px','')) <= 4.1, gap
        assert not errors, errors
        assert not page.evaluate('document.documentElement.scrollWidth>innerWidth+1')
        print('0.4.0 RC4 browser', width, 'PASS')
        page.close()
    browser.close()
