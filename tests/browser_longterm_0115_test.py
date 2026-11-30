# Copyright (c) 2026 siwekpio
# SPDX-License-Identifier: GPL-3.0-only
"""RC3: mocked HA Recorder WebSocket + REST, real Chromium; not a live HA test."""
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
html=(root/'browser_harness.html').read_text().replace('<script src="../www/rekuperator-js.js"></script>', '<script>'+(root.parent/'www/rekuperator-js.js').read_text()+'</script>')
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None,args=['--no-sandbox'])
    for width in (390,1680):
        page=browser.new_page(viewport={'width':width,'height':900},timezone_id='Europe/Warsaw');errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(html,wait_until='load')
        page.evaluate('''() => {
          const h=TEST.hass,c=TEST.chart; window.ws=[];window.rest=[];
          const H=3600000;window.cut=Math.floor(Date.now()/H)*H-7*24*H;
          h.callApi=async (method,q)=>{
            rest.push(q);const id=new URLSearchParams(q.split('?')[1]).get('filter_entity_id');
            if(id.includes('sprawnosc'))return [[]];
            const t=cut+H;
            const state=id.includes('bypass')?'Zamknięty (Auto)':id.includes('grzalka')?'off':id.includes('co2')?'550':'20';
            return [[{state,last_changed:new Date(t).toISOString()},
               {state:'unavailable',last_changed:new Date(t+H).toISOString()},
               {state,last_changed:new Date(t+2*H).toISOString()}]];
          };
          h.callWS=async msg=>{
            ws.push(msg);if(window.failStats)throw Error('test error');
            const start=Math.ceil(Date.parse(msg.start_time)/H)*H;
            const end=Date.parse(msg.end_time);
            const data={};
            for(const id of msg.statistic_ids){
              if(id.includes('sprawnosc'))continue;
              const value=id.includes('co2')?600:id.includes('wilgotnosc')?50:10;
              data[id]=[0,1,3,4].map(i=>({start:start+i*H,end:start+(i+1)*H,mean:i===4?null:value,min:value-2,max:value+2}));
              // an overlapping, completed recent statistic must not replace raw history
              data[id].push({start:cut+2*H,end:cut+3*H,mean:999,min:999,max:999});
              // partial/future and malformed rows must be rejected
              data[id].push({start:end+H,end:end+2*H,mean:999});
              data[id].push({start:start+5*H,end:start+6*H,mean:'20'});
            }
            return data;
          };
          c.setConfig({entry_id:'demo-integration-entry',default_range:'30 dni'});
        }''')
        page.wait_for_function('TEST.chart._currentData?.hybrid && !TEST.chart._loading',timeout=12000)
        result=page.evaluate('''() => {
          const c=TEST.chart,p=c._currentData,id='sensor.my_req_temperatura_czerpnia',pts=p.data.get(id);
          const stats=pts.filter(x=>x.source==='statistics'&&Number.isFinite(x.value));
          if(stats.length!==3 || stats.some(x=>x.value!==10))throw Error('bad means '+JSON.stringify(stats));
          if(!pts.some(x=>x.source==='statistics'&&x.value===null&&x.time===stats[1].time+3600000))throw Error('missing hour gap');
          if(!pts.some(x=>x.source!=='statistics'&&x.value===20))throw Error('no raw');
          if(!pts.some(x=>x.source!=='statistics'&&x.value===null))throw Error('no raw unavailable gap');
          if(pts.some(x=>x.time>Date.now()))throw Error('future point');
          if(p.data.get('sensor.my_req_sprawnosc').length)throw Error('invented efficiency');
          if(ws.length!==1 || ws[0].type!=='recorder/statistics_during_period'||ws[0].period!=='hour'||ws[0].statistic_ids.some(x=>!x.includes('my_req_')||x.includes('bypass')||x.includes('grzalka')))throw Error('WS contract');
          if(rest.some(q=>Date.parse(decodeURIComponent(q.split('/')[2].split('?')[0]))<cut-7*86400000))throw Error('unbounded history');
          const source=c.shadowRoot.querySelector('.history-source').textContent;
          if(!source.includes('godzinowe'))throw Error('no source label');
          // Old tooltip: no assumed heater/bypass OFF, explicit average label.
          c._viewport={start:stats[0].time-3600000,end:stats[0].time+3600000};c._draw();
          c._showTooltip(c._plot.left+c._plot.width/2,c._plot.top+c._plot.height/2);
          const tip=c.shadowRoot.querySelector('.tooltip').textContent;
          if(!tip.includes('średnia godzinowa')||!tip.includes('Brak danych')||tip.includes('Zamknięty')||tip.includes('Wyłączony'))throw Error('bad old tooltip '+tip);
          c._hideTooltip();c._viewport=null;c._draw();
          return {points:p.totalPoints,stats:stats.length,tip};
        }''')
        assert result['points']>3,result
        chart=page.locator('req-rekuperator-charts')
        if width <= 700:
            assert chart.locator('.range-select').is_visible()
            assert '365 dni' in chart.locator('.range-select option').all_text_contents()
        else:
            assert chart.locator('[data-range="365 dni"]').is_visible()
        assert not page.evaluate('document.documentElement.scrollWidth>window.innerWidth+1')
        chart.screenshot(path=f'/tmp/rc3_charts_{width}.png')
        # Full-year query: many hourly points, no raw request over the retention window.
        page.evaluate('''() => {const c=TEST.chart;const h=TEST.hass;window.savedWS=h.callWS;
          h.callWS=async msg=>{ws.push(msg);const H=3600000,a=Math.ceil(Date.parse(msg.start_time)/H)*H,b=Date.parse(msg.end_time);return Object.fromEntries(msg.statistic_ids.filter(id=>!id.includes('sprawnosc')).map(id=>[id,Array.from({length:Math.floor((b-a)/H)},(_,i)=>({start:a+i*H,end:a+(i+1)*H,mean:10+Math.sin(i/100),min:8,max:12}))]));};
          c.setConfig({entry_id:'demo-integration-entry',default_range:'365 dni'});}''')
        page.wait_for_function('!TEST.chart._loading && TEST.chart._currentData?.valuePoints > 25000',timeout=12000)
        assert page.evaluate('TEST.chart._currentData.totalPoints')<50000
        assert page.evaluate('TEST.chart._currentData.bounds.end-TEST.chart._currentData.bounds.start')>=364*86400000
        chart.screenshot(path=f'/tmp/rc3_year_{width}.png')
        page.evaluate('() => {TEST.hass.callWS=window.savedWS;}')
        # Normal range no WS; historical one-day fallback without raw.
        page.evaluate('''() => {const c=TEST.chart;ws.length=0;c.setConfig({entry_id:'demo-integration-entry',default_range:'1 dzień'});}''')
        page.wait_for_function('!TEST.chart._loading && TEST.chart._currentData && !TEST.chart._currentData.hybrid')
        assert page.evaluate('ws.length')==0
        page.evaluate('''() => {TEST.hass.callApi=async()=>[[]];const c=TEST.chart;c._offset=20;c._loadChart(true);}''')
        page.wait_for_function('!TEST.chart._loading && TEST.chart._currentData?.hybrid')
        assert page.evaluate('TEST.chart._currentData.data.get("sensor.my_req_temperatura_czerpnia").some(x=>x.source==="statistics"&&x.value===10)')
        # Statistics failure should leave any fresh history visible.
        page.evaluate('''() => {window.failStats=true;const c=TEST.chart;TEST.hass.callApi=async()=>[[{state:'10',last_changed:new Date(cut+3600000).toISOString()}]];c.setConfig({entry_id:'demo-integration-entry',default_range:'14 dni'});}''')
        page.wait_for_function('!TEST.chart._loading && TEST.chart._currentData?.hybrid')
        assert page.evaluate('TEST.chart._currentData.valuePoints')>0
        assert 'Nie udało się pobrać statystyk' in chart.locator('.history-warning').inner_text()
        assert chart.locator('.history-warning').is_visible()
        assert not errors,errors
        print('RC3 long-term statistics / hybrid / gaps / tooltip / fallback',width,'PASS')
        page.close()
    browser.close()
