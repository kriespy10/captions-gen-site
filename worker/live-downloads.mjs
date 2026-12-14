export const LIVE_DOWNLOADS_MARKUP = `
<section id="live-downloads" class="growth-card live-downloads" aria-labelledby="live-download-title" hidden>
  <div class="live-download-header">
    <h2 id="live-download-title">Live downloads</h2>
    <button id="live-download-toggle" type="button">Pause updates</button>
  </div>
  <dl class="live-download-counts">
    <div class="live-download-today">
      <dt>Today · UTC</dt>
      <dd>
        <strong><span id="live-download-today" class="growth-sr">—</span><span id="live-download-today-digits" aria-hidden="true">—</span></strong>
        <span id="live-download-change" role="status"></span>
      </dd>
    </div>
    <div>
      <dt>This month</dt>
      <dd><strong><span id="live-download-month" class="growth-sr">—</span><span id="live-download-month-digits" aria-hidden="true">—</span></strong></dd>
    </div>
  </dl>
  <div class="live-download-footer">
    <p>Windows installer requests</p>
    <p><span id="live-download-status" role="status">Connecting…</span><time id="live-download-checked" hidden></time></p>
  </div>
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
