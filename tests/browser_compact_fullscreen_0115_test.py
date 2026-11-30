# Copyright (c) 2026 siwekpio
# SPDX-License-Identifier: GPL-3.0-only
"""RC4 chart controls + full viewport dialog, simulated HA, Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
html=(root/'browser_harness.html').read_text().replace('<script src="../www/rekuperator-js.js"></script>', '<script>'+(root.parent/'www/rekuperator-js.js').read_text()+'</script>')
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None,args=['--no-sandbox'])
    for width,height in ((320,700),(390,850),(1680,950),(850,390)):
        page=browser.new_page(viewport={'width':width,'height':height},timezone_id='Europe/Warsaw'); errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(html,wait_until='load')
        page.evaluate('''() => {const c=TEST.chart,h=TEST.hass;document.querySelector('#control').hidden=true;window.requests=0;
          h.callApi=async()=>{requests++;return [[{state:'20',last_changed:new Date(Date.now()-3600000).toISOString()}]];};
          h.callWS=async msg=>{requests++;const H=3600000,a=Math.ceil(Date.parse(msg.start_time)/H)*H,b=Date.parse(msg.end_time);return Object.fromEntries(msg.statistic_ids.map((id,n)=>[id,Array.from({length:Math.max(0,Math.floor((b-a)/H))},(_,i)=>({start:a+i*H,end:a+(i+1)*H,mean:10+n*3+Math.sin(i/7),min:8+n*3,max:12+n*3}))]));};
          c.setConfig({entry_id:'demo-integration-entry',default_range:'30 dni'});}''')
        page.wait_for_function('!TEST.chart._loading && TEST.chart._currentData?.hybrid')
        chart=page.locator('req-rekuperator-charts'); select=chart.locator('.range-select'); info=chart.locator('[data-action="history-info"]'); panel=chart.locator('.history-source'); full=chart.locator('[data-action="fullscreen"]')
        compact=width<=700 or (width<=950 and height<=500)
        assert select.is_visible()==compact
        assert chart.locator('[data-range="30 dni"]').is_visible()== (not compact)
        assert select.input_value()=='30 dni'
        assert not panel.is_visible()
        info.click();assert panel.is_visible();assert 'godzinowe' in panel.inner_text();info.click();assert not panel.is_visible()
        assert not page.evaluate('document.documentElement.scrollWidth>innerWidth+1')
        if compact:select.select_option('Od–do')
        else:chart.locator('[data-range="Od–do"]').click()
        assert chart.locator('.date-range').is_visible()
        chart.locator('[data-action="apply-dates"]').click();page.wait_for_function('!TEST.chart._loading && TEST.chart._customRange')
        if compact:select.select_option('30 dni')
        else:chart.locator('[data-range="30 dni"]').click()
        page.wait_for_function('!TEST.chart._loading && TEST.chart._currentData?.hybrid')
        chart.locator('[data-action="older"]').click();page.wait_for_function('!TEST.chart._loading');assert page.evaluate('TEST.chart._offset')==1
        chart.locator('[data-action="newer"]').click();page.wait_for_function('!TEST.chart._loading');assert page.evaluate('TEST.chart._offset')==0
        chart.locator('[data-action="zoom-in"]').click()
        page.evaluate('''() => {const c=TEST.chart;window.saved={payload:c._currentData,view:JSON.stringify(c._viewport),requests,canvas:c.shadowRoot.querySelector('canvas')};}''')
        page.wait_for_timeout(150); before=chart.locator('.canvas-wrap').bounding_box()['height']
        if width in (390,1680):page.screenshot(path=f'/tmp/rc4_normal_{width}.png')
        full.click();page.wait_for_function('TEST.chart._fullScreen && TEST.chart.shadowRoot.querySelector("dialog").open');page.wait_for_timeout(150)
        assert not chart.locator('.metrics').is_visible();assert full.get_attribute('aria-pressed')=='true'
        assert page.evaluate('TEST.chart._currentData===saved.payload && JSON.stringify(TEST.chart._viewport)===saved.view && requests===saved.requests && TEST.chart.shadowRoot.querySelector("canvas")===saved.canvas')
        assert page.evaluate('TEST.chart.shadowRoot.querySelector("dialog").getBoundingClientRect().width>=innerWidth-1')
        after=chart.locator('.canvas-wrap').bounding_box()['height']
        if width==390:assert after>before,(before,after)
        if width in (390,1680,850):page.screenshot(path=f'/tmp/rc4_full_{width}.png')
        assert chart.locator('.legend').is_visible();page.keyboard.press('Escape');page.wait_for_function('!TEST.chart._fullScreen');assert chart.locator('.metrics').is_visible()
        assert page.evaluate('TEST.chart._currentData===saved.payload && JSON.stringify(TEST.chart._viewport)===saved.view && requests===saved.requests')
        full.click();page.wait_for_function('TEST.chart._fullScreen');full.click();page.wait_for_function('!TEST.chart._fullScreen')
        full.click();page.evaluate('TEST.chart.shadowRoot.querySelector("dialog").close()');page.wait_for_function('!TEST.chart._fullScreen')
        full.click();page.evaluate('TEST.chart.setConfig({entry_id:"demo-integration-entry"})');page.wait_for_function('!TEST.chart._fullScreen && !TEST.chart._loading');assert select.input_value()=='1 dzień'
        full.click();page.evaluate('TEST.chart.remove()');assert page.evaluate('!TEST.chart._fullScreen && !TEST.chart.shadowRoot.querySelector("dialog").open')
        assert not errors,errors
        print(f'RC4 compact/fullscreen {width}x{height}: plot {before:.0f} -> {after:.0f}px PASS',flush=True)
        page.close()
    browser.close()
