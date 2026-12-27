// Dashboard pieces for the 1.1.22 measurements: the "Users today" hero and the
// Features section. Both are serialized into the /funnel page with toString(),
// so each function must stay self-contained (no outside helpers or imports).

// Users today (anonymous daily check) beside People who opted in (measured
// sessions). The note is always visible: these two numbers are easy to misread.
export function usersHeroMarkup(payload) {
  const esc = (value) => String(value).replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]));
  const valid = (value) => typeof value === 'number' && Number.isFinite(value) && value >= 0;
  const fmt = (value) => valid(value) ? value.toLocaleString('en-US', { maximumFractionDigits: 1 }) : '—';
  const users = payload && payload.dailyUsers;
  const today = String(payload && payload.asOf || '').slice(0, 10), month = today.slice(0, 7);
  const day = (payload && payload.daily || []).find(row => row.date === today) || {};
  const monthRow = (payload && payload.monthly || []).find(row => row.month === month) || {};
  const coverage = payload && payload.coverage || {};
  const sessionsKnown = !payload.measurementsUnavailable && coverage.clientUpdateRequired !== true && !!coverage.sessionsSince;
  const monthName = Number.isFinite(Date.parse(today)) ? new Date(today + 'T00:00:00Z').toLocaleDateString('en-GB', { month: 'long', timeZone: 'UTC' }) : 'this month';
  let usersBody;
  if (!users) {
    usersBody = '<strong class="users-value">—</strong><p class="users-sub">Daily user counts are not available yet.</p>';
  } else if (!users.since) {
    usersBody = '<strong class="users-value">0</strong><p class="users-sub">Nothing recorded yet. The first count arrives when someone on 1.1.22 opens the panel.</p>';
  } else {
    const pair = (label, value) => '<div><dt>' + esc(label) + '</dt><dd>' + esc(value) + '</dd></div>';
    usersBody = '<strong class="users-value">' + fmt(users.today) + '</strong><p class="users-sub">Today so far · UTC</p>' +
      '<dl class="users-pairs">' + pair('Yesterday' + (users.yesterdayPartial ? ' (partial)' : ''), fmt(users.yesterday)) +
      pair('7-day average', users.average7 === null ? 'building' : fmt(users.average7) + (users.average7Days < 7 ? ' (' + users.average7Days + ' d)' : '')) + '</dl>';
  }
  return '<article class="users-card users-main"><p class="kpi-label">Users today</p>' + usersBody +
    '<p class="users-note">Computers on Captions Gen 1.1.22 or newer that opened the panel that day. Starts low and grows as people update. No ID is stored.</p></article>' +
    '<article class="users-card"><p class="kpi-label">People who opted in</p><strong class="users-value users-value-small">' + (sessionsKnown ? fmt(monthRow.activeDevices || 0) : '—') + '</strong>' +
    '<p class="users-sub">in ' + esc(monthName) + ' · ' + (sessionsKnown ? fmt(day.activeDevices || 0) : '—') + ' today</p>' +
    '<p class="users-note">Only people who said yes to usage stats. Each computer counts once, however often the panel is opened.</p></article>';
}

