// One stylesheet for the /funnel dashboard: few colors, white space, big numbers.
// Light by default, dark when the system asks for it. Long method notes stay in
// the page but are hidden until "Show notes" is pressed (body.show-notes).
export const DASHBOARD_STYLES = `
:root{color-scheme:light dark;
  --bg:#ffffff;--panel:#ffffff;--subtle:#f7f7f8;--line:#ebebee;--line-strong:#dcdce0;
  --text:#111114;--muted:#6b6b76;--faint:#9a9aa5;
  --accent:#4f46e5;--accent-soft:#eef0ff;--prev:#c9cad3;
  --up:#067647;--up-bg:#ecfdf3;--down:#b42318;--down-bg:#fef3f2;--live:#12b76a;--marker:#b0b2bd}
@media(prefers-color-scheme:dark){:root{
  --bg:#0b0b0d;--panel:#111114;--subtle:#17171b;--line:#222228;--line-strong:#2e2e36;
  --text:#f2f2f4;--muted:#9b9ba6;--faint:#6c6c77;
  --accent:#8b85ff;--accent-soft:#1d1b3a;--prev:#3d3d47;
  --up:#4ade80;--up-bg:#0f2a1c;--down:#fda29b;--down-bg:#2d1513;--live:#32d583;--marker:#4a4a55}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);font:14px/1.5 Inter,-apple-system,"Segoe UI",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
main{max-width:880px;margin:0 auto;padding:48px 24px 96px}
a{color:var(--accent)}
h2{font-size:15px;font-weight:600;margin:0;letter-spacing:-.01em}
p{margin:0}
small{color:var(--faint)}
button,input,select{font:inherit;color:inherit}
input{padding:9px 12px;border-radius:8px;border:1px solid var(--line-strong);background:var(--panel)}
button{cursor:pointer;padding:7px 12px;border-radius:8px;border:1px solid var(--line-strong);background:var(--panel);font-size:13px;font-weight:500}
button:hover{background:var(--subtle)}
button:focus-visible,select:focus-visible,summary:focus-visible,input:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
#f{display:flex;gap:8px;margin-top:24px}#f[hidden]{display:none}
#f button{background:var(--text);color:var(--bg);border-color:var(--text)}
#err{color:var(--down);margin-top:12px}#err:empty{display:none}
.growth-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}

/* Header */
.dash-head{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:40px}
.dash-head h1{font-size:28px;line-height:1.2;font-weight:600;letter-spacing:-.025em;margin:4px 0 0}
.dash-eyebrow{color:var(--muted);font-size:13px;font-weight:500}
#notes-toggle[aria-pressed="true"]{background:var(--subtle)}

/* Cards */
.growth-card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:28px;margin:0 0 24px}
.growth-card[hidden],.growth-active[hidden]{display:none}
.growth-top{display:flex;justify-content:space-between;align-items:center;gap:16px}
.growth-eyebrow,.growth-live{display:none}

/* Live downloads: the top number strip */
.live-download-header,.live-download-footer{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px 16px}
.live-download-header h2{display:flex;align-items:center;gap:8px}
.live-download-header h2::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--faint)}
.live-downloads[data-connection="live"] .live-download-header h2::before{background:var(--live);box-shadow:0 0 0 4px color-mix(in srgb,var(--live) 18%,transparent)}
.live-download-counts{display:grid;grid-template-columns:1fr 1fr;margin:24px 0 20px}
.live-download-counts>div{padding:0 24px;border-left:1px solid var(--line)}
.live-download-counts>div:first-child{padding-left:0;border-left:0}
.live-download-counts dt{color:var(--muted);font-size:13px}
.live-download-counts dd{margin:6px 0 0}
.live-download-counts strong{display:block;font-size:clamp(40px,7vw,56px);font-weight:600;line-height:1;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
#live-download-change{display:block;min-height:1.5em;margin-top:8px;color:var(--up);font-size:13px;font-weight:500}
.live-download-footer{padding-top:16px;border-top:1px solid var(--line)}
.live-download-footer p{color:var(--muted);font-size:12px}
#live-download-checked::before{content:" · "}
.live-digit{display:inline-grid;position:relative;overflow:hidden;vertical-align:top;height:1em}
.live-digit-in,.live-digit-out{animation:400ms cubic-bezier(.22,.68,.24,1) both}
.live-digit-in{animation-name:live-digit-enter}
.live-digit-out{position:absolute;inset:0;animation-name:live-digit-leave}
@keyframes live-digit-enter{from{transform:translateY(100%)}to{transform:translateY(0)}}
@keyframes live-digit-leave{from{transform:translateY(0)}to{transform:translateY(-100%)}}

/* Growth chart */
.growth-controls{display:flex;gap:8px;align-items:center;margin:0}
.growth-controls label{display:flex}
.growth-controls select{padding:6px 28px 6px 10px;border:1px solid var(--line-strong);border-radius:8px;background:var(--panel);font-size:13px;cursor:pointer;max-width:100%}
.growth-head{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:24px}
.growth-numbers{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
.growth-value{font-size:48px;line-height:1;font-weight:600;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.growth-partial{font-size:12px;margin-left:8px;letter-spacing:0;color:var(--faint);font-weight:400}
.growth-measure{margin:10px 0 0;font-size:13px;color:var(--muted)}
.growth-versus{margin:2px 0 0;font-size:13px;color:var(--faint)}
.growth-change{display:inline-block;font-size:12px;font-weight:500;padding:4px 8px;border-radius:999px;font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--muted);background:var(--subtle)}
.growth-up{color:var(--up);background:var(--up-bg)}.growth-down{color:var(--down);background:var(--down-bg)}
.growth-building{white-space:normal;text-align:right}
.growth-chart{margin:24px 0 0}
.growth-chart svg{display:block;width:100%;height:auto;overflow:visible}
.growth-grid{stroke:var(--line);stroke-width:1}
.growth-axis-number{fill:var(--faint);font-size:10px}
.growth-line{fill:none;stroke-width:2.25;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.growth-line-current{stroke:var(--accent)}
.growth-line-previous{stroke:var(--prev);stroke-width:1.5;stroke-dasharray:4 4}
.growth-dot{fill:var(--accent);stroke:var(--panel);stroke-width:2;opacity:0;transition:opacity .12s}
.growth-dot-endpoint,.growth-chart:hover .growth-dot{opacity:1}
.growth-source-switch line{stroke:var(--marker);stroke-width:1;stroke-dasharray:2 4}
.growth-source-switch text{fill:var(--muted);font-size:10px}
.growth-dates{display:flex;justify-content:space-between;gap:12px;color:var(--faint);font-size:12px;margin-top:6px}
.growth-legend{display:flex;flex-wrap:wrap;gap:6px 20px;margin-top:16px;color:var(--muted);font-size:12px}
.growth-legend span{display:inline-flex;gap:8px;align-items:center}
.growth-key{display:block;width:14px;height:2px;border-radius:2px}
.growth-key-current{background:var(--accent)}.growth-key-previous{background:var(--prev)}
.growth-message,.growth-coverage{margin:16px 0 0;color:var(--muted);font-size:12px;line-height:1.6;max-width:68ch}
.growth-data{margin-top:20px;font-size:12px;color:var(--muted)}
.growth-data summary{cursor:pointer;width:fit-content;font-weight:500}
.growth-table-wrap{overflow-x:auto}
.growth-data table{border-collapse:collapse;width:100%;margin-top:12px;text-align:left;white-space:nowrap;font-variant-numeric:tabular-nums}
.growth-data caption{text-align:left;padding-bottom:8px;color:var(--faint)}
.growth-data th,.growth-data td{padding:8px;border-bottom:1px solid var(--line)}
.growth-data th{color:var(--text);font-weight:500}

/* Metric cards */
.measurement-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:0 0 24px}
.measurement-card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:24px;min-width:0}
.measurement-card-heading{margin-bottom:12px}
.measurement-card-heading>span{display:none}
.measurement-card h3{font-size:13px;font-weight:500;margin:0;color:var(--muted)}
.measurement-number{display:block;font-size:36px;font-weight:600;line-height:1.05;letter-spacing:-.035em;font-variant-numeric:tabular-nums}
.measurement-number-label{color:var(--faint);font-size:13px;margin:6px 0 20px}
.measurement-card dl{margin:0}
.measurement-pair{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-top:1px solid var(--line);font-size:13px}
.measurement-pair dt{color:var(--muted)}
.measurement-pair dd{margin:0;font-weight:500;font-variant-numeric:tabular-nums;text-align:right}
.measurement-state{font-size:12px;color:var(--faint);margin:12px 0 0}
.measurement-note{font-size:12px;line-height:1.6;color:var(--muted);margin:8px 0 0}
.measurement-error{padding:20px;border:1px solid var(--line);border-radius:14px;color:var(--muted)}
.measurement-method{font-size:12px;color:var(--muted);line-height:1.6;max-width:72ch}
#measurement-method{margin:0 0 24px}

/* Notes are hidden until asked for */
body:not(.show-notes) :is(.measurement-note,.growth-coverage,.growth-message,#measurement-method,.measurement-cards>.measurement-method[style]){display:none}

/* Sign-ups */
#subs:not(:empty){display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:20px 24px;margin:0 0 24px}
#subs h2{font-size:15px}#subs p{color:var(--muted);font-size:13px;margin-top:2px}
.subs-count{font-variant-numeric:tabular-nums;color:var(--text);font-weight:600}

/* Older sections, folded away */
.legacy-measurements{margin:0;border-top:1px solid var(--line)}
.legacy-measurements:last-of-type{border-bottom:1px solid var(--line)}
.legacy-measurements>summary{cursor:pointer;padding:16px 0;color:var(--muted);font-size:13px;font-weight:500;list-style:none;display:flex;justify-content:space-between}
.legacy-measurements>summary::-webkit-details-marker{display:none}
.legacy-measurements>summary::after{content:"+";color:var(--faint);font-weight:400}
.legacy-measurements[open]>summary::after{content:"−"}
.legacy-measurements[open]{padding-bottom:16px}
.legacy-measurements .growth-card{margin-top:4px}
.legacy-measurements .growth-controls{margin-bottom:20px}
.growth-active{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:0 0 24px}
.growth-stat{padding:20px 24px;background:var(--panel);border:1px solid var(--line);border-radius:14px}
.growth-stat h3{margin:0 0 8px;font-size:13px;color:var(--muted);font-weight:500}
.growth-stat strong{display:block;font-size:28px;font-weight:600;line-height:1.2;font-variant-numeric:tabular-nums;letter-spacing:-.03em}
.growth-stat p{font-size:12px;line-height:1.6;margin:6px 0 0;color:var(--faint)}
#downloads h2,#out h2{margin:28px 0 12px}
#downloads p,#out p{color:var(--muted);font-size:12px;margin:8px 0}
#out details>summary{cursor:pointer;color:var(--muted);font-size:13px;font-weight:500;margin-top:16px}
.row{display:grid;grid-template-columns:180px 1fr 56px;gap:12px;align-items:center;margin:8px 0;font-size:13px}
.lbl{color:var(--muted)}
.bar{height:8px;background:var(--accent);border-radius:999px;min-width:2px}
.n{text-align:right;font-variant-numeric:tabular-nums;font-weight:500}

@media(max-width:640px){
  main{padding:28px 16px 64px}
  .dash-head{margin-bottom:28px}.dash-head h1{font-size:24px}
  .growth-card{padding:20px}
  .measurement-cards,.growth-active{grid-template-columns:1fr}
  .measurement-card{padding:20px}
  .growth-value{font-size:40px}
  .live-download-counts>div{padding:0 16px}
  .row{grid-template-columns:120px 1fr 48px}
  .growth-controls{width:100%;flex-wrap:wrap}.growth-controls label{flex:1 1 100%;min-width:0}.growth-controls select{width:100%}
  .growth-numbers{flex-direction:column;gap:12px}.growth-building{text-align:left}.growth-change{white-space:normal}
  .growth-axis-number,.growth-source-switch text{font-size:16px}
}
@media(prefers-reduced-motion:reduce){.growth-dot{transition:none}.live-digit-in{animation:none}.live-digit-out{display:none}}
`;
