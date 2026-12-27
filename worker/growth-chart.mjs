// Keep first-engine-boot signals separate from the opted-in activity sample.
// Neither source identifies verified people; install signals have no device ID.
export function audienceSummary(users, now = new Date(), activitySince = null, installSignals = {}) {
  const dayMs = 86400000;
  const date = new Date(now);
  if (!Number.isFinite(date.getTime())) throw new TypeError('Invalid summary date');
  const today = date.toISOString().slice(0, 10);
  const midnight = Date.parse(today + 'T00:00:00Z');
  const iso = (offset) => new Date(midnight + offset * dayMs).toISOString().slice(0, 10);
  const validDay = (value) => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value + 'T00:00:00Z')) && new Date(value + 'T00:00:00Z').toISOString().slice(0, 10) === value;
  const dayOf = (value) => {
    if (typeof value !== 'string') return null;
    const timestamp = Date.parse(value);
    return Number.isFinite(timestamp) ? new Date(timestamp).toISOString().slice(0, 10) : null;
  };
  const startTimestamp = typeof activitySince === 'string' ? Date.parse(activitySince) : NaN;
  const activityStartedAt = Number.isFinite(startTimestamp) && startTimestamp <= date.getTime()
    ? new Date(startTimestamp).toISOString() : null;
  const collectionSince = activityStartedAt ? activityStartedAt.slice(0, 10) : null;
  // The deployment's first day only contains part of that day's activity.
  const completeSince = activityStartedAt
    ? new Date(Math.ceil(startTimestamp / dayMs) * dayMs).toISOString().slice(0, 10) : null;
  const installDaily = {};
  for (const [day, signals] of Object.entries(installSignals || {})) {
    const count = signals && signals.install;
    if (validDay(day) && day <= today && day >= iso(-399) && Number.isSafeInteger(count) && count >= 0) {
      installDaily[day] = count;
    }
  }
  const newDaily = {};
  const activeDaily = {};
  const records = users.filter((user) => user && typeof user === 'object');
  const observedDays = records.map((user) => {
    const firstSeen = dayOf(user.firstSeen);
    if (firstSeen && firstSeen <= today) newDaily[firstSeen] = (newDaily[firstSeen] || 0) + 1;
    const days = new Set();
    for (const [day, active] of Object.entries(user.activityDays || {})) {
      if (active && validDay(day) && day <= today && day >= iso(-399)) days.add(day);
    }
    // These legacy timestamps prove activity on these dates, but cannot fill in
    // the intervening days. We preserve the positive observations, not a history.
    for (const event of ['panel_open', 'transcribe', 'captions_placed']) {
      const day = dayOf((user.first || {})[event]);
      if (day && day <= today && day >= iso(-399)) days.add(day);
    }
    for (const day of days) activeDaily[day] = (activeDaily[day] || 0) + 1;
    return days;
  });
  const countActive = (start, end, estimate = false) => observedDays.filter((days, index) => {
    if ([...days].some((day) => day >= start && day <= end)) return true;
    const lastSeen = estimate ? dayOf(records[index].lastSeen) : null;
    return lastSeen !== null && lastSeen >= start && lastSeen <= end;
  }).length;
  const windows = {};
  for (const days of [7, 30]) {
    const currentStart = iso(-(days - 1));
    const previousStart = iso(-(days * 2 - 1));
    const previousEnd = iso(-days);
    const complete = completeSince !== null && completeSince <= previousStart;
    const currentComplete = completeSince !== null && completeSince <= currentStart;
    windows[days] = {
      active: countActive(currentStart, today, !currentComplete),
      previousActive: complete ? countActive(previousStart, previousEnd) : null,
      activeComplete: currentComplete,
      currentStart, previousStart, previousEnd
    };
  }
  return {
    asOf: date.toISOString(), today, activitySince: collectionSince, activityStartedAt, activityCompleteSince: completeSince,
    total: records.length, installDaily, newDaily, activeDaily, windows,
    activeToday: countActive(today, today, completeSince === null || completeSince > today),
    activeTodayEstimated: completeSince === null || completeSince > today,
    activeYesterday: completeSince !== null && completeSince <= iso(-1) ? countActive(iso(-1), iso(-1)) : null,
    active30: windows[30].active,
    previousActive30: windows[30].previousActive,
    active30Complete: windows[30].activeComplete
  };
}

