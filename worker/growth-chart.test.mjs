import { test } from 'node:test';
import assert from 'node:assert/strict';
import { audienceSummary, growthSeries, growthMarkup, measurementSeries, measurementCards } from './growth-chart.mjs';
import worker from './report-worker.js';
import { acquisitionSeries } from './acquisitions.mjs';

const now = new Date('2026-11-10T16:30:00Z');
const user = (firstSeen, extra = {}) => ({ firstSeen, first: {}, lastSeen: firstSeen, ...extra });

test('new installs use first-engine-boot signals, UTC dates and disjoint period boundaries', () => {
  const audience = audienceSummary([
    user('2026-10-12T00:00:00Z'),
    user('2026-10-11T23:59:59Z'),
    user('2026-11-11T01:00:00+02:00'), // Still November 10 UTC.
    user('2026-11-11T00:00:00Z'), // A future record cannot increase this period.
    user('2026-09-11T23:59:59Z'),
  ], now, null, {
    '2026-10-12': { install: 2 }, '2026-10-11': { install: 1 },
    '2026-11-10': { install: 3 }, '2026-11-11': { install: 99 },
    '2026-11-09': { install: -1 }, 'bad-date': { install: 99 }
  });
  assert.equal(audience.newDaily['2026-11-10'], 1, 'firstSeen bins remain separate diagnostics');
  const chart = growthSeries(audience, 'installs', 30);
  assert.deepEqual(chart.current[0], { day: '2026-10-12', value: 2 });
  assert.deepEqual(chart.previous.at(-1), { day: '2026-10-11', value: 1 });
  assert.equal(chart.total, 5);
  assert.equal(chart.priorTotal, 1);
  assert.equal(chart.percent, 400);
  assert.equal(chart.current.at(-1).value, 3);
});


test('52 first app starts stay distinct from a 68-device opted-in active sample', () => {
  const users = Array.from({ length: 68 }, () => user('2026-11-10T08:00:00Z'));
  const audience = audienceSummary(users, now, null, {
    '2026-11-09': { install: 52 }, '2026-10-01': { install: 12 }
  });
  assert.equal(audience.active30, 68);
  assert.equal(audience.newDaily['2026-11-10'], 68);
  const primary = growthSeries(audience);
  assert.equal(primary.metric, 'installs');
  assert.equal(primary.total, 52, 'main total must not use opt-in firstSeen or MAU');
  assert.equal(primary.priorTotal, 12);
  const html = growthMarkup(primary);
  assert.match(html, /New installs by day/);
  assert.match(html, /Recorded first app starts/);
  assert.match(html, /<th scope="col">Installs<\/th>/);
  assert.doesNotMatch(html.replace(/<[^>]*>/g, ' '), /new users|\b68\b/);
  const activity = growthMarkup(growthSeries(audience, 'active', 30));
  assert.match(activity, /stats sample/);
});

test('seven-day periods cross leap days and years without local-time drift', () => {
  const leap = growthSeries(audienceSummary([], new Date('2024-03-02T10:00:00Z')), 'installs', 7);
  assert.equal(leap.current[0].day, '2024-02-25');
  assert.equal(leap.current[4].day, '2024-02-29');
  assert.equal(leap.previous.at(-1).day, '2024-02-24');
  const year = growthSeries(audienceSummary([], new Date('2027-01-02T10:00:00Z')), 'installs', 7);
  assert.equal(year.current[0].day, '2026-12-27');
  assert.equal(year.previous[0].day, '2026-12-20');
  assert.throws(() => growthSeries({}, 'installs', 31), /7 or 30/);
  assert.throws(() => growthSeries({}, 'downloads', 7), /Unknown/);
});

