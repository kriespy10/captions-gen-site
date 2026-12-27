import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import worker from './report-worker.js';
import {audienceSummary} from './growth-chart.mjs';
import {ALLOWED} from './feature-stats.mjs';

// A small features block in the shape featureSummary returns: 12 reporting
// installs, below the 20-install minimum, so shares read "not enough data".
export function sampleFeatures({installs7=12,installs30=12,minInstalls=20}={}) {
  const groups=Object.entries(ALLOWED).map(([key,values])=>({key,values:values.map((value,index)=>{
    const n=Math.min(installs30,index%4===0?0:index+1);
    const share=(x,of)=>of>=minInstalls?Math.round(x/of*1000)/10:null;
    return {value,installs7:Math.min(n,installs7),installs30:n,uses7:n*2,uses30:n*3,share7:share(Math.min(n,installs7),installs7),share30:share(n,installs30)};
  }).sort((a,b)=>a.installs30-b.installs30||a.uses30-b.uses30)}));
  const block=(i7,i30,min)=>({minInstalls:min,windows:{7:{from:'2026-11-04',to:'2026-11-10',installs:i7,enough:i7>=min},30:{from:'2026-10-12',to:'2026-11-10',installs:i30,enough:i30>=min}},groups});
  return {...block(installs7,installs30,minInstalls),test:{...block(2,2,0)}};
}