// This function is also embedded into the dashboard. Keep it self-contained.
export function growthSeries(audience, metric = 'installs', period = 30) {
  if (![7, 30].includes(Number(period))) throw new RangeError('Choose 7 or 30 days');
  if (!['installs', 'active'].includes(metric)) throw new RangeError('Unknown growth metric');
  const days = Number(period);
  const today = audience.today;
  const midnight = Date.parse(today + 'T00:00:00Z');
  if (!Number.isFinite(midnight)) throw new TypeError('Invalid audience date');
  const iso = (offset) => new Date(midnight + offset * 86400000).toISOString().slice(0, 10);
  const source = metric === 'installs' ? audience.installDaily : audience.activeDaily;
  const value = (day) => {
    if (metric === 'active') {
      if (!audience.activitySince || day < audience.activitySince) return null;
      // Today's observations are visibly partial. Once that day is in the past,
      // the deployment's incomplete first day must remain a gap forever.
      if (day !== today && (!audience.activityCompleteSince || day < audience.activityCompleteSince)) return null;
    }
    return Math.max(0, Number((source || {})[day]) || 0);
  };
  const current = Array.from({ length: days }, (_, i) => ({ day: iso(i - days + 1), value: value(iso(i - days + 1)) }));
  const previous = Array.from({ length: days }, (_, i) => ({ day: iso(i - 2 * days + 1), value: value(iso(i - 2 * days + 1)) }));
  const window = audience.windows[days];
  const sum = (points) => points.reduce((total, point) => total + (point.value || 0), 0);
  const total = metric === 'installs' ? sum(current) : window.active;
  const priorTotal = metric === 'installs' ? sum(previous) : window.previousActive;
  const percent = priorTotal !== null && priorTotal > 0 ? ((total - priorTotal) / priorTotal) * 100 : null;
  return {
    metric, period: days, current, previous, total, priorTotal, percent,
    currentComplete: metric === 'installs' || window.activeComplete,
    activitySince: audience.activitySince,
    empty: metric === 'installs' ? Object.keys(audience.installDaily || {}).length === 0 : audience.total === 0,
    asOf: audience.asOf
  };
}