test('activity deduplicates each device by day and backfills only known qualified first dates', () => {
  const audience = audienceSummary([
    user('2026-09-01T10:00:00Z', {
      first: { panel_open: '2026-11-10T08:00:00Z', transcribe: '2026-11-10T09:00:00Z', licensed: '2026-11-09T09:00:00Z' },
      lastSeen: '2026-11-10T09:00:00Z',
      activityDays: { '2026-11-10': true, '2026-11-09': true, '2026-11-11': true, 'invalid': true }
    }),
    user('2026-09-01T10:00:00Z', { first: { consent: '2026-11-10T09:00:00Z' }, lastSeen: '2026-11-10T09:00:00Z' })
  ], now, '2026-09-01T00:00:00Z');
  assert.equal(audience.activeDaily['2026-11-10'], 1);
  assert.equal(audience.activeDaily['2026-11-09'], 1);
  assert.equal(audience.activeDaily['2026-11-11'], undefined);
  assert.equal(audience.activeToday, 1, 'complete tracking ignores consent-only lastSeen');
  assert.equal(audience.active30, 1, 'a device active on two dates is one monthly user');
  assert.equal(audience.activeTodayEstimated, false);
});

test('historical gaps remain null and lastSeen estimates are explicitly marked until coverage is complete', () => {
  const audience = audienceSummary([
    user('2026-10-01T08:00:00Z', { first: { panel_open: '2026-10-02T08:00:00Z' }, lastSeen: '2026-11-10T08:00:00Z' })
  ], now, '2026-11-10T12:00:00Z');
  assert.equal(audience.activityCompleteSince, '2026-11-11');
  assert.equal(audience.activeToday, 1);
  assert.equal(audience.activeTodayEstimated, true);
  assert.equal(audience.active30Complete, false);
  assert.equal(audience.previousActive30, null);
  assert.equal(audience.activeYesterday, null);
  const chart = growthSeries(audience, 'active', 30);
  assert.equal(chart.current[0].value, null);
  assert.equal(chart.previous.every(point => point.value === null), true);
  assert.equal(chart.priorTotal, null);
  assert.equal(chart.percent, null);
  const html = growthMarkup(chart);
  assert.match(html, /Building activity history/);
  assert.match(html, /estimated/);
  assert.match(html, /Not recorded/);
  assert.doesNotMatch(html, /Infinity|NaN/);
});

test('the first partial tracking day cannot establish a full prior monthly comparison', () => {
  const users = [user('2026-09-01T00:00:00Z', {
    activityDays: { '2026-09-12': true, '2026-10-12': true },
    lastSeen: '2026-10-12T01:00:00Z'
  })];
  const partial = audienceSummary(users, now, '2026-09-12T00:00:01Z');
  assert.equal(partial.previousActive30, null);
  const complete = audienceSummary(users, now, '2026-09-12T00:00:00Z');
  assert.equal(complete.previousActive30, 1);
  assert.equal(complete.active30, 1);
  assert.equal(growthSeries(complete, 'active', 30).percent, 0);
});

test('a partial collection day stays a chart gap after it becomes a past day', () => {
  const audience = audienceSummary([
    user('2026-10-01T08:00:00Z', {
      activityDays: { '2026-11-10': true, '2026-11-11': true },
      lastSeen: '2026-11-11T08:00:00Z'
    })
  ], new Date('2026-11-11T16:30:00Z'), '2026-11-10T12:00:00Z');
  assert.equal(audience.activityCompleteSince, '2026-11-11');
  const chart = growthSeries(audience, 'active', 7);
  assert.equal(chart.current.find(point => point.day === '2026-11-10').value, null);
  assert.equal(chart.current.find(point => point.day === '2026-11-11').value, 1);
  assert.equal(audience.activeTodayEstimated, false);
  assert.match(growthMarkup(chart), /<td>10 Nov<\/td><td>Not recorded<\/td>/);
  const initialDay = audienceSummary([
    user('2026-10-01T08:00:00Z', { activityDays: { '2026-11-10': true } })
  ], now, '2026-11-10T12:00:00Z');
  assert.equal(growthSeries(initialDay, 'active', 7).current.at(-1).value, 1, 'today remains a clearly labeled partial observation');
});

test('zero baselines never produce invented growth percentages and the chart has a text fallback', () => {
  const first = growthMarkup(growthSeries(audienceSummary([], now, null, { '2026-11-10': { install: 1 } }), 'installs', 30));
  assert.match(first, /First recorded activity/);
  assert.doesNotMatch(first, /Infinity|NaN|100%/);
  assert.match(first, /role="img"/);
  assert.match(first, /<caption>Current and previous 30-day periods/);
  assert.match(first, /Today · partial · UTC/);
  const empty = growthMarkup(growthSeries(audienceSummary([], now), 'installs', 7));
  assert.match(empty, /Your first recorded app starts will appear here/);
  assert.match(empty, /No change yet/);
});

