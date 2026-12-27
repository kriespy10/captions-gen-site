// One dark stylesheet for the /funnel dashboard: a KPI row with icon tiles, a big
// growth chart beside a side column, then the detail cards. Long method notes
// stay in the page but are hidden until "Show notes" is pressed (body.show-notes).
export const DASHBOARD_STYLES = `
:root{color-scheme:dark;
  --bg:#09090f;--panel:#121119;--panel-2:#17151f;--line:#23212e;--line-strong:#322f40;
  --text:#f6f4fb;--muted:#a19dae;--faint:#6f6b7d;
  --accent:#8b5cf6;--accent-2:#a78bfa;--accent-soft:rgba(139,92,246,.14);--prev:#4a4659;
  --up:#4ade80;--up-bg:rgba(74,222,128,.12);--down:#fb7185;--down-bg:rgba(251,113,133,.12);--live:#34d399;
  --grad:linear-gradient(135deg,#7c3aed,#6366f1)}
*{box-sizing:border-box}
html{background:var(--bg)}
body{margin:0;min-height:100vh;color:var(--text);font:14px/1.5 Inter,-apple-system,"Segoe UI",system-ui,sans-serif;-webkit-font-smoothing:antialiased;
  background:radial-gradient(900px 420px at 12% -8%,rgba(124,58,237,.20),transparent 70%),radial-gradient(700px 380px at 95% 0%,rgba(99,102,241,.12),transparent 70%),var(--bg)}
main{max-width:1240px;margin:0 auto;padding:44px 32px 96px}
a{color:var(--accent-2)}
p{margin:0}
small{color:var(--faint)}
button,input,select{font:inherit;color:inherit}
input{padding:10px 14px;border-radius:10px;border:1px solid var(--line-strong);background:var(--panel)}
button{cursor:pointer;padding:8px 14px;border-radius:10px;border:1px solid var(--line-strong);background:var(--panel-2);font-size:13px;font-weight:500}
button:hover{border-color:#4a4560}
button:focus-visible,select:focus-visible,summary:focus-visible,input:focus-visible{outline:2px solid var(--accent-2);outline-offset:2px}
.btn-primary,#f button{background:var(--grad);border:0;color:#fff;font-weight:600;box-shadow:0 6px 20px rgba(124,58,237,.35)}
#f{display:flex;gap:10px;margin-top:8px}#f[hidden]{display:none}
#err{color:var(--down);margin-top:12px}#err:empty{display:none}
.growth-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}

/* Header */
.dash-head{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:32px}
.dash-eyebrow,.card-eyebrow,.section-eyebrow{color:var(--accent-2);font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
.dash-head h1{font-size:44px;line-height:1.05;font-weight:700;letter-spacing:-.035em;margin:8px 0 10px}
.dash-sub{color:var(--muted);font-size:15px}
#notes-toggle[aria-pressed="true"]{background:var(--accent-soft);border-color:var(--accent)}

/* Cards */
.growth-card,.side-card,.kpi,.measurement-card,.growth-stat{background:linear-gradient(180deg,var(--panel-2),var(--panel));border:1px solid var(--line);border-radius:18px}
.growth-card{padding:28px;margin:0}
.growth-card[hidden],.growth-active[hidden],.kpis[hidden],.flow[hidden]{display:none}
.growth-top{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:16px}
.growth-eyebrow{color:var(--accent-2);font-size:11px;font-weight:700;letter-spacing:.12em;margin:0 0 4px}
.growth-live{display:none}
h2{font-size:20px;font-weight:650;margin:2px 0 0;letter-spacing:-.02em}

/* KPI row */
.kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-bottom:20px}
.kpi{position:relative;padding:22px 22px 20px;min-width:0}
.kpi-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}
.kpi-icon{display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:var(--accent-soft);color:var(--accent-2)}
.kpi-label{color:var(--muted);font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase}
.kpi-value{display:block;margin-top:6px;font-size:36px;font-weight:700;line-height:1.05;letter-spacing:-.035em;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.kpi-sub{margin-top:8px;color:var(--muted);font-size:13px;min-height:1.5em}
.kpi-live{background:radial-gradient(260px 160px at 100% 0%,rgba(139,92,246,.35),transparent 70%),linear-gradient(160deg,#21173b,#14121f);border-color:#3d2f66}
.kpi-live .kpi-icon{background:var(--grad);color:#fff;box-shadow:0 6px 18px rgba(124,58,237,.4)}
.live-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,.06);color:var(--muted);font-size:11px;font-weight:600}
.live-pill i{width:6px;height:6px;border-radius:50%;background:var(--faint)}
.live-downloads[data-connection="live"] .live-pill{background:var(--up-bg);color:var(--up)}
.live-downloads[data-connection="live"] .live-pill i{background:var(--live);box-shadow:0 0 0 3px rgba(52,211,153,.2)}
#live-download-change{color:var(--up);font-weight:600}
#live-download-change:not(:empty)+#live-download-checked::before{content:" · "}
#live-download-checked{color:var(--faint)}
.kpi-link{position:absolute;right:16px;bottom:16px;padding:0;border:0;background:none;color:var(--faint);font-size:11px}
.kpi-link:hover{color:var(--accent-2)}
.live-digit{display:inline-grid;position:relative;overflow:hidden;vertical-align:top;height:1.05em}
.live-digit-in,.live-digit-out{animation:400ms cubic-bezier(.22,.68,.24,1) both}
.live-digit-in{animation-name:live-digit-enter}
.live-digit-out{position:absolute;inset:0;animation-name:live-digit-leave}
@keyframes live-digit-enter{from{transform:translateY(100%)}to{transform:translateY(0)}}
@keyframes live-digit-leave{from{transform:translateY(0)}to{transform:translateY(-100%)}}

/* Main grid: chart + side column */
.dash-grid{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:20px;align-items:start;margin-bottom:40px}
.side{display:flex;flex-direction:column;gap:20px;min-width:0}
.side-card{padding:24px}
.side-card:empty{display:none}
.side-card h2{font-size:17px}
.side-card>p:not(.card-eyebrow){color:var(--muted);font-size:12px;line-height:1.6;margin-top:10px}
.side-number{display:block;font-size:36px;font-weight:700;letter-spacing:-.035em;line-height:1.1;margin-top:12px;font-variant-numeric:tabular-nums}
.side-card button{width:100%;margin-top:16px;padding:11px 14px}

/* Growth chart */
.growth-head{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;margin-bottom:22px}
.growth-controls{display:flex;gap:8px;align-items:center;margin:0}
.growth-controls label{display:flex}
.growth-controls select{padding:8px 30px 8px 12px;border:1px solid var(--line-strong);border-radius:10px;background:var(--panel);font-size:13px;cursor:pointer;max-width:100%}
.growth-numbers{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
.growth-value{font-size:44px;line-height:1;font-weight:700;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.growth-partial{font-size:12px;margin-left:8px;letter-spacing:0;color:var(--faint);font-weight:500}
.growth-measure{margin:10px 0 0;font-size:13px;color:var(--muted)}
.growth-versus{margin:2px 0 0;font-size:13px;color:var(--faint)}
.growth-change{display:inline-block;font-size:12px;font-weight:600;padding:5px 10px;border-radius:999px;font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--muted);background:rgba(255,255,255,.06)}
.growth-up{color:var(--up);background:var(--up-bg)}.growth-down{color:var(--down);background:var(--down-bg)}
.growth-building{white-space:normal;text-align:right}
.growth-chart{margin:26px 0 0}
.growth-chart svg{display:block;width:100%;height:auto;overflow:visible}
.growth-grid{stroke:var(--line);stroke-width:1}
.growth-axis-number{fill:var(--faint);font-size:10px}
.growth-fill-top{stop-color:#8b5cf6;stop-opacity:.32}.growth-fill-bottom{stop-color:#8b5cf6;stop-opacity:0}
.growth-line{fill:none;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.growth-line-current{stroke:var(--accent-2)}
.growth-line-previous{stroke:var(--prev);stroke-width:1.5;stroke-dasharray:4 4}
.growth-dot{fill:var(--accent-2);stroke:var(--panel);stroke-width:1.5}
.growth-dot-endpoint{r:4}
.growth-hit{fill:transparent;cursor:crosshair}
.growth-guide{stroke:var(--accent-2);stroke-width:1;stroke-dasharray:2 3;opacity:0}
.growth-tip{opacity:0;pointer-events:none;transition:opacity .1s}
.growth-tip rect{fill:#1d1a2b;stroke:#3d3756;stroke-width:1}
.growth-tip-head{fill:var(--muted);font-size:10px}
.growth-tip-value{fill:var(--text);font-size:12px;font-weight:700}
.growth-tip-up,.growth-tip-down,.growth-tip-flat{font-size:11px;font-weight:600}.growth-tip-up{fill:var(--up)}.growth-tip-down{fill:var(--down)}.growth-tip-flat{fill:var(--muted)}
.growth-point:is(:hover,:focus) .growth-tip,.growth-point:is(:hover,:focus) .growth-guide{opacity:1}
.growth-dot-hover{fill:var(--accent-2);stroke:var(--text);stroke-width:2;opacity:0}
.growth-point:is(:hover,:focus) .growth-dot-hover{opacity:1}
.growth-point:focus{outline:none}
.growth-tick{fill:var(--faint);font-size:10px}
.growth-source-switch line{stroke:#57526a;stroke-width:1;stroke-dasharray:2 4}
.growth-source-switch text{fill:var(--muted);font-size:10px}
.growth-dates{display:flex;justify-content:space-between;gap:12px;color:var(--faint);font-size:12px;margin-top:8px}
.growth-legend{display:flex;flex-wrap:wrap;gap:6px 20px;margin-top:14px;color:var(--muted);font-size:12px}
.growth-legend span{display:inline-flex;gap:8px;align-items:center}
.growth-key{display:block;width:14px;height:2px;border-radius:2px}
.growth-key-current{background:var(--accent-2)}.growth-key-previous{background:var(--prev)}
.growth-message,.growth-coverage{margin:16px 0 0;color:var(--muted);font-size:12px;line-height:1.6;max-width:72ch}
.growth-data{margin-top:18px;font-size:12px;color:var(--muted)}
.growth-data summary{cursor:pointer;width:fit-content;font-weight:600;color:var(--accent-2)}
.growth-table-wrap{overflow-x:auto}
.growth-data table{border-collapse:collapse;width:100%;margin-top:12px;text-align:left;white-space:nowrap;font-variant-numeric:tabular-nums}
.growth-data caption{text-align:left;padding-bottom:8px;color:var(--faint)}
.growth-data th,.growth-data td{padding:8px;border-bottom:1px solid var(--line)}
.growth-data th{color:var(--text);font-weight:600}

/* Downloads -> installs -> active strip */
.flow{margin-top:24px;padding-top:20px;border-top:1px solid var(--line)}
.flow-title{color:var(--faint);font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;text-align:right;margin-bottom:12px}
.flow-steps{display:grid;grid-template-columns:1fr auto 1fr auto 1fr;align-items:center;gap:10px}
.flow-step{padding:14px 16px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.02);min-width:0}
.flow-label{display:flex;align-items:center;gap:6px;color:var(--muted);font-size:12px;font-weight:600}
.flow-label svg{color:var(--accent-2)}
.flow-step strong{display:block;font-size:24px;font-weight:700;letter-spacing:-.03em;margin-top:4px;font-variant-numeric:tabular-nums}
.flow-sub{color:var(--faint);font-size:12px}
.flow-arrow{color:var(--faint)}

/* Detail cards */
.section-eyebrow{margin:0 0 14px}
.measurement-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin:0 0 24px}
.measurement-card{padding:22px;min-width:0}
.measurement-card-heading{margin-bottom:10px}
.measurement-card-heading>span{display:none}
.measurement-card h3{font-size:12px;font-weight:600;margin:0;color:var(--muted);letter-spacing:.06em;text-transform:uppercase}
.measurement-number{display:block;font-size:30px;font-weight:700;line-height:1.1;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.measurement-number-label{color:var(--faint);font-size:12px;margin:4px 0 16px}
.measurement-card dl{margin:0}
.measurement-pair{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-top:1px solid var(--line);font-size:12px}
.measurement-pair dt{color:var(--muted)}
.measurement-pair dd{margin:0;font-weight:600;font-variant-numeric:tabular-nums;text-align:right}
.measurement-state{font-size:11px;color:var(--faint);margin:10px 0 0}
.measurement-note{font-size:12px;line-height:1.6;color:var(--muted);margin:8px 0 0}
.measurement-error{grid-column:1/-1;padding:20px;border:1px solid var(--line);border-radius:18px;color:var(--muted)}
.measurement-method{font-size:12px;color:var(--muted);line-height:1.6;max-width:80ch}
#measurement-method{margin:0 0 24px}

/* Notes are hidden until asked for */
body:not(.show-notes) :is(.growth-dates,.measurement-note,.growth-coverage,.growth-message,#measurement-method,.measurement-cards>.measurement-method[style],#downloads>p:last-child:not(.card-eyebrow)){display:none}

/* Bars (versions, legacy stats) */
.row{display:grid;grid-template-columns:180px 1fr 56px;gap:12px;align-items:center;margin:10px 0;font-size:13px}
.lbl{color:var(--muted)}
.bar{height:8px;background:var(--grad);border-radius:999px;min-width:2px}
.n{text-align:right;font-variant-numeric:tabular-nums;font-weight:600}
#downloads .row{grid-template-columns:1fr auto;grid-template-areas:"l n" "b b";gap:6px 12px;margin:14px 0 0}
#downloads .lbl{grid-area:l}#downloads .n{grid-area:n}#downloads .bar{grid-area:b;height:6px}
#downloads .row:first-of-type{margin-top:18px}

/* Older sections, folded away */
.legacy-measurements{margin:0;border-top:1px solid var(--line)}
.legacy-measurements:last-of-type{border-bottom:1px solid var(--line)}
.legacy-measurements>summary{cursor:pointer;padding:18px 0;color:var(--muted);font-size:13px;font-weight:600;list-style:none;display:flex;justify-content:space-between}
.legacy-measurements>summary::-webkit-details-marker{display:none}
.legacy-measurements>summary::after{content:"+";color:var(--faint);font-weight:400}
.legacy-measurements[open]>summary::after{content:"−"}
.legacy-measurements[open]{padding-bottom:18px}
.legacy-measurements .growth-controls{margin-bottom:20px}
.growth-active{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:16px 0}
.growth-stat{padding:20px 22px}
.growth-stat h3{margin:0 0 8px;font-size:12px;color:var(--muted);font-weight:600}
.growth-stat strong{display:block;font-size:28px;font-weight:700;line-height:1.2;font-variant-numeric:tabular-nums;letter-spacing:-.03em}
.growth-stat p{font-size:12px;line-height:1.6;margin:6px 0 0;color:var(--faint)}
#out h2{font-size:15px;margin:28px 0 12px}
#out p{color:var(--muted);font-size:12px;margin:8px 0}
#out details>summary{cursor:pointer;color:var(--muted);font-size:13px;font-weight:600;margin-top:16px}

/* Users today (anonymous daily check) beside People who opted in */
.users-hero{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:16px;margin-bottom:20px}
.users-hero[hidden]{display:none}
.users-card{padding:26px 28px;border-radius:18px;border:1px solid var(--line);background:linear-gradient(180deg,var(--panel-2),var(--panel));min-width:0}
.users-main{background:radial-gradient(420px 220px at 100% 0%,rgba(139,92,246,.30),transparent 70%),linear-gradient(160deg,#1e1636,#14121f);border-color:#3d2f66;display:grid;grid-template-columns:auto 1fr;grid-template-areas:"label label" "value pairs" "sub pairs" "note note";column-gap:40px;align-items:end}
.users-main .kpi-label{grid-area:label}
.users-main .users-value{grid-area:value}
.users-main .users-sub{grid-area:sub}
.users-main .users-pairs{grid-area:pairs}
.users-main .users-note{grid-area:note}
.users-value{display:block;margin-top:8px;font-size:64px;font-weight:700;line-height:1;letter-spacing:-.045em;font-variant-numeric:tabular-nums}
.users-value-small{font-size:40px}
.users-sub{margin-top:8px;color:var(--muted);font-size:13px}
.users-pairs{display:flex;gap:32px;margin:0;justify-self:end}
.users-pairs dt{color:var(--muted);font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase}
.users-pairs dd{margin:4px 0 0;font-size:26px;font-weight:700;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.users-note{margin-top:16px;color:var(--faint);font-size:12px;line-height:1.6;max-width:70ch}

/* Features */
.features-card{margin:0 0 24px}
.features-card[hidden]{display:none}
.features-intro,.features-denominator,.features-empty{color:var(--muted);font-size:13px;line-height:1.6;max-width:80ch}
.features-denominator{margin:12px 0 4px}
.features-denominator b{color:var(--text)}
.feature-groups{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 28px}
.feature-group h3{margin:22px 0 6px;font-size:12px;font-weight:600;color:var(--muted);letter-spacing:.06em;text-transform:uppercase}
.feature-table{border-collapse:collapse;width:100%;font-size:12px;font-variant-numeric:tabular-nums}
.feature-table th,.feature-table td{padding:6px 8px;white-space:nowrap;border-bottom:1px solid var(--line);text-align:left;vertical-align:middle}
.feature-table thead th{color:var(--faint);font-weight:600;font-size:11px}
.feature-table tbody th{font-weight:600;color:var(--text);white-space:nowrap}
.feature-table td b{font-weight:700;margin-right:6px}
.feature-table td small{color:var(--faint);white-space:nowrap}
.feature-share{display:inline-block;width:28px;height:6px;margin-right:8px;border-radius:999px;background:rgba(255,255,255,.07);vertical-align:middle;overflow:hidden}
.feature-share i{display:block;height:100%;background:var(--grad);border-radius:999px}
.feature-nodata{color:var(--faint);font-style:italic;margin-right:6px}
.feature-uses{text-align:right;font-weight:600}
.feature-table .feature-unused th{color:var(--down)}.feature-table .feature-unused td{color:var(--faint)}
.features-test{margin-top:24px;border-top:1px solid var(--line)}
.features-test>summary{cursor:pointer;padding:14px 0 0;color:var(--faint);font-size:12px;font-weight:600}
@media(max-width:1100px){.feature-groups{grid-template-columns:1fr}.users-hero{grid-template-columns:1fr}}
@media(max-width:640px){.users-main{grid-template-columns:1fr;grid-template-areas:"label" "value" "sub" "pairs" "note"}.users-pairs{justify-self:start;margin-top:16px}.users-value{font-size:52px}}
@media(max-width:1100px){.kpis,.measurement-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.dash-grid{grid-template-columns:1fr}.side{display:grid;grid-template-columns:1fr 1fr}}
@media(max-width:640px){
  main{padding:28px 16px 64px}
  .dash-head{flex-direction:column;align-items:flex-start;margin-bottom:24px}.dash-head h1{font-size:34px}
  .kpis{gap:10px}.kpi{padding:16px}.kpi-value{font-size:28px}.kpi-icon{width:32px;height:32px}.kpi-top{margin-bottom:12px}.kpi-link{position:static;margin-top:8px}
  .growth-card,.side-card{padding:20px}
  .side,.measurement-cards,.growth-active{grid-template-columns:1fr}
  .growth-controls{width:100%;flex-wrap:wrap}.growth-controls label{flex:1 1 100%;min-width:0}.growth-controls select{width:100%}
  .growth-numbers{flex-direction:column;gap:12px}.growth-building{text-align:left}.growth-change{white-space:normal}
  .growth-value{font-size:38px}
  .growth-axis-number,.growth-source-switch text,.growth-tick{font-size:16px}
  .flow-steps{grid-template-columns:1fr}.flow-arrow{display:none}.flow-title{text-align:left}
  .row{grid-template-columns:120px 1fr 48px}
}
@media(prefers-reduced-motion:reduce){.growth-dot{transition:none}.live-digit-in{animation:none}.live-digit-out{display:none}}
`;
