# SPDX-License-Identifier: GPL-3.0-only
"""Actual frontend in Chromium with simulated Recorder and HA state; no device commands."""
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
html = (root/'browser_harness.html').read_text().replace('<script src="../www/rekuperator-js.js"></script>', '<script>'+(root.parent/'www/rekuperator-js.js').read_text()+'</script>')
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, executable_path='/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None, args=['--no-sandbox'])
    for width in (390, 1680):
        page = browser.new_page(viewport={'width':width,'height':900}, timezone_id='Europe/Warsaw')
        errors=[]
        page.on('pageerror', lambda e:errors.append(str(e)))
        page.set_content(html)
        page.evaluate('''() => {
          const {hass,ctl,chart}=TEST;
          const old='switch.my_req_zasilanie', power='switch.renamed_power';
          hass.states[power]=hass.states[old];delete hass.states[old];
          hass.states[power].state='off';
          ctl.hass=hass;
          if(ctl.shadowRoot.querySelector('[data-value="sensor.rekuperator_sprawnosc"]').textContent!=='—')throw Error('main efficiency while stopped');
          // Preserve actual temperatures and other numeric readings.
          if(!ctl.shadowRoot.querySelector('[data-value="sensor.rekuperator_temperatura_czerpnia"]').textContent.includes('7,2'))throw Error('temperature removed');
          window.power=power; window.requests=[];
          window.t=Date.now()-4*3600000;
          const M=60000;
          window.rows=[['on',0],['off',30.2],['on',30.4],['off',60],['unavailable',90],['off',120],['unknown',150],['on',180],['off',210]].map(([state,m])=>({state,last_changed:new Date(t+m*M).toISOString()}));
          hass.callApi=async(method,q)=>{
            const id=new URLSearchParams(q.split('?')[1]).get('filter_entity_id');requests.push(id);
            if(id===power){if(window.failPower)throw Error('mock power history error');return [rows];}
            const state=id.includes('bypass')?'Zamknięty (Auto)':id.includes('grzalka')?'off':id.includes('sprawnosc')?'95':id.includes('co2')?'550':id.includes('wilgotnosc')?'42':'20';
            return [[{state,last_changed:new Date(t).toISOString()}]];
          };
          // A fixed historical custom day includes all events even around midnight.
          chart.setConfig({entry_id:'demo-integration-entry'});
          chart._range='Od–do';chart._customRange={start:new Date(t-60000),end:new Date(t+5*3600000)};
          chart.hass=hass;chart._loadChart(true);
        }''')
        page.wait_for_function('TEST.chart._currentData?.valuePoints > 0 && !TEST.chart._loading',timeout=10000)
        page.evaluate('''() => {
          const c=TEST.chart,p=c._currentData,M=60000,eff='sensor.my_req_sprawnosc';
          const areas=p.data.get(power),pts=p.data.get(eff);
          const isOff=at=>areas.some(x=>x.value===1&&x.start<=at&&at<x.end);
          if(!requests.includes(power)||requests.includes('switch.my_req_zasilanie'))throw Error('wrong entity mapping');
          if(!isOff(t+30.3*M)||!isOff(t+70*M)||!isOff(t+135*M)||!isOff(t+215*M))throw Error('missing stop');
          if(isOff(t+20*M)||isOff(t+100*M)||isOff(t+165*M)||isOff(t+190*M))throw Error('invented stop');
          if(areas.some(x=>x.end>Date.now()))throw Error('future shading');
          if(pts.some(x=>Number.isFinite(x.value)&&isOff(x.time)))throw Error('stopped efficiency retained');
          if(!pts.some(x=>x.time===t+30.2*M&&x.value===null))throw Error('short stop not breaking line');
          if(!pts.some(x=>x.time>t+180*M&&x.time<t+210*M&&x.value===95))throw Error('no recovery on restart');
          if(p.data.get('sensor.my_req_temperatura_czerpnia').filter(x=>Number.isFinite(x.value)).length===0)throw Error('no temperatures');
          const metric=[...c.shadowRoot.querySelectorAll('.metric')].find(x=>x.textContent.includes('Sprawność'));
          if(!metric?.textContent.includes('—'))throw Error('chart metric while stopped');
          const legend=c.shadowRoot.querySelector(`[data-series="${power}"]`);
          if(!legend||!legend.textContent.includes('Rek. wyłączony'))throw Error('missing legend');
          legend.click();if(!c._visible.has(power)||p.data.get(eff)!==pts)throw Error('hide changed data');legend.click();
          // Tooltip for actual stop, missing data, and running period.
          c._viewport={start:t,end:t+240*M};c._draw();
          const sampleAt=(a,b)=>p.data.get('sensor.my_req_temperatura_czerpnia').find(x=>x.time>=a&&x.time<b&&Number.isFinite(x.value)).time;
          for(const [a,b,expected] of [[65,85,'Tak'],[100,110,'Brak danych'],[185,195,'Nie']]){
            const time=sampleAt(t+a*M,t+b*M);
            c._showTooltip(c._plot.left+c._plot.width*(time-t)/(240*M),c._plot.top+20);
            const row=[...c.shadowRoot.querySelectorAll('.tip-row')].find(x=>x.textContent.includes('Rek. wyłączony'));
            if(!row?.textContent.includes(expected))throw Error('wrong tooltip '+expected+' '+row?.textContent);
            if(expected==='Tak'&&c.shadowRoot.querySelector('.tooltip').textContent.includes('Sprawność'))throw Error('invalid tooltip efficiency');
          }
          c._hideTooltip();
          // Pure boundary checks independent of calendar range and bucket size.
          const series=c._activeChart().series.find(s=>s.entity===power);
          const r=(state,time)=>({state,last_changed:new Date(time).toISOString()});
          const bounds={start:new Date(t),end:new Date(t+M)};
          const stop=c._aggregate([r('on',t),r('off',t+M)],series,bounds,M,t+M);
          const v=c._maskStoppedEfficiency([{time:t,value:90},{time:t+M,value:90}],stop);
          if(v.at(-1).value!==null)throw Error('exact cutoff off');
          const unknown=c._aggregate([r('unavailable',t)],series,bounds,M,t+M);
          if(unknown.length)throw Error('unknown became off');
          if(c._aggregate([],series,bounds,M,t+M).length)throw Error('missing became off');
          if(c._maskStoppedEfficiency([],areas).length)throw Error('invented efficiency');
          const on=c._aggregate([r('off',t),r('on',t+M)],series,bounds,M,t+M);
          if(c._maskStoppedEfficiency([{time:t,value:90},{time:t+M,value:90}],on).at(-1).value!==90)throw Error('exact cutoff on');
          // No mutation of source arrays.
          const raw=[{time:t,value:90},{time:t+M,value:90}];c._maskStoppedEfficiency(raw,stop);if(raw[1].value!==90)throw Error('mutated history');
          c._viewport=null;c._draw();
        }''')
        for index in (1,2):
            page.evaluate(f'''() => {{const c=TEST.chart;c._chartIndex={index};c._loadChart(true);}}''')
            page.wait_for_function(f'TEST.chart._currentData?.chartId === "{["temperatures","air-quality","airflow-power"][index]}" && !TEST.chart._loading')
            assert page.evaluate('TEST.chart._currentData.data.get(power).some(x=>x.value===1)')
            assert page.locator('req-rekuperator-charts').locator('[data-series="switch.renamed_power"]').is_visible()
        page.evaluate('''() => {window.failPower=true;const c=TEST.chart;c._chartIndex=0;c._loadChart(true);}''')
        page.wait_for_function('TEST.chart._currentData?.chartId==="temperatures" && !TEST.chart._loading')
        assert page.evaluate('TEST.chart._currentData.valuePoints>0 && TEST.chart._currentData.data.get(power).length===0 && TEST.chart._currentData.sourceWarnings.length>0')
        page.evaluate('''() => {const {hass,ctl,chart}=TEST;hass.states[power].state='unavailable';ctl.hass=hass;chart.hass=hass;if(ctl.shadowRoot.querySelector('[data-value="sensor.rekuperator_sprawnosc"]').textContent!=='—')throw Error('unknown power metric');}''')
        assert not errors,errors
        print('0.2.1 stopped/unknown/restart, exact cutoff, short stop, mapped power, 3 charts, legend/tooltip',width,'PASS')
        page.close()
    browser.close()