// Features: per key, each allowed value with the share of reporting opted-in
// installs that used it (7 and 30 days), the people behind each share, and
// total uses. Rarely used values come first. Below the minimum number of
// reporting installs a share reads "not enough data".
export function featuresMarkup(features, { test = false } = {}) {
  const esc = (value) => String(value).replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]));
  if (!features || !features.windows || !Array.isArray(features.groups)) return '<p class="features-empty">Feature stats are not available yet.</p>';
  const people = (n) => Number(n).toLocaleString('en-US') + (n === 1 ? ' person' : ' people');
  // Animation ids as the panel names them (uxp-panel/index.html gAnimStyle / gAnimOut).
  const ANIM_IN = { 0: "None", 1: "Pop", 2: "Fade", 3: "Blur fade", 4: "Slide up", 5: "Slide down", 6: "Wipe", 7: "Typewriter", 8: "Word reveal",
    9: "Float", 10: "Expand", 11: "Bounce", 12: "Word rise", 13: "Smooth slide" };
  const ANIM_OUT = { 0: "None", 1: "Fade", 2: "Blur fade", 3: "Slide up", 4: "Slide down", 5: "Scale down" };
  const valueLabel = (key, value) => key === "setting:anim_in" ? (ANIM_IN[value] || value)
    : key === "setting:anim_out" ? (ANIM_OUT[value] || value) : value.replace(/_/g, " ");
  const labels = {
    action: 'Actions', edit: 'Captions tab edits', fail: 'Failures (step that failed)', changed: 'Changed from the default',
    'setting:model': 'Model', 'setting:language': 'Language', 'setting:mode': 'Mode', 'setting:preset': 'Preset',
    'setting:customized': 'Preset customized', 'setting:motion_blur': 'Motion blur', 'setting:karaoke': 'Karaoke',
    'setting:highlight': 'Highlight', 'setting:anim_in': 'Animation in', 'setting:anim_out': 'Animation out',
    'setting:case': 'Letter case', 'setting:font': 'Font', 'setting:track': 'Track', 'setting:check_transcript': 'Check transcript',
    'setting:source': 'Source', 'setting:word_emphasis': 'Word Emphasis (Pro)', 'setting:emoji': 'Emojis (Pro)',
    'setting:clean_up': 'Clean up (Pro)', 'setting:translate_to': 'Translate to (Pro)', 'setting:profile': 'Profile (Pro)', 'setting:pro_status': 'Pro status', community_preset: 'Community preset',
  };
  const w7 = features.windows[7] || { installs: 0 }, w30 = features.windows[30] || { installs: 0 };
  // One line per cell: share, then how many people it is out of how many reported.
  const cell = (share, n, window) => share === null || share === undefined
    ? '<span class="feature-nodata">not enough data</span> <small>' + esc(n) + ' of ' + esc(window.installs) + '</small>'
    : '<span class="feature-share"><i style="width:' + Math.min(100, share) + '%"></i></span><b>' + esc(share.toLocaleString('en-US', { maximumFractionDigits: 1 })) + '%</b><small>' + esc(n) + ' of ' + esc(window.installs) + '</small>';
  const raw = (n, window) => '<b>' + esc(n) + '</b><small>of ' + esc(window.installs) + '</small>';
  const head = '<p class="features-denominator">' + (test ? 'Dev builds only (test = true). Not included anywhere else. No minimum applied.' :
    'Share of opted-in installs that sent a summary in the window: <b>' + esc(people(w7.installs)) + '</b> in the last 7 days, <b>' + esc(people(w30.installs)) + '</b> in the last 30 days. ' +
    'Shares need at least ' + esc(features.minInstalls) + ' reporting installs. “12 of 34” = 12 of the 34 people who reported in that window. Red = nobody used it in 30 days.') + '</p>';
  const groups = features.groups.map(group => {
    const changed = group.key === 'changed';
    const rows = group.values.map(item => '<tr' + (item.installs30 === 0 ? ' class="feature-unused"' : '') + '><th scope="row">' + esc(valueLabel(group.key, item.value)) + '</th>' +
      '<td>' + (test ? raw(item.installs7, w7) : cell(item.share7, item.installs7, w7)) + '</td>' +
      '<td>' + (test ? raw(item.installs30, w30) : cell(item.share30, item.installs30, w30)) + '</td>' +
      '<td class="feature-uses">' + esc(Number(item.uses30).toLocaleString('en-US')) + '</td></tr>').join('');
    return '<section class="feature-group"><h3>' + esc(labels[group.key] || group.key) + '</h3>' +
      '<div class="growth-table-wrap"><table class="feature-table"><thead><tr><th scope="col">' + (changed ? 'Setting' : 'Value') + '</th>' +
      '<th scope="col">' + (changed ? 'Changed it · 7 d' : 'People · 7 d') + '</th><th scope="col">' + (changed ? 'Changed it · 30 d' : 'People · 30 d') + '</th><th scope="col" class="feature-uses">Uses · 30 d</th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table></div></section>';
  }).join('');
  return head + '<div class="feature-groups">' + groups + '</div>';
}
