export const LIVE_DOWNLOADS_MARKUP = `
<section id="live-downloads" class="kpis live-downloads" aria-labelledby="live-download-title" hidden>
  <h2 id="live-download-title" class="growth-sr">Live downloads and this month</h2>
  <article class="kpi kpi-live">
    <div class="kpi-top"><span class="kpi-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19h14"/></svg></span><span class="live-pill"><i aria-hidden="true"></i><span id="live-download-status" role="status">Connecting…</span></span></div>
    <p class="kpi-label">Downloads today</p>
    <strong class="kpi-value"><span id="live-download-today" class="growth-sr">—</span><span id="live-download-today-digits" aria-hidden="true">—</span></strong>
    <p class="kpi-sub"><span id="live-download-change" role="status"></span><time id="live-download-checked" hidden></time></p>
    <button id="live-download-toggle" class="kpi-link" type="button">Pause updates</button>
  </article>
  <article class="kpi">
    <div class="kpi-top"><span class="kpi-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4m6-4v4"/></svg></span></div>
    <p class="kpi-label">Downloads this month</p>
    <strong class="kpi-value"><span id="live-download-month" class="growth-sr">—</span><span id="live-download-month-digits" aria-hidden="true">—</span></strong>
    <p class="kpi-sub">Windows installer requests</p>
  </article>
  <article class="kpi">
    <div class="kpi-top"><span class="kpi-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5z"/><path d="m4 8.5 8 4.5 8-4.5M12 13v7"/></svg></span></div>
    <p class="kpi-label">New installs this month</p>
    <strong class="kpi-value" id="kpi-installs">—</strong>
    <p class="kpi-sub" id="kpi-installs-sub">Install registrations</p>
  </article>
  <article class="kpi">
    <div class="kpi-top"><span class="kpi-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="9" r="3.2"/><path d="M3.5 19c.8-3 3-4.6 5.5-4.6s4.7 1.6 5.5 4.6"/><circle cx="17" cy="8" r="2.4"/><path d="M16 13.6c2.2 0 3.9 1.3 4.5 3.7"/></svg></span></div>
    <p class="kpi-label">Opted-in active users · month</p>
    <strong class="kpi-value" id="kpi-active">—</strong>
    <p class="kpi-sub" id="kpi-active-sub">Only people who allowed stats</p>
  </article>
</section>`;

// Serialized into the dashboard HTML, so this function owns its dependencies.
export function startLiveDownloads(token) {
  const panel = document.getElementById('live-downloads');
  if (!panel.hidden) return;

  const today = document.getElementById('live-download-today');
  const todayDigits = document.getElementById('live-download-today-digits');
  const month = document.getElementById('live-download-month');
  const monthDigits = document.getElementById('live-download-month-digits');
  const change = document.getElementById('live-download-change');
  const status = document.getElementById('live-download-status');
  const checked = document.getElementById('live-download-checked');
  const toggle = document.getElementById('live-download-toggle');
  const format = new Intl.NumberFormat('en-US');
  const interval = 10000;
  let previous = null;
  let timer;
  let pending = false;
  let paused = false;
  let signedOut = false;

  function setStatus(connection, message) {
    panel.dataset.connection = connection;
    if (status.textContent !== message) status.textContent = message;
  }

  function renderCount(label, digits, count, roll) {
    const next = format.format(count);
    const last = label.textContent;
    if (next === last) return;
    label.textContent = next;
    if (!roll) {
      digits.textContent = next;
      return;
    }

    const priorDigits = last.padStart(next.length);
    const columns = Array.from(next, (character, index) => {
      const prior = priorDigits[index];
      if (character === prior || character === ',') return character;

      const column = document.createElement('span');
      column.className = 'live-digit';
      const entering = document.createElement('span');
      entering.className = 'live-digit-in';
      entering.textContent = character;
      column.append(entering);
      if (prior >= '0' && prior <= '9') {
        const leaving = document.createElement('span');
        leaving.className = 'live-digit-out';
        leaving.textContent = prior;
        column.append(leaving);
      }
      return column;
    });
    digits.replaceChildren(...columns);
  }

  async function refresh() {
    if (pending || paused || signedOut || document.hidden) return;
    pending = true;
    try {
      const response = await fetch('/api/live-downloads', {
        headers: { authorization: 'Bearer ' + token },
        signal: AbortSignal.timeout(8000),
      });
      if (response.status === 401) {
        signedOut = true;
        toggle.hidden = true;
        setStatus('signed-out', 'Reload to sign in');
        return;
      }
      if (!response.ok) throw new Error('Download counts unavailable');
      const counts = await response.json();
      if (paused || document.hidden) return;
      const increase = previous?.date === counts.date ? counts.today - previous.today : 0;
      renderCount(today, todayDigits, counts.today, increase > 0);
      const monthIncreased = previous?.month === counts.month && counts.monthToDate > previous.monthToDate;
      renderCount(month, monthDigits, counts.monthToDate, monthIncreased);
      change.textContent = increase > 0 ? '+' + format.format(increase) + ' since last check' : '';
      checked.dateTime = counts.asOf;
      checked.textContent = 'Checked ' + counts.asOf.slice(11, 19) + ' UTC';
      checked.hidden = false;
      previous = counts;
      setStatus('live', 'Updates every 10 seconds');
    } catch {
      if (!paused && !document.hidden) setStatus('retrying', 'Reconnecting…');
    } finally {
      pending = false;
      if (!paused && !signedOut && !document.hidden) timer = setTimeout(refresh, interval);
    }
  }

  toggle.onclick = () => {
    paused = !paused;
    toggle.textContent = paused ? 'Resume updates' : 'Pause updates';
    clearTimeout(timer);
    if (paused) setStatus('paused', 'Updates paused');
    else {
      setStatus('connecting', 'Checking…');
      refresh();
    }
  };
  document.addEventListener('visibilitychange', () => {
    clearTimeout(timer);
    if (!document.hidden) refresh();
  });

  panel.hidden = false;
  refresh();
}