test('usage records keep qualified daily history once per device and consent alone cannot start coverage', async () => {
  const store = new Map();
  const env = {
    ADMIN_TOKEN: 'test-admin',
    REPORTS: {
      get: async key => store.get(key) || null,
      put: async (key, value) => { store.set(key, value); },
      delete: async key => { store.delete(key); },
      list: async ({ prefix }) => ({ keys: [...store.keys()].filter(key => key.startsWith(prefix)).map(name => ({ name })), list_complete: true })
    }
  };
  const id = '123e4567-e89b-42d3-a456-426614174000';
  const call = async (event) => worker.fetch(new Request('https://api.captionsgen.com/api/usage', {
    method: 'POST', body: JSON.stringify({ id, event, v: '1.1.9' })
  }), env);
  assert.equal((await call('consent')).status, 200);
  assert.equal(store.has('meta:activity-history-since'), false);
  assert.equal((await call('panel_open')).status, 200);
  const started = store.get('meta:activity-history-since');
  assert.match(started, /^\d{4}-\d{2}-\d{2}T/);
  await call('transcribe');
  await call('captions_placed');
  assert.equal(store.get('meta:activity-history-since'), started);
  const rec = JSON.parse(store.get('u:' + id));
  assert.deepEqual(Object.keys(rec.activityDays), [new Date().toISOString().slice(0, 10)]);
  const response = await worker.fetch(new Request('https://api.captionsgen.com/api/funnel', { headers: { authorization: 'Bearer test-admin' } }), env);
  const summary = await response.json();
  assert.equal(summary.audience.total, 1);
  assert.equal(summary.audience.activeToday, 1);
  assert.equal(JSON.stringify(summary.audience).includes(id), false);
  await worker.fetch(new Request('https://api.captionsgen.com/api/usage/' + id, { method: 'DELETE' }), env);
  assert.equal(store.has('u:' + id), false);
});

test('the rendered dashboard script parses and keeps detailed telemetry secondary', async () => {
  const response = await worker.fetch(new Request('https://api.captionsgen.com/funnel'), {});
  const html = await response.text();
  assert.doesNotThrow(() => new Function(html.split('<script>')[1].split('</script>')[0]));
  assert.match(html, /<option value="downloadRequests">Download requests/);
  assert.match(html, /<option value="dailyUsers" selected>Daily users/);
  assert.match(html, /<option value="acquisitions">Acquisition estimate/);
  assert.match(html, /value="30" selected>Last 30 completed UTC days/);
  assert.match(html, /value="history">All history · by month/);
  assert.doesNotMatch(html, /<option value="lemonOrders"/);
  assert.match(html, /<details id="order-archive" class="legacy-measurements" hidden><summary>Historical Lemon Squeezy orders/);
  assert.match(html, /Legacy monthly estimate/);
  assert.match(html, /<details><summary>Detailed plugin stats/);
  assert.match(html, /These signals are not unique users/);
  assert.match(html, /Legacy active-today estimate/);
  assert.match(html, /<option value="sessionCount">Times opened \(opt-in only\)<\/option>/);
  assert.doesNotMatch(html, />Sessions/, 'sessions are never labelled where people would be expected');
  assert.match(html, /"Times opened \(opt-in only\)" and "People who opted in" come only from people who allowed stats/);
  assert.match(html, /Legacy first-start signals/);
  assert.match(html, /function __name\(target\)/, 'preserve the bundled-function name helper');
});