// SVG and a disclosure table provide the same daily numbers without a chart library.
// This function is embedded in the dashboard, so it must remain self-contained.
export function growthMarkup(model) {
  const esc = (value) => String(value).replace(/[&<>\"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]));
  const number = (value) => value === null ? '—' : Number(value).toLocaleString('en-US');
  const label = (day) => new Date(day + 'T00:00:00Z').toLocaleDateString('en-GB', model.periodUnit === 'month'
    ? { month: 'short', year: 'numeric', timeZone: 'UTC' } : { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const name = model.name || (model.metric === 'installs' ? 'new installs' : 'active users in the stats sample');
  const unit = model.unit || (model.metric === 'installs' ? 'Installs' : 'Users (stats)');
  const chartId = model.chartId || 'measurement-chart';
  const measureLabel = model.measureLabel || (model.metric === 'installs' ? 'Recorded first app starts' : 'Users who allowed stats');
  const previousText = model.previousLabel || (model.priorTotal === null ? 'Previous period unavailable' : 'vs. ' + number(model.priorTotal) + ' last period');
  const autoTodayPartial = !model.snapshot && !model.completedDays && model.periodUnit !== 'month';
  let badge;
  if (model.waiting) badge = '<span class="growth-change growth-building">Awaiting plugin update</span>';
  else if (model.comparisonLabel) badge = '<span class="growth-change growth-building">' + esc(model.comparisonLabel) + '</span>';
  else if (model.priorTotal === null) badge = '<span class="growth-change growth-building">' + esc(model.historyLabel || 'Building activity history') + '</span>';
  else if (model.snapshot && !model.currentComplete && model.percent === null) badge = '<span class="growth-change growth-building">Partial snapshot · no growth rate</span>';
  else if (model.priorTotal === 0) badge = '<span class="growth-change growth-neutral">' + (model.total > 0 ? model.snapshot ? 'First recorded orders' : 'First recorded activity' : 'No change yet') + '</span>';
  else if (model.percent === null) badge = '<span class="growth-change growth-building">' + (model.snapshot ? 'Partial snapshot' : 'Incomplete estimate') + ' · no growth rate</span>';
  else {
    const positive = model.percent > 0;
    const negative = model.percent < 0;
    const percent = Math.abs(model.percent).toLocaleString('en-US', { maximumFractionDigits: 1 });
    badge = '<span class="growth-change ' + (positive ? 'growth-up' : negative ? 'growth-down' : 'growth-neutral') + '">' +
      (positive ? '↗ ' : negative ? '↘ ' : '') + percent + '%<span class="growth-sr"> compared with the previous period</span></span>';
  }
  const allValues = [...model.current, ...model.previous].map((point) => point.value).filter((value) => value !== null);
  const max = Math.max(1, ...allValues);
  const ceiling = max <= 4 ? Math.ceil(max) : Math.ceil(max / 4) * 4;
  const x = (index) => 12 + index * 616 / (model.period - 1);
  const y = (value) => 194 - value * 168 / ceiling;
  const pointPath = (points) => {
    let open = false;
    return points.map((point, index) => {
      if (point.value === null) { open = false; return ''; }
      const command = (open ? 'L' : 'M') + x(index).toFixed(2) + ' ' + y(point.value).toFixed(2);
      open = true;
      return command;
    }).join(' ');
  };
  const currentPath = pointPath(model.current);
  // Soft fill under each unbroken run of the current line.
  const areaPath = (() => {
    const runs = []; let run = [];
    model.current.forEach((point, index) => { if (point.value === null) { if (run.length) runs.push(run); run = []; } else run.push(index); });
    if (run.length) runs.push(run);
    return runs.filter((r) => r.length > 1).map((r) => 'M' + x(r[0]).toFixed(2) + ' 194 ' + r.map((index) => 'L' + x(index).toFixed(2) + ' ' + y(model.current[index].value).toFixed(2)).join(' ') + ' L' + x(r[r.length - 1]).toFixed(2) + ' 194 Z').join(' ');
  })();
  const previousPath = pointPath(model.previous);
  const hasCurrent = model.current.some((point) => point.value !== null);
  const hasPrevious = model.previous.some((point) => point.value !== null);
  const line = (path, className) => path ? '<path d="' + path + '" class="' + className + '"/>' : '';
  const lastPoint = model.current.reduce((last, point, index) => point.value === null ? last : index, -1);
  // Every recorded point gets a visible dot and a hover tooltip with the exact number.
  const step = model.period > 1 ? 616 / (model.period - 1) : 616;
  const pointNote = (point, index) => point.partial ? ' (' + (model.partialPointLabel || (model.snapshot ? 'partial snapshot' : 'partial')) + ')' : autoTodayPartial && index === model.period - 1 ? ' (today, partial)' : '';
  const dots = model.current.map((point, index) => {
    if (point.value === null) return '';
    const cx = x(index), cy = y(point.value);
    const head = label(point.day) + pointNote(point, index);
    const main = number(point.value) + ' ' + name;
    const prior = model.previousHidden || !model.previous[index] || model.previous[index].value === null ? '' : 'Previous: ' + number(model.previous[index].value) + ' (' + label(model.previous[index].day) + ')';
    // Change against the same day in the previous period (or the month before in the monthly view).
    const before = model.previousHidden ? (model.periodUnit === 'month' && index > 0 ? model.current[index - 1] : null) : model.previous[index];
    let delta = '', deltaClass = 'growth-tip-flat';
    if (before && before.value !== null) {
      const diff = point.value - before.value;
      const pct = before.value > 0 ? ' (' + (diff > 0 ? '+' : diff < 0 ? '−' : '') + Math.abs(diff / before.value * 100).toLocaleString('en-US', { maximumFractionDigits: 1 }) + '%)' : '';
      delta = (diff > 0 ? '▲ +' : diff < 0 ? '▼ −' : '') + (diff === 0 ? 'No change' : number(Math.abs(diff))) + pct + ' vs ' + label(before.day) + ' (' + number(before.value) + ')';
      deltaClass = diff > 0 ? 'growth-tip-up' : diff < 0 ? 'growth-tip-down' : 'growth-tip-flat';
    }
    const lines = [delta || prior].filter(Boolean);
    const width = Math.max(head.length * 5.6, main.length * 6.4, delta.length * 5.9, prior.length * 5.6) + 20;
    const height = 42 + lines.length * 16;
    const tipX = Math.min(Math.max(cx - width / 2, 0), 640 - width);
    const tipY = cy - height - 12 < 0 ? cy + 12 : cy - height - 12;
    return '<g class="growth-point" tabindex="0"><rect class="growth-hit" x="' + Math.max(0, cx - step / 2).toFixed(2) + '" y="0" width="' + Math.max(step, 8).toFixed(2) + '" height="194"/>' +
      '<line class="growth-guide" x1="' + cx.toFixed(2) + '" x2="' + cx.toFixed(2) + '" y1="26" y2="194"/>' +
      '<circle class="growth-dot-hover" cx="' + cx.toFixed(2) + '" cy="' + cy.toFixed(2) + '" r="5.5"/>' +
      '<g class="growth-tip" transform="translate(' + tipX.toFixed(2) + ' ' + tipY.toFixed(2) + ')"><rect width="' + width.toFixed(0) + '" height="' + height + '" rx="8"/>' +
      '<text class="growth-tip-head" x="10" y="17">' + esc(head) + '</text><text class="growth-tip-value" x="10" y="34">' + esc(main) + '</text>' +
      (delta ? '<text class="' + deltaClass + '" x="10" y="51">' + esc(delta) + '</text>' : '') +
      (!delta && prior ? '<text class="growth-tip-head" x="10" y="51">' + esc(prior) + '</text>' : '') + '</g></g>';
  }).join('');
  const dotLayer = model.current.map((point, index) => point.value === null ? '' : '<circle class="growth-dot' + (index === lastPoint ? ' growth-dot-endpoint' : '') + '" cx="' + x(index).toFixed(2) + '" cy="' + y(point.value).toFixed(2) + '" r="3"><title>' + esc(label(point.day) + pointNote(point, index) + ': ' + number(point.value) + ' ' + name) + '</title></circle>').join('');
  // Date labels under the chart: every point for short ranges, about seven otherwise.
  const tickEvery = model.period <= 12 ? 1 : Math.ceil(model.period / 7);
  const ticks = model.current.map((point, index) => (index % tickEvery === 0 && (model.period - 1 - index >= tickEvery / 2 || index === model.period - 1)) || index === model.period - 1
    ? '<text class="growth-tick" x="' + x(index).toFixed(2) + '" y="214" text-anchor="' + (index === 0 ? 'start' : index === model.period - 1 ? 'end' : 'middle') + '">' + esc(label(point.day)) + '</text>' : '').join('');
  const sourceSwitch = model.sourceSwitch;
  const switchMarker = sourceSwitch && Number.isInteger(sourceSwitch.index) && sourceSwitch.index >= 0 && sourceSwitch.index < model.current.length
    ? '<g class="growth-source-switch"><line x1="' + x(sourceSwitch.index).toFixed(2) + '" x2="' + x(sourceSwitch.index).toFixed(2) + '" y1="24" y2="194"/><text x="' + Math.min(560,x(sourceSwitch.index)+(sourceSwitch.index > (model.period-1)/2 ? -6 : 6)).toFixed(2) + '" y="17" text-anchor="' + (sourceSwitch.index > (model.period-1)/2 ? 'end' : 'start') + '">' + esc(sourceSwitch.label) + '</text></g>' : '';
  const range = label(model.current[0].day) + ' – ' + label(model.current[model.period - 1].day);
  const previousRange = label(model.previous[0].day) + ' – ' + label(model.previous[model.period - 1].day);
  const summary = number(model.total) + ' ' + name + ' from ' + range + '. ' + previousText + '. ' + (model.summarySuffix || (model.completedDays ? 'Completed UTC days. Dates are UTC.' : model.periodUnit === 'month' ? 'This month is partial. Dates are UTC.' : 'Today is partial. Dates are UTC.'));
  let message = '';
  if (model.coverageMessage) message = model.coverageMessage;
  else if (model.empty) message = model.metric === 'installs' ? 'Your first recorded app starts will appear here.' : 'Activity from users who allowed stats will appear here.';
  else if (model.metric === 'active' && !model.currentComplete) message = 'Activity history is being collected. The total is estimated from last activity; unrecorded chart days are left blank.';
  else if (model.total === 0) message = model.metric === 'installs' ? 'No first app starts recorded in this period.' : 'No recorded activity in this period.';
  else if (model.metric === 'installs') message = 'First app starts, counted when the engine runs for the first time.';
  const tableValue = (point) => point.value === null
    ? point.observed > 0 ? 'Incomplete (' + number(point.observed) + ' recorded)' : 'Not recorded'
    : number(point.value);
  const rows = model.current.map((point, index) => '<tr><td>' + esc(label(point.day)) + (point.partial || (autoTodayPartial && index === model.period - 1) ? ' (partial)' : '') + '</td><td>' + tableValue(point) + '</td>' + (model.previousHidden ? '' : '<td>' + esc(label(model.previous[index].day)) + '</td><td>' + tableValue(model.previous[index]) + '</td>') + '</tr>').join('');
  return '<div class="growth-numbers" aria-live="polite"><div><div class="growth-value">' + number(model.total) +
    (model.currentComplete || model.total === null ? '' : '<span class="growth-partial">' + esc(model.partialLabel || 'estimated') + '</span>') + '</div><p class="growth-measure">' + measureLabel + '</p><p class="growth-versus">' + esc(previousText) + '</p></div>' + badge + '</div>' +
    '<div class="growth-chart"><svg viewBox="0 0 640 222" role="img" aria-labelledby="' + esc(chartId) + '-title ' + esc(chartId) + '-description">' +
    '<title id="' + esc(chartId) + '-title">' + esc(model.title || (model.metric === 'installs' ? 'New installs by day' : 'Observed active users by day (stats sample)')) + '</title><desc id="' + esc(chartId) + '-description">' + esc(summary) + '</desc>' +
    [0, 0.5, 1].map((fraction) => '<line class="growth-grid" x1="12" x2="628" y1="' + y(ceiling * fraction) + '" y2="' + y(ceiling * fraction) + '"/><text class="growth-axis-number" x="628" y="' + (y(ceiling * fraction) - 7) + '" text-anchor="end">' + number(ceiling * fraction) + '</text>').join('') +
    '<defs><linearGradient id="' + esc(chartId) + '-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" class="growth-fill-top"/><stop offset="1" class="growth-fill-bottom"/></linearGradient></defs>' + (areaPath ? '<path d="' + areaPath + '" class="growth-area" fill="url(#' + esc(chartId) + '-fill)"/>' : '') +
    line(previousPath, 'growth-line growth-line-previous') + line(currentPath, 'growth-line growth-line-current') + ticks + switchMarker + dotLayer + dots +
    '</svg></div><div class="growth-dates"><span>' + esc(label(model.current[0].day)) + '</span><span>' + esc(model.endLabel || 'Today · partial · UTC') + '</span></div>' +
    '<div class="growth-legend"><span><i class="growth-key growth-key-current"></i>' + esc(range) + '</span>' + (model.previousHidden ? '' : '<span><i class="growth-key growth-key-previous"></i>' + esc(previousRange) + (hasPrevious ? '' : ' · not recorded') + '</span>') + '</div>' +
    (message ? '<p class="growth-message">' + esc(message) + '</p>' : '') +
    (!hasCurrent ? '<p class="growth-message">' + esc(model.noDataMessage || 'The daily line starts when activity recording begins.') + '</p>' : '') +
    '<details class="growth-data"><summary>View ' + (model.periodUnit === 'month' ? 'monthly' : 'daily') + ' numbers</summary><div class="growth-table-wrap"><table><caption>' + esc(model.tableCaption || 'Current and previous ' + model.period + '-day periods. All dates UTC.') + '</caption><thead><tr><th scope="col">' + (model.periodUnit === 'month' ? 'Month' : 'Current date') + '</th><th scope="col">' + unit + '</th>' + (model.previousHidden ? '' : '<th scope="col">Previous date</th><th scope="col">' + unit + '</th>') + '</tr></thead><tbody>' + rows + '</tbody></table></div></details>';
}


// New measurements begin at their own coverage timestamp. Legacy counters are
// deliberately not used to backfill download, receipt or session history.
export function measurementSeries(payload, metric = 'downloadRequests', period = 30) {
  if (metric === 'lemonOrders') {
    if (period !== 'history' && ![7, 30].includes(Number(period))) throw new RangeError('Choose 7 or 30 days, or imported history');
    const now = new Date(payload.asOf);
    if (!Number.isFinite(now.getTime())) throw new TypeError('Invalid measurement date');
    const imported = payload.lemonOrders || {};
    const coverage = imported.coverage || {};
    const validDay = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
      Number.isFinite(Date.parse(value + 'T00:00:00Z')) && new Date(value + 'T00:00:00Z').toISOString().slice(0,10) === value;
    const validCount = value => Number.isSafeInteger(value) && value >= 0;
    const known = imported.ok === true && imported.available === true && imported.schema === 1 && coverage.complete === true &&
      validDay(coverage.from) && validDay(coverage.through) && coverage.from <= coverage.through &&
      Number.isFinite(Date.parse(imported.snapshotAt)) && validCount(imported.totalOrders) && Array.isArray(imported.daily) && Array.isArray(imported.monthly) &&
      imported.daily.every(row => row && validDay(row.date) && validCount(row.orders)) &&
      imported.monthly.every(row => row && /^\d{4}-(0[1-9]|1[0-2])$/.test(row.month) && validCount(row.orders));
    const completeThrough = known && validDay(coverage.completeThrough) && coverage.completeThrough <= coverage.through ? coverage.completeThrough : null;
    const today = now.toISOString().slice(0,10);
    const endDay = known ? completeThrough || coverage.through : today;
    const midnight = Date.parse(endDay + 'T00:00:00Z');
    const iso = offset => new Date(midnight + offset * 86400000).toISOString().slice(0,10);
    const daily = new Map((known ? imported.daily : []).map(row => [row.date, row.orders]));
    const point = day => {
      const covered = known && day >= coverage.from && day <= coverage.through;
      const count = daily.get(day);
      const observed = covered ? validCount(count) ? count : count === undefined ? 0 : null : null;
      return { day, value: observed, observed, partial: covered && (!completeThrough || day > completeThrough) };
    };
    const days = period === 'history' ? 30 : Number(period);
    let current = Array.from({length:days},(_,index) => point(iso(index-days+1)));
    let previous = Array.from({length:days},(_,index) => point(iso(index-2*days+1)));
    const sum = points => points.some(item => item.observed !== null)
      ? points.reduce((total,item) => total + (item.observed || 0),0) : null;
    let total = sum(current);
    let currentComplete = current.every(item => item.value !== null && !item.partial);
    let priorTotal = previous.every(item => item.value !== null && !item.partial) ? sum(previous) : null;
    let count = days;
    if (period === 'history') {
      const start = known ? new Date(coverage.from + 'T00:00:00Z') : now;
      const end = known ? new Date(coverage.through + 'T00:00:00Z') : now;
      count = Math.max(2,(end.getUTCFullYear()-start.getUTCFullYear())*12+end.getUTCMonth()-start.getUTCMonth()+1);
      const monthly = new Map((known ? imported.monthly : []).map(row => [row.month,row.orders]));
      const month = offset => new Date(Date.UTC(end.getUTCFullYear(),end.getUTCMonth()+offset,1)).toISOString().slice(0,10);
      current = Array.from({length:count},(_,index) => {
        const day = month(index-count+1), key = day.slice(0,7);
        const last = new Date(Date.UTC(Number(key.slice(0,4)),Number(key.slice(5,7)),0)).toISOString().slice(0,10);
        const covered = known && day <= coverage.through && last >= coverage.from;
        const value = monthly.get(key);
        const observed = covered ? validCount(value) ? value : value === undefined ? 0 : null : null;
        return {day,value:observed,observed,partial:covered && (day < coverage.from || !completeThrough || last > completeThrough)};
      });
      previous = Array.from({length:count},(_,index) => ({day:month(index-2*count+1),value:null,observed:null}));
      total = known ? imported.totalOrders : null;
      priorTotal = null;
      currentComplete = false;
    }
    const snapshot = known ? new Date(imported.snapshotAt).toISOString().replace('T',' ').replace(/\.\d{3}Z$/,' UTC') : null;
    const message = known
      ? 'Historical import · snapshot ' + snapshot + '. Distinct Lemon Squeezy checkouts, not installations, downloads or unique people. This is not a continuous sync. ' +
        (period !== 'history' && completeThrough ? 'Completed UTC days through ' + completeThrough + '; the partial export day is excluded. ' : 'The snapshot cutoff is partial. ') +
        'Dates outside ' + coverage.from + ' to ' + coverage.through + ' are unknown.'
      : imported.ok === true && imported.available === false ? 'No Lemon Squeezy order snapshot has been imported yet. No zero counts have been substituted.'
      : 'Lemon Squeezy order history is temporarily unavailable. No zero counts have been substituted.';
    return {metric,period:count,current,previous,total,priorTotal,currentComplete,waiting:false,snapshot:true,
      percent:currentComplete && priorTotal > 0 ? (total-priorTotal)/priorTotal*100 : null,
      partialLabel:'snapshot',empty:total===0,asOf:now.toISOString(),name:'Lemon Squeezy orders',unit:'Orders',
      measureLabel:period !== 'history' && completeThrough ? 'Distinct checkouts · completed UTC days' : 'Distinct checkouts in the imported snapshot',title:period === 'history' ? 'Imported Lemon Squeezy orders by month' : 'Imported Lemon Squeezy orders by day',
      historyLabel:'Historical snapshot',coverageMessage:message,noDataMessage:'No imported order counts cover this period.',
      periodUnit:period === 'history' ? 'month' : 'day',previousHidden:period === 'history',
      previousLabel:period === 'history' ? 'Imported lifetime history · snapshot only' : null,
      tableCaption:period === 'history' ? 'Imported calendar-month orders. Partial boundary months are marked. All dates UTC.' : completeThrough ? 'Current and previous ' + days + '-day periods ending ' + completeThrough + '. Completed UTC days only; the partial export day is excluded.' : null,
      summarySuffix:period !== 'history' && completeThrough ? 'Completed UTC days ending ' + completeThrough + '. Historical snapshot only.' : 'Historical snapshot only. The cutoff is partial. Dates are UTC.',
      endLabel:period === 'history' ? 'Snapshot month · partial · UTC' : completeThrough ? 'Completed UTC days through ' + completeThrough : known ? 'Snapshot day · partial · UTC' : 'Snapshot coverage unavailable'};
  }
  const config = {
    downloadRequests: { since: 'downloadsSince', name: 'download requests', unit: 'Requests', label: 'Tracked download requests', title: 'Download requests by day' },
    uniqueInstalls: { since: 'installsSince', name: 'install registrations', unit: 'Registrations', label: 'First starts from the updated plugin', title: 'New install registrations by day' },
    // A session count is never a count of people: label it as times opened.
    sessionCount: { since: 'sessionsSince', name: 'times opened (opt-in only)', unit: 'Times opened', label: 'Times opened (opt-in only)', title: 'Times opened by day (opt-in only)' },
    // One anonymous check per computer per UTC day from 1.1.22; no ID stored.
    dailyUsers: { since: 'dailyUsersSince', name: 'daily users', unit: 'Users', label: 'Average daily users · completed days', title: 'Daily users' }
  }[metric];
  if (!config) throw new RangeError('Unknown measurement metric');
  if (![7, 30].includes(Number(period))) throw new RangeError('Choose 7 or 30 days');
  const days = Number(period);
  const now = new Date(payload.asOf);
  if (!Number.isFinite(now.getTime())) throw new TypeError('Invalid measurement date');
  const today = now.toISOString().slice(0, 10);
  const midnight = Date.parse(today + 'T00:00:00Z');
  const iso = (offset) => new Date(midnight + offset * 86400000).toISOString().slice(0, 10);
  const coverage = payload.coverage || {};
  const waiting = !['downloadRequests', 'dailyUsers'].includes(metric) && coverage.clientUpdateRequired === true;
  const rawSince = coverage[config.since];
  const timestamp = typeof rawSince === 'string' ? Date.parse(rawSince) : NaN;
  const hasCoverage = !waiting && Number.isFinite(timestamp) && timestamp <= now.getTime();
  const startDay = hasCoverage ? new Date(timestamp).toISOString().slice(0, 10) : null;
  const completeSince = hasCoverage ? new Date(Math.ceil(timestamp / 86400000) * 86400000).toISOString().slice(0, 10) : null;
  const rows = new Map((Array.isArray(payload.daily) ? payload.daily : []).map(row => [row.date, row]));
  const observed = (day) => {
    if (!hasCoverage) return null;
    const row = rows.get(day);
    if (day < startDay && !row) return null;
    const value = row && row[metric];
    return Number.isSafeInteger(value) && value >= 0 ? value : 0;
  };
  const value = (day) => !hasCoverage || day < startDay || (day !== today && completeSince && day < completeSince) ? null : observed(day);
  const point = (day) => ({ day, value: value(day), observed: observed(day) });
  const current = Array.from({ length: days }, (_, i) => point(iso(i - days + 1)));
  const previous = Array.from({ length: days }, (_, i) => point(iso(i - 2 * days + 1)));
  const recordedTotal = (points) => points.reduce((total, point) => total + (observed(point.day) || 0), 0);
  // Daily users per day cannot be summed into people: the headline number is
  // the average over completed days instead (today is partial and left out).
  const average = (points) => {
    const days = points.filter(point => point.value !== null && point.day !== today);
    return days.length ? Math.round(days.reduce((sum, point) => sum + point.value, 0) / days.length * 10) / 10 : null;
  };
  const users = metric === 'dailyUsers';
  const total = !hasCoverage ? null : users ? average(current) : recordedTotal(current);
  const priorTotal = hasCoverage && completeSince <= previous[0].day ? users ? average(previous) : recordedTotal(previous) : null;
  const currentComplete = hasCoverage && completeSince <= current[0].day;
  const usersNote = 'Computers on Captions Gen 1.1.22 or newer that opened the panel that day. Starts low and grows as people update. No ID is stored.';
  const formatDate = (date) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const coverageMessage = payload.measurementsUnavailable ? 'Live measurements are temporarily unavailable. No zero counts have been substituted.' : waiting
    ? 'Awaiting the plugin update that sends these measurements. Earlier activity cannot be reconstructed.'
    : users && !hasCoverage ? usersNote + ' Nothing recorded yet.'
    : !hasCoverage ? 'No measurements recorded yet. Recording starts with the new download route; earlier history is unavailable.'
    : !currentComplete ? (users ? usersNote + ' ' : '') + 'Recorded since ' + formatDate(rawSince) + '. Earlier activity is unavailable; incomplete past days stay blank on the chart.'
    : users ? usersNote
    : metric === 'downloadRequests' ? 'Requests can include repeats. Browser estimates are shown separately below; a request does not confirm a completed transfer.'
    : metric === 'uniqueInstalls' ? 'Counted once while the saved app data remains. This counts installations, not verified people.'
    : 'How often the panel was opened by people who allowed stats. Not a count of people, and not your total audience.';
  return {
    metric, period: days, current, previous, total, priorTotal,
    percent: priorTotal !== null && priorTotal > 0 ? ((total - priorTotal) / priorTotal) * 100 : null,
    currentComplete, partialLabel: users ? 'average so far' : 'recorded', waiting, empty: hasCoverage && total === 0,
    asOf: now.toISOString(), name: config.name, unit: config.unit, measureLabel: config.label,
    title: config.title, historyLabel: 'Building measurement history', coverageMessage
  };
}

// Daily and calendar-month distincts come straight from separate API aggregates.
// In particular, monthly browser estimates and MAU must never sum daily uniques.
export function measurementCards(payload, period = 30, {includeOrders = true} = {}) {
  const esc = (value) => String(value).replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]));
  const coverage = payload.coverage || {};
  const now = new Date(payload.asOf);
  const today = now.toISOString().slice(0, 10);
  const month = today.slice(0, 7);
  const currentDay = (payload.daily || []).find(row => row.date === today) || {};
  const currentMonth = (payload.monthly || []).find(row => row.month === month) || {};
  const monthName = now.toLocaleDateString('en-GB', { month: 'long', timeZone: 'UTC' });
  const yesterdayStart = Date.parse(today + 'T00:00:00Z') - 86400000;
  const yesterday = new Date(yesterdayStart).toISOString().slice(0,10);
  const previousDay = (payload.daily || []).find(row => row.date === yesterday) || {};
  const previousMonthStart = Date.UTC(now.getUTCFullYear(),now.getUTCMonth()-1,1);
  const previousMonthDate = new Date(previousMonthStart);
  const previousMonth = (payload.monthly || []).find(row => row.month === previousMonthDate.toISOString().slice(0,7)) || {};
  const previousMonthName = previousMonthDate.toLocaleDateString('en-GB', { month:'long',year:'numeric',timeZone:'UTC' });
  const valid = (value) => Number.isSafeInteger(value) && value >= 0;
  const hasCoverage = (key) => typeof coverage[key] === 'string' && Number.isFinite(Date.parse(coverage[key])) && Date.parse(coverage[key]) <= now.getTime();
  const count = (row, field, known) => !known || row[field] === null ? '—' : (valid(row[field]) ? row[field] : 0).toLocaleString('en-US');
  const downloadsKnown = hasCoverage('downloadsSince');
  const browsersKnown = coverage.browserCountingEnabled === true && hasCoverage('browserDownloadsSince');
  const waiting = coverage.clientUpdateRequired === true;
  const installsKnown = !waiting && hasCoverage('installsSince');
  const sessionsKnown = !waiting && hasCoverage('sessionsSince');
  const priorKnown = (key,known,start) => known && Date.parse(coverage[key]) <= start;
  const history = (key, known, isClient) => {
    if (payload.measurementsUnavailable) return 'Temporarily unavailable';
    if (isClient && waiting) return 'Awaiting plugin update';
    if (!known) return 'Not recorded yet';
    return 'Since ' + new Date(coverage[key]).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  };
  const pair = (label, value) => '<div class="measurement-pair"><dt>' + esc(label) + '</dt><dd>' + esc(value) + '</dd></div>';
  const card = (step, title, value, label, rows, note, state) => '<section class="measurement-card" aria-labelledby="measurement-title-' + step + '"><div class="measurement-card-heading"><span>' + step + '</span><h3 id="measurement-title-' + step + '">' + title + '</h3></div><strong class="measurement-number">' + value + '</strong><p class="measurement-number-label">' + label + '</p><dl>' + rows + '</dl><p class="measurement-state">' + esc(state) + '</p><p class="measurement-note">' + note + '</p></section>';
  const downloadRows = pair('Requests today', count(currentDay, 'downloadRequests', downloadsKnown)) +
    pair('Browser estimate today', count(currentDay, 'uniqueDownloadBrowsers', browsersKnown)) +
    pair('Browser estimate in ' + monthName, count(currentMonth, 'uniqueDownloadBrowsers', browsersKnown)) +
    pair('Browser estimate · previous calendar month (' + previousMonthName + ')',
      count(previousMonth,'uniqueDownloadBrowsers',priorKnown('browserDownloadsSince',browsersKnown,previousMonthStart)));
  const installRows = pair('Registrations today', count(currentDay, 'uniqueInstalls', installsKnown)) +
    pair('Registrations · previous calendar month (' + previousMonthName + ')',
      count(previousMonth,'uniqueInstalls',priorKnown('installsSince',installsKnown,previousMonthStart)));
  const sessionRows = pair('Active today', count(currentDay, 'activeDevices', sessionsKnown)) +
    pair('Active yesterday',count(previousDay,'activeDevices',priorKnown('sessionsSince',sessionsKnown,yesterdayStart))) +
    pair('Times opened today (opt-in only)', count(currentDay, 'sessionCount', sessionsKnown)) +
    pair('Times opened in ' + monthName + ' (opt-in only)', count(currentMonth, 'sessionCount', sessionsKnown)) +
    pair('People who opted in · previous calendar month (' + previousMonthName + ')',
      count(previousMonth,'activeDevices',priorKnown('sessionsSince',sessionsKnown,previousMonthStart)));
  const orders = payload.lemonOrders || {}, orderCoverage = orders.coverage || {};
  const dayValid = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value + 'T00:00:00Z')) && new Date(value + 'T00:00:00Z').toISOString().slice(0,10) === value;
  const ordersKnown = orders.ok === true && orders.available === true && orders.schema === 1 && orderCoverage.complete === true &&
    dayValid(orderCoverage.from) && dayValid(orderCoverage.through) && orderCoverage.from <= orderCoverage.through &&
    Number.isFinite(Date.parse(orders.snapshotAt)) && valid(orders.totalOrders) && Array.isArray(orders.daily) && Array.isArray(orders.monthly) &&
    orders.daily.every(row => row && dayValid(row.date) && valid(row.orders)) &&
    orders.monthly.every(row => row && /^\d{4}-(0[1-9]|1[0-2])$/.test(row.month) && valid(row.orders));
  const orderMonths = new Map((ordersKnown ? orders.monthly : []).map(row => [row.month,row.orders]));
  const monthStart = month + '-01';
  const priorMonth = previousMonthDate.toISOString().slice(0,7);
  const priorMonthEnd = new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),0)).toISOString().slice(0,10);
  const priorOrdersKnown = ordersKnown && dayValid(orderCoverage.completeThrough) && orderCoverage.completeThrough <= orderCoverage.through && orderCoverage.from <= priorMonth + '-01' && orderCoverage.completeThrough >= priorMonthEnd;
  const currentOrdersKnown = ordersKnown && orderCoverage.from <= today && orderCoverage.through >= monthStart;
  const orderNumber = (value,known) => known && valid(value) ? value.toLocaleString('en-US') : '—';
  const days = period === 'history' ? null : Number(period) === 7 ? 7 : 30;
  const orderCompleteThrough = ordersKnown && dayValid(orderCoverage.completeThrough) && orderCoverage.completeThrough <= orderCoverage.through ? orderCoverage.completeThrough : null;
  const periodEnd = orderCompleteThrough || (ordersKnown ? orderCoverage.through : today);
  const start = days ? new Date(Date.parse(periodEnd + 'T00:00:00Z')-(days-1)*86400000).toISOString().slice(0,10) : null;
  const periodKnown = ordersKnown && (days === null || start <= orderCoverage.through && periodEnd >= orderCoverage.from);
  const periodComplete = periodKnown && (days === null || orderCompleteThrough && start >= orderCoverage.from && periodEnd <= orderCompleteThrough);
  const periodOrders = days === null ? orders.totalOrders : (ordersKnown ? orders.daily : [])
    .filter(row => row.date >= start && row.date <= periodEnd && row.date >= orderCoverage.from && row.date <= orderCoverage.through && valid(row.orders))
    .reduce((sum,row) => sum+row.orders,0);
  const orderRows = pair(days === null ? 'Imported history' : 'Orders · last ' + days + (orderCompleteThrough ? ' completed UTC days' : ' days (partial snapshot)') + (periodKnown && !periodComplete ? ' (partial coverage)' : ''),orderNumber(periodOrders,periodKnown)) +
    (days !== null && orderCompleteThrough ? pair('Completed-day window ends',orderCompleteThrough) : '') +
    pair('Orders in ' + monthName + ' (snapshot)',orderNumber(orderMonths.get(month) ?? 0,currentOrdersKnown)) +
    pair('Orders · previous calendar month (' + previousMonthName + ')',orderNumber(orderMonths.get(priorMonth) ?? 0,priorOrdersKnown));
  const orderState = ordersKnown ? 'Historical import · snapshot ' + new Date(orders.snapshotAt).toISOString().replace('T',' ').replace(/\.\d{3}Z$/,' UTC')
    : orders.ok === true && orders.available === false ? 'No order import yet' : 'Order history temporarily unavailable';
  return card('01', 'Downloads', count(currentMonth, 'downloadRequests', downloadsKnown), 'requests in ' + esc(monthName), downloadRows,
      'Browser estimates use date flags, not identities. Calendar-month estimates are counted separately from daily estimates.',
      history('downloadsSince', downloadsKnown, false) + (browsersKnown ? '' : ' · browser estimates ' + (coverage.browserCountingEnabled ? 'not recorded yet' : 'not enabled'))) +
    card('02', 'Install registrations', count(currentMonth, 'uniqueInstalls', installsKnown), 'new registrations in ' + esc(monthName), installRows,
      'Counted once while saved app data remains. A normal reinstall keeps the counted marker; clearing app data can create another. Not a count of people.',
      history('installsSince', installsKnown, true)) +
    card('03', 'People who opted in', count(currentMonth, 'activeDevices', sessionsKnown), 'active users in ' + esc(monthName) + ' who allowed stats', sessionRows,
      'Only people who allowed stats. Each computer counts once per day and once per calendar month. Times opened counts panel opens, not people.',
      history('sessionsSince', sessionsKnown, true)) +
    (includeOrders ? card('04', 'Lemon Squeezy orders', orderNumber(orders.totalOrders,ordersKnown), 'orders in imported lifetime history',orderRows,
      'Distinct checkouts, not installations, downloads or unique people. Historical snapshot only; no continuous sync. The snapshot day/month is partial.',orderState) : '') +
    '<p class="measurement-method" style="grid-column:1/-1">This month is partial; previous month is a full calendar month. Today is partial; yesterday is a full UTC day.</p>';
}