// Exercise the actual generated script, including scripts extracted from a
// Wrangler bundle. Parsing alone cannot detect missing bundler runtime helpers.
export async function assertDashboardRenders(html, {ordersUnavailable=false,liveUnavailable=false,noImport=false}={}) {
  const script=html.split('<script>')[1]?.split('</script>')[0];
  assert.ok(script,'Dashboard contains its client script');
  const elements=new Map();
  const element=id=>{
    if(!elements.has(id))elements.set(id,{id,hidden:true,dataset:{},innerHTML:'',textContent:'',value:id==='growth-period'||id==='order-archive-period'?'history':id==='legacy-period'?'30':id==='growth-metric'?'dailyUsers':'',appendChild(){},replaceChildren(...children){this.children=children;}});
    return elements.get(id);
  };
  const daily={'2026-11-09':{install:3},'2026-11-10':{install:1}};
  const audience=audienceSummary([{
    firstSeen:'2026-11-01T10:00:00Z',lastSeen:'2026-11-10T10:00:00Z',
    first:{panel_open:'2026-11-01T10:00:00Z'},activityDays:{'2026-11-10':true}
  }],new Date('2026-11-10T12:00:00Z'),'2026-09-01T00:00:00Z',daily);
  const payload={ok:true,audience,pings:{install:4,engine_start:2,daily},optedIn:1,steps:[],returning:0,active7:1,active30:1,usedNotBought:0,versions:{'1.1.9':1},os:{Windows:1}};
  const calls=[];
  const timers = new Map();
  let nextTimer = 0;
  let downloadCount = 1;
  let downloadStatus = 200;
  const listeners = {};
  const settle = () => new Promise(resolve => setImmediate(resolve));
  const tick = async () => {
    assert.equal(timers.size, 1, 'only one counter check is queued');
    const [id, callback] = timers.entries().next().value;
    timers.delete(id);
    await callback();
  };
  const context={
    document:{getElementById:element,createElement:tag=>({tag,appendChild(){},append(...children){(this.children??=[]).push(...children);}}),
      hidden:false,addEventListener:(event,callback)=>{listeners[event]=callback;}},
    AbortSignal,
    setTimeout: (callback, interval) => {
      assert.equal(interval, 10000);
      timers.set(++nextTimer, callback);
      return nextTimer;
    },
    clearTimeout: id => timers.delete(id),
    localStorage:{getItem:()=> 'local-fixture-token',setItem(){},removeItem(){}},
    fetch:async (url,options)=>{
      calls.push(url);
      assert.equal(options.headers.authorization,'Bearer local-fixture-token','each private endpoint uses the existing admin header');
      if(url==='/api/funnel')return {ok:true,json:async()=>payload};
      if(url==='/api/live-downloads')return {ok:downloadStatus===200,status:downloadStatus,json:async()=>({
        ok:true,asOf:'2026-11-10T12:00:00Z',date:'2026-11-10',month:'2026-11',today:downloadCount,monthToDate:downloadCount+3,
      })};
      if(url==='/api/lemon-orders') {
        if(ordersUnavailable)return {ok:false};
        return {ok:true,json:async()=>noImport?{ok:true,schema:1,available:false,coverage:null,totalOrders:null,daily:[],monthly:[]}:{
          ok:true,schema:1,source:'Lemon Squeezy orders',available:true,snapshotAt:'2026-11-10T10:00:00Z',
          coverage:{from:'2026-09-01',through:'2026-11-10',completeThrough:'2026-11-09',complete:true,timezone:'UTC'},
          totalOrders:9,daily:[{date:'2026-10-31',orders:6},{date:'2026-11-09',orders:2},{date:'2026-11-10',orders:1}],
          monthly:[{month:'2026-10',orders:6},{month:'2026-11',orders:3}]
        }};
      }
      if(url==='/api/measurements'&&liveUnavailable)return {ok:false};
      if(url==='/api/measurements')return {ok:true,json:async()=>({
        ok:true,asOf:'2026-11-10T12:00:00Z',
        coverage:{downloadsSince:'2026-09-01T00:00:00Z',browserDownloadsSince:'2026-09-01T00:00:00Z',installsSince:'2026-09-01T00:00:00Z',sessionsSince:'2026-09-01T00:00:00Z',dailyUsersSince:'2026-11-07T09:00:00Z',browserCountingEnabled:true,clientUpdateRequired:false},
        daily:[{date:'2026-11-08',downloadRequests:0,uniqueDownloadBrowsers:0,uniqueInstalls:0,sessionCount:0,activeDevices:0,dailyUsers:11},{date:'2026-11-09',downloadRequests:3,uniqueDownloadBrowsers:2,uniqueInstalls:2,sessionCount:5,activeDevices:2,dailyUsers:13},{date:'2026-11-10',downloadRequests:1,uniqueDownloadBrowsers:1,uniqueInstalls:1,sessionCount:2,activeDevices:1,dailyUsers:4}],
        dailyUsers:{since:'2026-11-07T09:00:00Z',today:4,yesterday:13,yesterdayPartial:false,average7:12,average7Days:2,daily:[{date:'2026-11-08',users:11},{date:'2026-11-09',users:13},{date:'2026-11-10',users:4}]},
        features:sampleFeatures(),
        monthly:[{month:'2026-11',downloadRequests:4,uniqueDownloadBrowsers:2,uniqueInstalls:3,sessionCount:7,activeDevices:2}]
      })};
      if(url==='/api/downloads')return {ok:true,json:async()=>({ok:true,total:12,files:[{version:'1.1.9',downloads:12}]})};
      if(url==='/api/subscribers')return {ok:true,json:async()=>({subscribers:Array.from({length:579},()=>({}))})};
      throw new Error('Unexpected dashboard request');
    },URL,Blob,Date:class extends Date{constructor(...args){super(...(args.length?args:['2026-11-10T12:00:00Z']))}}
  };
  vm.runInNewContext(script,context);
  await settle();
  // Daily users is the default growth metric and the prominent figure.
  assert.equal(element('growth-period').value,'30','daily users has no monthly-history view');
  assert.match(element('growth-body').innerHTML,/Daily users<\/title>/);
  if(!liveUnavailable){
    assert.match(element('growth-body').innerHTML,/growth-value">12</,'average of the completed days, not a sum of people');
    assert.match(element('growth-body').innerHTML,/13 daily users/);
    assert.match(element('users-hero').innerHTML,/Users today<\/p><strong class="users-value">4<\/strong>/);
    assert.match(element('users-hero').innerHTML,/Yesterday<\/dt><dd>13<\/dd>/);
    assert.match(element('users-hero').innerHTML,/7-day average<\/dt><dd>12 \(2 d\)<\/dd>/);
    assert.match(element('features-body').innerHTML,/not enough data/);
    assert.doesNotMatch(element('features-body').innerHTML,/\d%<\/b>/,'no share is shown below 20 reporting installs');
    assert.match(element('features-test-body').innerHTML,/Dev builds only/);
  }
  assert.equal(element('users-hero').hidden,false);
  assert.match(element('users-hero').innerHTML,/People who opted in/);
  assert.match(element('users-hero').innerHTML,/No ID is stored/);
  element('growth-metric').value='acquisitions';element('growth-period').value='history';
  element('growth-metric').onchange();
  assert.match(element('growth-body').innerHTML,/<svg/,'Install graph renders after the API response');
  assert.match(element('growth-body').innerHTML,new RegExp('growth-value">'+(liveUnavailable?'8':ordersUnavailable||noImport?'1':'9')+'<'),'default history continues old order days with direct browser estimates');
  assert.equal(element('growth-period').value,'history');
  assert.match(element('growth-body').innerHTML,/Acquisition estimate by month/);
  assert.match(element('growth-body').innerHTML,/growth-source-switch/);
  assert.match(element('growth-body').innerHTML,/Direct downloads · 10 Nov/);
  assert.doesNotMatch(element('growth-body').innerHTML,/partial snapshot/);
  assert.match(element('measurement-cards').innerHTML,/Acquisition estimate/);
  assert.doesNotMatch(element('measurement-cards').innerHTML,/orders in imported lifetime history/,'original order card is archived, not a second acquisition total');
  assert.match(element('measurement-cards').innerHTML,/active users in November/);
  if(!liveUnavailable)assert.match(element('measurement-cards').innerHTML,/Browser estimate in November<\/dt><dd>2<\/dd>/);
  assert.match(element('legacy-growth-body').innerHTML,/Legacy first-start signals/);
  assert.match(element('downloads').innerHTML,/Installer downloads by version<\/h2><strong class='side-number'>12</);
  assert.match(element('subs').innerHTML,/Email sign-ups<\/h2><strong class="side-number"><span class="subs-count">579<\/span>/);
  assert.deepEqual(calls,['/api/funnel','/api/live-downloads','/api/measurements','/api/lemon-orders','/api/downloads','/api/subscribers']);
  assert.equal(element('live-downloads').hidden,false);
  assert.equal(element('live-download-today').textContent,'1');
  downloadCount = 2;
  await tick();
  assert.equal(element('live-download-today').textContent,'2');
  assert.equal(element('live-download-month').textContent,'5');
  assert.equal(element('live-download-change').textContent,'+1 since last check');
  const rolledDigit=element('live-download-today-digits').children[0];
  assert.deepEqual(Array.from(rolledDigit.children,digit=>[digit.className,digit.textContent]),[
    ['live-digit-in','2'],['live-digit-out','1'],
  ]);
  await tick();
  assert.equal(element('live-download-today-digits').children[0],rolledDigit,'steady polls do not restart the roll');

  element('live-download-toggle').onclick();
  assert.equal(timers.size,0);
  assert.equal(element('live-download-status').textContent,'Updates paused');
  downloadCount = 3;
  element('live-download-toggle').onclick();
  await settle();
  assert.equal(element('live-download-today').textContent,'3');

  context.document.hidden = true;
  listeners.visibilitychange();
  assert.equal(timers.size,0);
  context.document.hidden = false;
  downloadStatus = 503;
  listeners.visibilitychange();
  await settle();
  assert.equal(element('live-download-status').textContent,'Reconnecting…');
  assert.equal(element('live-download-today').textContent,'3','an outage keeps the last known count');
  downloadStatus = 200;
  downloadCount = 4;
  await tick();
  assert.equal(element('live-download-today').textContent,'4');
  assert.equal(element('live-download-status').textContent,'Updates every 10 seconds');
  downloadStatus = 401;
  await tick();
  assert.equal(timers.size,0);
  assert.equal(element('live-download-status').textContent,'Reload to sign in');
  element('growth-metric').value='uniqueInstalls';
  element('growth-metric').onchange();
  assert.equal(element('growth-period').value,'30','live metrics cannot inherit acquisition-only monthly history');
  if(!liveUnavailable)assert.match(element('growth-body').innerHTML,/growth-value">3</);
  assert.match(element('growth-body').innerHTML,/install registrations/);
  element('growth-metric').value='sessionCount';
  element('growth-metric').onchange();
  if(!liveUnavailable)assert.match(element('growth-body').innerHTML,/growth-value">7</);
  element('growth-period').value='7';
  element('growth-period').onchange();
  assert.match(element('growth-body').innerHTML,/previous 7-day periods/);
  assert.doesNotMatch(element('growth-body').innerHTML,/NaN|Infinity/);
  element('growth-metric').value='acquisitions';element('growth-metric').onchange();
  assert.equal(element('growth-history-option').hidden,false);
  assert.equal(element('growth-period-7').textContent,'Last 7 completed UTC days');
  element('growth-period').value='history';element('growth-period').onchange();
  assert.match(element('growth-body').innerHTML,/View monthly numbers/);
  assert.doesNotMatch(element('growth-body').innerHTML,/Today · partial|Partial snapshot/);
  const mainBeforeArchive=element('growth-body').innerHTML;
  assert.equal(element('order-archive').hidden,false);
  assert.match(element('order-archive-body').innerHTML,/View monthly numbers/);
  assert.match(element('order-archive-body').innerHTML,/order-archive-chart-title/,'archive has a separate accessible chart identity');
  element('order-archive-period').value='7';element('order-archive-period').onchange();
  assert.match(element('order-archive-body').innerHTML,/Distinct checkouts/);
  if(ordersUnavailable||noImport){
    assert.match(element('order-archive-body').innerHTML,/growth-value">—</);
    assert.match(element('order-archive-body').innerHTML,noImport?/No Lemon Squeezy order snapshot/:/order history is temporarily unavailable/);
  }else{
    assert.match(element('order-archive-body').innerHTML,/growth-value">2</);
    assert.match(element('order-archive-body').innerHTML,/snapshot 2026-11-10 10:00:00 UTC/);
    assert.match(element('order-archive-body').innerHTML,/Completed UTC days through 2026-11-09/);
  }
  assert.equal(element('growth-body').innerHTML,mainBeforeArchive,'archive period changes cannot mutate the continuing acquisition graph');
  assert.equal(element('growth-period').value,'history');
  element('order-archive-period').value='history';element('order-archive-period').onchange();
  if(!ordersUnavailable&&!noImport)assert.match(element('order-archive-body').innerHTML,/growth-value">9</,'archive retains the complete unjoined snapshot');
  assert.doesNotMatch(element('growth-body').innerHTML,/NaN|Infinity|local-fixture-token/);
  element('growth-metric').value='downloadRequests';element('growth-metric').onchange();
  assert.equal(element('growth-period').value,'30','acquisition-only history cannot leak into live metrics');
  if(!liveUnavailable)assert.match(element('growth-body').innerHTML,/growth-value">4</,'raw request counts keep their original separate series');
  assert.equal(element('growth-history-option').hidden,true);
  assert.equal(element('growth-period-7').textContent,'Last 7 days');
  return {chartRendered:true,threeMetricSwitch:true,acquisitionDefault:true,sourceSwitchMarker:true,historicalOrdersArchive:true,monthlyOrderHistory:true,calendarMonthDistinct:true,periodSwitch:true,subscribersRendered:579};
}

test('generated dashboard runs after authentication and both graph controls work',async()=>{
  const response=await worker.fetch(new Request('https://api.captionsgen.com/funnel'),{});
  await assertDashboardRenders(await response.text());
});

test('historical order failure or no import leaves live measurements, legacy details and subscribers working',async()=>{
  const html=await (await worker.fetch(new Request('https://api.captionsgen.com/funnel'),{})).text();
  await assertDashboardRenders(html,{ordersUnavailable:true});
  await assertDashboardRenders(html,{noImport:true});
});

test('a live measurement outage does not hide an available historical order snapshot',async()=>{
  const html=await (await worker.fetch(new Request('https://api.captionsgen.com/funnel'),{})).text();
  await assertDashboardRenders(html,{liveUnavailable:true});
});