const measurements = (coverage = {}) => ({
  ok: true, asOf: '2026-11-10T16:30:00Z',
  coverage: { downloadsSince: '2026-09-01T00:00:00Z', browserDownloadsSince: '2026-09-01T00:00:00Z', installsSince: '2026-09-01T00:00:00Z', sessionsSince: '2026-09-01T00:00:00Z', browserCountingEnabled: true, clientUpdateRequired: false, ...coverage },
  daily: [
    { date: '2026-11-09', downloadRequests: 7, uniqueDownloadBrowsers: 3, uniqueInstalls: 2, sessionCount: 4, activeDevices: 2 },
    { date: '2026-11-10', downloadRequests: 5, uniqueDownloadBrowsers: 3, uniqueInstalls: 1, sessionCount: 6, activeDevices: 2 }
  ],
  monthly: [{ month: '2026-11', downloadRequests: 12, uniqueDownloadBrowsers: 4, uniqueInstalls: 3, sessionCount: 10, activeDevices: 3 }]
});

test('download requests, install receipts and opt-in sessions remain three separate series', () => {
  const payload = measurements();
  assert.equal(measurementSeries(payload).total, 12);
  assert.equal(measurementSeries(payload, 'uniqueInstalls').total, 3);
  assert.equal(measurementSeries(payload, 'sessionCount').total, 10);
  assert.throws(() => measurementSeries(payload, 'uniqueDownloadBrowsers'), /Unknown/, 'a monthly browser distinct must never be inferred by summing daily distincts');
  assert.throws(() => measurementSeries(payload, 'downloadRequests', 31), /7 or 30/);
});

test('calendar-month browser estimates and active users use monthly distincts, not daily sums', () => {
  const html = measurementCards(measurements());
  assert.match(html, /Browser estimate today<\/dt><dd>3<\/dd>/);
  assert.match(html, /Browser estimate in November<\/dt><dd>4<\/dd>/);
  assert.doesNotMatch(html, /Browser estimate in November<\/dt><dd>6<\/dd>/);
  assert.match(html, /Active today<\/dt><dd>2<\/dd>/);
  assert.match(html, /measurement-number">3<\/strong><p class="measurement-number-label">active users in November/);
  assert.match(html, /Times opened today \(opt-in only\)<\/dt><dd>6<\/dd>/);
  assert.match(html, /Times opened in November \(opt-in only\)<\/dt><dd>10<\/dd>/);
  assert.doesNotMatch(html, /Sessions/);
});

test('unreleased client measurements show awaiting update, not developer-event counts or zero', () => {
  const payload = measurements({ clientUpdateRequired: true });
  for (const metric of ['uniqueInstalls', 'sessionCount']) {
    const model = measurementSeries(payload, metric);
    assert.equal(model.total, null);
    assert.equal(model.priorTotal, null);
    assert.equal(model.current.every(point => point.value === null), true);
    const html = growthMarkup(model);
    assert.match(html, /Awaiting plugin update/);
    assert.match(html, /growth-value">—</);
    assert.doesNotMatch(html, /NaN|Infinity/);
  }
  const html = measurementCards(payload);
  assert.equal((html.match(/Awaiting plugin update/g) || []).length, 2);
  assert.match(html, /measurement-number">12<\/strong>/, 'download counting remains independent of a plugin update');
  assert.match(html, /measurement-number">—<\/strong><p class="measurement-number-label">active users/);
});

test('new measurement history preserves unknown dates and a past partial starting day', () => {
  const payload = measurements({ downloadsSince: '2026-11-09T12:00:00Z' });
  const model = measurementSeries(payload, 'downloadRequests', 7);
  assert.equal(model.current.find(point => point.day === '2026-11-09').value, null);
  assert.equal(model.current.find(point => point.day === '2026-11-10').value, 5);
  assert.equal(model.total, 12, 'observed request totals include recorded partial-day requests without inventing earlier events');
  assert.equal(model.priorTotal, null);
  assert.equal(model.percent, null);
  assert.match(growthMarkup(model), /Recorded since 9 Nov 2026/);
  const absent = measurementSeries(measurements({ downloadsSince: null }));
  assert.equal(absent.total, null);
  assert.equal(absent.current.every(point => point.value === null), true);
  const browsersOff = measurementCards(measurements({ browserCountingEnabled: false }));
  assert.match(browsersOff, /Browser estimate today<\/dt><dd>—<\/dd>/);
  assert.match(browsersOff, /browser estimates not enabled/);
});


test('accepted offline records count as observed totals without fabricating full earlier coverage', () => {
  const payload = measurements({ installsSince: '2026-11-10T12:00:00Z' });
  const model = measurementSeries(payload, 'uniqueInstalls', 7);
  assert.equal(model.total, 3, 'both received install registrations remain in the recorded total');
  const yesterday = model.current.find(point => point.day === '2026-11-09');
  assert.equal(yesterday.value, null, 'a backdated receipt cannot establish full prior-day coverage');
  assert.equal(yesterday.observed, 2);
  assert.equal(model.priorTotal, null);
  assert.match(growthMarkup(model), /Incomplete \(2 recorded\)/);
});

test('daily and previous calendar-month comparisons use direct aggregates across the year boundary', () => {
  const payload=measurements({downloadsSince:'2026-12-01T00:00:00Z',browserDownloadsSince:'2026-12-01T00:00:00Z',installsSince:'2026-12-01T00:00:00Z',sessionsSince:'2026-12-01T00:00:00Z'});
  payload.asOf='2027-01-02T12:00:00Z';
  payload.daily=[
    {date:'2026-12-31',uniqueDownloadBrowsers:999,uniqueInstalls:999,activeDevices:999},
    {date:'2027-01-01',activeDevices:3},
    {date:'2027-01-02',activeDevices:2},
  ];
  payload.monthly=[
    {month:'2026-12',downloadRequests:20,uniqueDownloadBrowsers:9,uniqueInstalls:8,sessionCount:12,activeDevices:5},
    {month:'2027-01',downloadRequests:7,uniqueDownloadBrowsers:4,uniqueInstalls:2,sessionCount:8,activeDevices:4},
  ];
  const html=measurementCards(payload);
  assert.match(html,/Active today<\/dt><dd>2<\/dd>/);
  assert.match(html,/Active yesterday<\/dt><dd>3<\/dd>/);
  assert.match(html,/Browser estimate · previous calendar month \(December 2026\)<\/dt><dd>9<\/dd>/);
  assert.match(html,/Registrations · previous calendar month \(December 2026\)<\/dt><dd>8<\/dd>/);
  assert.match(html,/People who opted in · previous calendar month \(December 2026\)<\/dt><dd>5<\/dd>/);
  assert.doesNotMatch(html,/999/,'monthly distincts must come from monthly rows');
  assert.match(html,/This month is partial; previous month is a full calendar month/);
  assert.doesNotMatch(html,/%/,'partial current-month totals are not growth percentages against a full month');
  assert.doesNotThrow(()=>new Function('return ('+measurementCards.toString()+')')()(payload),'the embedded function remains self-contained');
});

test('previous day and month remain unavailable when their complete coverage is missing', () => {
  const payload=measurements({browserDownloadsSince:'2026-10-01T00:00:00.001Z',installsSince:'2026-10-02T00:00:00Z',sessionsSince:'2026-11-09T12:00:00Z'});
  payload.monthly.unshift({month:'2026-10',uniqueDownloadBrowsers:9,uniqueInstalls:8,activeDevices:7});
  const html=measurementCards(payload);
  assert.match(html,/Active yesterday<\/dt><dd>—<\/dd>/);
  assert.match(html,/Browser estimate · previous calendar month \(October 2026\)<\/dt><dd>—<\/dd>/);
  assert.match(html,/Registrations · previous calendar month \(October 2026\)<\/dt><dd>—<\/dd>/);
  assert.match(html,/People who opted in · previous calendar month \(October 2026\)<\/dt><dd>—<\/dd>/);
  assert.match(html,/Browser estimate in November<\/dt><dd>4<\/dd>/,'known current observations remain available');
});

const ordersSnapshot = (changes = {}) => ({
  ok:true,schema:1,source:'Lemon Squeezy orders',available:true,snapshotAt:'2026-11-10T10:00:00Z',
  coverage:{from:'2026-09-01',through:'2026-11-10',completeThrough:'2026-11-09',complete:true,timezone:'UTC'},
  totalOrders:9,daily:[{date:'2026-10-31',orders:6},{date:'2026-11-09',orders:2},{date:'2026-11-10',orders:1}],
  monthly:[{month:'2026-10',orders:6},{month:'2026-11',orders:3}],...changes
});

test('historical daily orders use completed UTC days while lifetime and monthly totals retain the partial snapshot day',()=>{
  const payload={...measurements(),lemonOrders:ordersSnapshot()};
  const model=measurementSeries(payload,'lemonOrders',7);
  assert.equal(model.total,2);
  assert.equal(model.priorTotal,6);
  assert.equal(model.percent,(2-6)/6*100);
  assert.equal(model.current.at(-1).day,'2026-11-09');
  assert.equal(model.current.at(-1).partial,false);
  assert.equal(model.current.some(row=>row.day==='2026-11-10'),false);
  assert.equal(measurementSeries(payload,'downloadRequests',7).total,12);
  assert.equal(measurementSeries(payload,'uniqueInstalls',7).total,3);
  const html=growthMarkup(model);
  assert.match(html,/vs\. 6 last period/);
  assert.match(html,/Completed UTC days through 2026-11-09/);
  assert.match(html,/66\.7%/);
  assert.match(html,/snapshot 2026-11-10 10:00:00 UTC/);
  assert.match(html,/not installations, downloads or unique people/);
  assert.match(html,/not a continuous sync/);
  assert.doesNotMatch(html,/today, partial|NaN|Infinity/);
  const cards=measurementCards(payload,7);
  assert.match(cards,/Orders · last 7 completed UTC days<\/dt><dd>2<\/dd>/);
  assert.match(cards,/Orders in November \(snapshot\)<\/dt><dd>3<\/dd>/);
  assert.match(cards,/measurement-number">9<\/strong><p class="measurement-number-label">orders in imported lifetime history/);
});

test('snapshot bounds distinguish recorded zeros from unknown dates before and after the import',()=>{
  const payload={...measurements(),asOf:'2026-11-12T12:00:00Z',lemonOrders:ordersSnapshot({
    coverage:{from:'2026-11-06',through:'2026-11-10',completeThrough:'2026-11-09',complete:true,timezone:'UTC'}
  })};
  const model=measurementSeries(payload,'lemonOrders',7);
  assert.equal(model.current.find(row=>row.day==='2026-11-06').value,0);
  assert.equal(model.current.find(row=>row.day==='2026-11-05').value,null);
  assert.equal(model.current.at(-1).day,'2026-11-09');
  assert.equal(model.current.at(-1).value,2);
  assert.equal(model.current.some(row=>row.day>'2026-11-09'),false,'partial export and post-snapshot dates are excluded, not zero');
  assert.equal(model.previous.every(row=>row.value===null),true);
  assert.equal(model.total,2);
  assert.equal(model.priorTotal,null);
  assert.match(measurementCards(payload,7),/Orders · last 7 completed UTC days \(partial coverage\)<\/dt><dd>2<\/dd>/);
  assert.match(growthMarkup(model),/Completed UTC days through 2026-11-09/);
  payload.asOf='2026-12-12T12:00:00Z';
  assert.equal(measurementSeries(payload,'lemonOrders',7).total,2,'the historical completed-day window stays anchored to the snapshot, not the live date');
});

test('completed thirty-day order windows compare only when both windows fall inside complete export coverage',()=>{
  const payload={...measurements(),lemonOrders:ordersSnapshot({totalOrders:14,
    daily:[{date:'2026-09-30',orders:2},{date:'2026-10-10',orders:3},{date:'2026-10-31',orders:6},{date:'2026-11-09',orders:2},{date:'2026-11-10',orders:1}],
    monthly:[{month:'2026-09',orders:2},{month:'2026-10',orders:9},{month:'2026-11',orders:3}]
  })};
  const model=measurementSeries(payload,'lemonOrders',30);
  assert.equal(model.current[0].day,'2026-10-11');assert.equal(model.current.at(-1).day,'2026-11-09');
  assert.equal(model.previous[0].day,'2026-09-11');assert.equal(model.previous.at(-1).day,'2026-10-10');
  assert.equal(model.total,8);assert.equal(model.priorTotal,5);assert.equal(model.percent,60);
  assert.match(growthMarkup(model),/60%/);
  payload.lemonOrders.coverage.from='2026-09-12';
  const incomplete=measurementSeries(payload,'lemonOrders',30);
  assert.equal(incomplete.priorTotal,null);assert.equal(incomplete.percent,null);
  assert.equal(incomplete.previous[0].value,null);
  assert.doesNotMatch(growthMarkup(incomplete),/60%/);
});

test('fully covered order windows with a zero baseline are not mislabeled as partial snapshots',()=>{
  const payload={...measurements(),lemonOrders:ordersSnapshot({totalOrders:2,daily:[{date:'2026-11-09',orders:2}],monthly:[{month:'2026-11',orders:2}]})};
  const model=measurementSeries(payload,'lemonOrders',7);
  assert.equal(model.currentComplete,true);assert.equal(model.priorTotal,0);assert.equal(model.percent,null);
  const html=growthMarkup(model);
  assert.match(html,/First recorded orders/);
  assert.doesNotMatch(html,/Partial snapshot · no growth rate|NaN|Infinity|100%/);
  payload.lemonOrders=ordersSnapshot({totalOrders:0,daily:[],monthly:[]});
  assert.match(growthMarkup(measurementSeries(payload,'lemonOrders',7)),/No change yet/);
});

test('imported monthly history reads monthly source rows and has no invented previous-period comparison',()=>{
  const payload={...measurements(),lemonOrders:ordersSnapshot()};
  const model=measurementSeries(payload,'lemonOrders','history');
  assert.equal(model.total,9);
  assert.equal(model.periodUnit,'month');
  assert.equal(model.current.find(row=>row.day==='2026-10-01').value,6);
  assert.equal(model.current.at(-1).value,3);
  assert.equal(model.current.at(-1).partial,true);
  assert.equal(model.priorTotal,null);
  assert.equal(model.previousHidden,true);
  const html=growthMarkup(model);
  assert.match(html,/View monthly numbers/);
  assert.match(html,/Nov 2026 \(partial\)/);
  assert.doesNotMatch(html,/Today · partial|Previous date|previous period<|NaN|Infinity/);
  payload.lemonOrders.daily=[{date:'2026-10-31',orders:999}];
  assert.equal(measurementSeries(payload,'lemonOrders','history').current.find(row=>row.day==='2026-10-01').value,6,'monthly history must read monthly rows directly');
  assert.throws(()=>measurementSeries(payload,'downloadRequests','history'),/7 or 30/);
});

test('order cards use imported lifetime and direct calendar-month rows, with complete previous-month coverage across a year boundary',()=>{
  const payload={...measurements(),asOf:'2027-01-02T12:00:00Z',lemonOrders:ordersSnapshot({
    snapshotAt:'2027-01-02T10:00:00Z',coverage:{from:'2026-12-01',through:'2027-01-02',completeThrough:'2027-01-01',complete:true,timezone:'UTC'},
    totalOrders:15,daily:[{date:'2026-12-31',orders:999},{date:'2027-01-02',orders:3}],monthly:[{month:'2026-12',orders:12},{month:'2027-01',orders:3}]
  })};
  const html=measurementCards(payload,7);
  assert.match(html,/measurement-number">15<\/strong><p class="measurement-number-label">orders in imported lifetime history/);
  assert.match(html,/Orders in January \(snapshot\)<\/dt><dd>3<\/dd>/);
  assert.match(html,/Orders · previous calendar month \(December 2026\)<\/dt><dd>12<\/dd>/);
  assert.doesNotMatch(html,/%/);
  payload.lemonOrders.coverage.from='2026-12-02';
  assert.match(measurementCards(payload),/Orders · previous calendar month \(December 2026\)<\/dt><dd>—<\/dd>/);
  payload.lemonOrders.coverage.from='2026-12-01';payload.lemonOrders.coverage.completeThrough='2026-12-30';
  assert.match(measurementCards(payload),/Orders · previous calendar month \(December 2026\)<\/dt><dd>—<\/dd>/);
  assert.doesNotThrow(()=>new Function('return ('+measurementCards.toString()+')')()(payload));
  assert.doesNotThrow(()=>new Function('return ('+measurementSeries.toString()+')')()(payload,'lemonOrders','history'));
});

test('missing, unavailable and malformed imports never become fake zero orders; a covered empty export is a real zero',()=>{
  for(const snapshot of [undefined,{ok:false},{ok:true,schema:1,available:false},ordersSnapshot({totalOrders:-1}),ordersSnapshot({daily:[{date:'2026-11-10',orders:-1}]})]){
    const payload={...measurements(),lemonOrders:snapshot};
    assert.equal(measurementSeries(payload,'lemonOrders',7).total,null);
    assert.equal(measurementSeries(payload,'lemonOrders','history').total,null);
    assert.match(measurementCards(payload),/measurement-number">—<\/strong><p class="measurement-number-label">orders in imported lifetime history/);
  }
  const payload={...measurements(),lemonOrders:ordersSnapshot({totalOrders:0,daily:[],monthly:[]})};
  assert.equal(measurementSeries(payload,'lemonOrders',7).total,0);
  assert.match(measurementCards(payload),/measurement-number">0<\/strong><p class="measurement-number-label">orders in imported lifetime history/);
  assert.match(measurementCards(payload),/Orders · previous calendar month \(October 2026\)<\/dt><dd>0<\/dd>/);
});

test('the continuing acquisition card can replace the order card while preserving all three live cards',()=>{
  const payload={...measurements(),lemonOrders:ordersSnapshot()};
  assert.equal((measurementCards(payload).match(/class="measurement-card"/g)||[]).length,4,'standalone callers retain the prior default');
  const html=measurementCards(payload,30,{includeOrders:false});
  assert.equal((html.match(/class="measurement-card"/g)||[]).length,3);
  assert.match(html,/Downloads/);assert.match(html,/Install registrations/);assert.match(html,/People who opted in/);
  assert.doesNotMatch(html,/Lemon Squeezy orders|orders in imported lifetime history/);
  assert.doesNotThrow(()=>new Function('return ('+measurementCards.toString()+')')()(payload,30,{includeOrders:false}));
});

test('acquisition markup marks the source switch and keeps partial estimates distinct from snapshots',()=>{
  const payload={...measurements({browserDownloadsSince:'2026-11-10T03:29:00Z'}),lemonOrders:ordersSnapshot()};
  const model=acquisitionSeries(payload,'history');
  const html=growthMarkup(model);
  assert.match(html,/<g class="growth-source-switch"><line x1="[\d.]+" x2="[\d.]+" y1="24" y2="194"\/>/);
  assert.match(html,/Direct downloads · 10 Nov/);
  assert.match(html,/partial coverage/);
  assert.doesNotMatch(html,/partial snapshot|today, partial/);
  assert.match(html,/recorded estimate/);
  assert.doesNotThrow(()=>new Function('return ('+growthMarkup.toString()+')')()(model),'serialized renderer needs no module-only helpers');
  const hostile={...model,sourceSwitch:{index:0,label:'<script>bad</script>'}};
  assert.match(growthMarkup(hostile),/&lt;script&gt;bad&lt;\/script&gt;/);
  assert.doesNotMatch(growthMarkup(hostile),/<script>/);
  assert.doesNotMatch(growthMarkup({...model,sourceSwitch:{index:999,label:'invalid'}}),/growth-source-switch/);
});

test('completed acquisition days do not label yesterday as today or override a method-change comparison',()=>{
  const payload={...measurements({browserDownloadsSince:'2026-11-10T03:29:00Z'}),asOf:'2026-11-13T12:00:00Z',lemonOrders:ordersSnapshot()};
  payload.daily.push({date:'2026-11-11',uniqueDownloadBrowsers:3},{date:'2026-11-12',uniqueDownloadBrowsers:4});
  const model=acquisitionSeries(payload,7);
  assert.equal(model.current.at(-1).day,'2026-11-12');assert.equal(model.completedDays,true);
  const html=growthMarkup(model);
  assert.match(html,/Counting method changed/);
  assert.match(html,/Completed UTC days through 2026-11-12/);
  assert.match(html,/<td>12 Nov<\/td>/);
  assert.doesNotMatch(html,/12 Nov \(partial\)|today, partial|Today is partial|Partial snapshot|%<span/);
});
