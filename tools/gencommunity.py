# -*- coding: utf-8 -*-
"""Community caption presets on captionsgen.com (V2 launch, Jan 2027).

Reads community/presets.json (written by the V2 thread together with the
.cgpreset files, stills and preview clips) and writes:
  presets/index.html                    gallery: free looks, then looks with Pro features
  presets/<id>.html                     one page per preset, for search
  presets/<category>-caption-presets.html  only for categories with 3+ presets
Nothing is written when community/presets.json does not exist.
genblog.py calls generate() and adds the returned URLs to the sitemap.
"""
import io, json, os, re
from datetime import date
from html import escape

SITE = "https://captionsgen.com"
DATA = os.path.join("community", "presets.json")
OUT = "presets"
MIN_CATEGORY = 3

CATEGORIES = {
    "bold": ("Bold", "Bold caption presets", "Big, punchy captions with thick outlines and a bright highlight on the spoken word. Made for Shorts, Reels and TikTok."),
    "gaming": ("Gaming", "Gaming caption presets", "Loud, comic-style captions for gaming clips, reactions and stream highlights."),
    "podcast": ("Podcast", "Podcast caption presets", "Calm, readable captions for interviews and talking-head clips, with room for two speakers."),
    "minimal": ("Minimal", "Minimal caption presets", "Clean, quiet captions that sit low and keep the video in focus."),
    "karaoke": ("Karaoke", "Karaoke caption presets", "Captions that light up each word as it is spoken."),
    "other": ("Other", "More caption presets", "Looks that don't fit one style."),
}

# pro[] names agreed with the V2 thread (2026-12-27).
PRO_FEATURES = {
    "word_emphasis": ("Word Emphasis", "makes key words stand out with their own colour and size"),
    "emoji": ("Emojis", "adds a matching emoji to key words (part of Word Emphasis)"),
    "speaker_colors": ("Speaker colors", "gives each speaker their own caption colour"),
    "motion_tracking": ("Motion Tracking", "lets captions follow the person on screen"),
}

# Fonts installed with Captions Gen (installer/fonts) or present on every Windows PC.
BUNDLED = ("Montserrat", "Anton", "Bangers", "Luckiest Guy", "Inter", "DM Serif Display", "Impact", "Arial", "Georgia")

CASES = {"upper": "ALL CAPS", "lower": "lowercase", "sentence": "Sentence case", "none": "As spoken"}

PAGE_CSS = """
  .gal-lede { font-size:19px !important; line-height:1.6 !important; color:var(--ink) !important; max-width:60ch; }
  .chips { display:flex; flex-wrap:wrap; gap:8px; margin:22px 0 8px; }
  .chip { font:inherit; font-size:14px; font-weight:600; color:var(--muted2); background:var(--card); border:1px solid var(--hair2); border-radius:999px; padding:6px 14px; cursor:pointer; text-decoration:none; }
  .chip:hover { color:var(--text); }
  .chip[aria-pressed="true"], .chip.on { background:var(--text); color:#fff; border-color:var(--text); }
  .grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(180px, 1fr)); gap:16px; margin:18px 0 10px; }
  .card { display:block; text-decoration:none; color:inherit; border:1px solid var(--hair); border-radius:16px; overflow:hidden; background:var(--card); }
  .card:hover, .card:focus-visible { border-color:var(--hair2); box-shadow:0 6px 22px rgba(0,0,0,.08); }
  .card .media { position:relative; background:#0d0d10; aspect-ratio:9/16; overflow:hidden; }
  .card .media.wide { aspect-ratio:16/9; }
  .card .media img, .card .media video { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
  .card .body { padding:12px 14px 14px; }
  .card .name { font-weight:700; font-size:16px; color:var(--text); margin:0 0 4px; }
  .card .desc { font-size:13.5px !important; line-height:1.45 !important; color:var(--muted2) !important; margin:0 0 8px; }
  .tag { display:inline-block; font-size:11.5px; font-weight:700; letter-spacing:.02em; border-radius:6px; padding:2px 7px; margin:0 4px 4px 0; background:var(--card2); color:var(--muted2); }
  .tag.pro { background:#111114; color:#ffeb3b; }
  .tag.free { background:#e7f7ec; color:#16924a; }
  .tag.font { background:#fff3e0; color:#9a5b00; }
  .grid-wide { grid-template-columns:repeat(auto-fill, minmax(280px, 1fr)); }
  .section-note { color:var(--muted) !important; font-size:15px !important; margin-top:-4px; }
  .empty { display:none; color:var(--muted); }
  .preset-top { display:grid; grid-template-columns:minmax(0, 360px) minmax(0, 1fr); gap:32px; align-items:start; margin:8px 0 8px; }
  .preset-top.wide { grid-template-columns:1fr; }
  .player { position:relative; border-radius:18px; overflow:hidden; background:#0d0d10; aspect-ratio:9/16; }
  .player.wide { aspect-ratio:16/9; }
  .player video, .player img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
  .switch { display:inline-flex; border:1px solid var(--hair2); border-radius:999px; padding:3px; margin:12px 0 0; background:var(--card); }
  .switch button { font:inherit; font-size:13.5px; font-weight:600; border:0; background:transparent; color:var(--muted2); border-radius:999px; padding:5px 12px; cursor:pointer; }
  .switch button[aria-pressed="true"] { background:var(--text); color:#fff; }
  .get .btn { margin:4px 0 10px; }
  .get .small { font-size:14px !important; color:var(--muted) !important; margin:0 0 6px; }
  .pro-box { background:#111114; color:#f4f4f5; border-radius:16px; padding:16px 18px 8px; margin:18px 0; }
  .pro-box .t { color:#ffeb3b; font-weight:800; font-size:13px; letter-spacing:.06em; text-transform:uppercase; margin:0 0 8px; }
  .pro-box p, .pro-box li { color:#d6d6db !important; font-size:15.5px !important; }
  .pro-box strong { color:#fff; }
  .uses { width:100%; }
  @media (max-width:760px) {
    .preset-top { grid-template-columns:1fr; gap:18px; }
    .player { max-width:340px; }
    .grid { grid-template-columns:repeat(2, minmax(0, 1fr)); gap:10px; }
    .grid-wide { grid-template-columns:1fr; }
    .card .desc { display:none; }
  }
"""

# Gallery: filter chips, and play a card's clip only while hovered or in view.
GALLERY_JS = """(function(){
var cards=[].slice.call(document.querySelectorAll('.card[data-cat]'));
var chips=[].slice.call(document.querySelectorAll('.chip[data-filter]'));
function apply(f){cards.forEach(function(c){var show=f==='all'||c.dataset.cat===f||(f==='pro'&&c.dataset.pro==='1');c.hidden=!show});
chips.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.filter===f))});
var n=0;[].slice.call(document.querySelectorAll('.gal-section')).forEach(function(s){var any=s.querySelector('.card[data-cat]:not([hidden])');s.hidden=!any;if(any)n++});
var e=document.getElementById('none');if(e)e.style.display=n?'none':'block'}
chips.forEach(function(b){b.addEventListener('click',function(){apply(b.dataset.filter)})});
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function play(c,on){var v=c.querySelector('video');if(!v||still)return;if(on){if(!v.src)v.src=v.dataset.src;v.play().catch(function(){})}else{v.pause()}}
cards.forEach(function(c){c.addEventListener('mouseenter',function(){play(c,true)});c.addEventListener('mouseleave',function(){play(c,false)});
c.addEventListener('focus',function(){play(c,true)});c.addEventListener('blur',function(){play(c,false)})});
if('IntersectionObserver' in window&&matchMedia('(hover: none)').matches){var io=new IntersectionObserver(function(es){es.forEach(function(e){play(e.target,e.intersectionRatio>0.6)})},{threshold:[0,0.6]});cards.forEach(function(c){io.observe(c)})}
})();"""

# Preset page: switch between the full look and the free version.
SWITCH_JS = """(function(){var v=document.getElementById('preview');var bs=[].slice.call(document.querySelectorAll('.switch button'));
bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});v.src=b.dataset.src;v.play().catch(function(){})})})})();"""


def url(path):
    """Asset path from presets.json: absolute URL, site path, or relative to /community/."""
    if not path:
        return ""
    if path.startswith(("http://", "https://", "/")):
        return path
    return "/community/" + path.lstrip("./")


def font_ok(font):
    return any(font.lower().startswith(b.lower()) for b in BUNDLED)


def load(path=DATA):
    if not os.path.exists(path):
        return []
    with io.open(path, encoding="utf-8") as f:
        data = json.load(f)
    items = data.get("presets", data) if isinstance(data, dict) else data
    seen, presets = set(), []
    for p in items:
        pid = p["id"]
        assert re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", pid), f"bad preset id {pid!r}"
        assert pid not in seen, f"duplicate preset id {pid}"
        assert not pid.endswith("-caption-presets") and pid != "index", f"preset id {pid} clashes with a gallery page"
        seen.add(pid)
        cat = p.get("category", "other")
        if cat not in CATEGORIES:
            cat = "other"
        pro = [x for x in p.get("pro", []) if x in PRO_FEATURES]
        unknown = [x for x in p.get("pro", []) if x not in PRO_FEATURES]
        assert not unknown, f"{pid}: unknown pro feature {unknown}"
        presets.append({**p, "category": cat, "pro": pro, "fonts": p.get("fonts", []),
                        "aspect": "16:9" if p.get("aspect") == "16:9" else "9:16",
                        "added": p.get("added") or date.today().isoformat()})
    # Newest first, then by name, so the gallery order is stable between builds.
    # Panel order first (featured looks carry an order), then newest, then by name.
    presets.sort(key=lambda p: p["name"].lower())
    presets.sort(key=lambda p: p["added"], reverse=True)
    presets.sort(key=lambda p: p["order"] if isinstance(p.get("order"), (int, float)) else float("inf"))
    return presets


def read_settings(p):
    """The .cgpreset settings for the 'What this preset uses' table, when the file is in the repo."""
    path = url(p.get("file", ""))
    if not path.startswith("/"):
        return {}
    try:
        with io.open(path.lstrip("/"), encoding="utf-8") as f:
            data = json.load(f)
        return data.get("settings", {}) if isinstance(data, dict) else {}
    except (OSError, ValueError):
        return {}


def uses_rows(p, s):
    rows = []
    if p["fonts"]:
        rows.append(("Font", ", ".join(escape(f) for f in p["fonts"])))
    case = s.get("textCase") or s.get("gCase")
    if case in CASES:
        rows.append(("Letter case", CASES[case]))
    lo, hi = s.get("gMinWords"), s.get("gMaxWords")
    if isinstance(hi, (int, float)):
        words = f"{int(lo)} to {int(hi)}" if isinstance(lo, (int, float)) and lo != hi else f"Up to {int(hi)}"
        lines = s.get("gMaxLines")
        rows.append(("Words on screen", words + (f", {int(lines)} line{'s' if lines != 1 else ''} max" if isinstance(lines, (int, float)) else "")))
    if s.get("karaoke"):
        mode = "a pill behind the spoken word" if s.get("hlMode") == "pill" else "the spoken word changes colour"
        colour = s.get("hlColor")
        sw = f'<span class="swatch" style="background:{escape(colour)}"></span>{escape(colour)} · ' if isinstance(colour, str) and re.fullmatch(r"#[0-9A-Fa-f]{6}", colour) else ""
        rows.append(("Highlight", sw + mode))
    if isinstance(s.get("gStroke"), (int, float)):
        rows.append(("Outline", "Yes" if s["gStroke"] > 0 else "None"))
    if isinstance(s.get("gBoxOpacity"), (int, float)) and s["gBoxOpacity"] > 0:
        rows.append(("Background box", f"{int(s['gBoxOpacity'])}% opacity"))
    for f in p["pro"]:
        rows.append((PRO_FEATURES[f][0], "Yes (Pro)"))
    rows.append(("Preview made for", "Vertical video (9:16)" if p["aspect"] == "9:16" else "Wide video (16:9)"))
    return rows


def tags(p, small=False):
    t = []
    if p["pro"]:
        t.append('<span class="tag pro">Has Pro features</span>')
    else:
        t.append('<span class="tag free">Free</span>')
    missing = [f for f in p["fonts"] if not font_ok(f)]
    if missing:
        t.append(f'<span class="tag font">Needs font: {escape(missing[0])}</span>')
    elif not small:
        t.append('<span class="tag">Works out of the box</span>')
    if not small:
        t.append(f'<span class="tag">{CATEGORIES[p["category"]][0]}</span>')
    return "".join(t)


def card(p):
    wide = " wide" if p["aspect"] == "16:9" else ""
    still = escape(url(p.get("still", "")), quote=True)
    prev = escape(url(p.get("preview", "")), quote=True)
    video = f'<video muted loop playsinline preload="none" data-src="{prev}" poster="{still}" aria-hidden="true"></video>' if prev else ""
    return (f'<a class="card" href="/presets/{p["id"]}.html" data-cat="{p["category"]}" data-pro="{1 if p["pro"] else 0}">'
            f'<div class="media{wide}"><img src="{still}" alt="{escape(p["name"], quote=True)} caption preset" loading="lazy" width="360" height="{640 if not wide else 203}">{video}</div>'
            f'<div class="body"><p class="name">{escape(p["name"])}</p><p class="desc">{escape(p.get("description", ""))}</p>{tags(p, small=True)}</div></a>')


def head(title, desc, canonical, css, image=None, schema=None, ptype="website"):
    img = f'<meta property="og:image" content="{SITE}{escape(image, quote=True)}">\n<meta name="twitter:card" content="summary_large_image">' if image and image.startswith("/") else '<meta name="twitter:card" content="summary">'
    ld = f'<script type="application/ld+json">{json.dumps(schema, ensure_ascii=False)}</script>' if schema else ""
    return f"""<!doctype html>
<html lang="en">
<head>
<link rel="stylesheet" href="/analytics.css">
<script defer src="/analytics.js"></script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/img/captions-gen-logo.svg" type="image/svg+xml">
<link rel="icon" href="/img/favicon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<title>{escape(title)}</title>
<meta name="description" content="{escape(desc, quote=True)}">
<link rel="canonical" href="{canonical}">
<meta property="og:title" content="{escape(title, quote=True)}">
<meta property="og:description" content="{escape(desc, quote=True)}">
<meta property="og:url" content="{canonical}">
<meta property="og:type" content="{ptype}">
{img}
{ld}
<style>{css}{PAGE_CSS}</style>
</head>"""


def breadcrumbs(*crumbs):
    items = [{"@type": "ListItem", "position": i + 1, "name": n, "item": u} for i, (n, u) in enumerate(crumbs)]
    return {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": items}


def crumb_html(*crumbs):
    parts = [f'<a href="{u}">{escape(n)}</a>' for n, u in crumbs[:-1]]
    return '<p class="breadcrumbs">' + " / ".join(parts) + f'<span class="here"> / {escape(crumbs[-1][0])}</span></p>'


def write(name, html):
    with io.open(os.path.join(OUT, name), "w", encoding="utf-8", newline="") as f:
        f.write(html)


def preset_page(p, all_presets, ctx):
    name, desc = p["name"], p.get("description", "").strip()
    label = CATEGORIES[p["category"]][0].lower()
    h1 = f"{name}: {label} caption preset for Premiere Pro"
    title = f"{name} caption preset for Premiere Pro (free) | Captions Gen"
    meta = (desc + " " if desc else "") + "Free download for Captions Gen. Works in Premiere Pro and After Effects on Windows."
    canonical = f"{SITE}/presets/{p['id']}.html"
    wide = p["aspect"] == "16:9"
    still, prev, prev_free = url(p.get("still", "")), url(p.get("preview", "")), url(p.get("previewFree", ""))
    file = url(p.get("file", f"presets/{p['id']}.cgpreset"))
    author = p.get("author") or {"name": "Captions Gen"}
    author_html = escape(author.get("name", "Captions Gen"))
    if author.get("url"):
        author_html = f'<a href="{escape(author["url"], quote=True)}" rel="nofollow ugc noopener" target="_blank">{author_html}</a>'
    video = (f'<video id="preview" src="{escape(prev, quote=True)}" poster="{escape(still, quote=True)}" autoplay muted loop playsinline aria-label="{escape(name, quote=True)} caption preset preview"></video>'
             if prev else f'<img src="{escape(still, quote=True)}" alt="{escape(name, quote=True)} caption preset">')
    switch = ""
    if p["pro"] and prev and prev_free:
        switch = (f'<div class="switch" role="group" aria-label="Preview"><button type="button" aria-pressed="true" data-src="{escape(prev, quote=True)}">Full look</button>'
                  f'<button type="button" aria-pressed="false" data-src="{escape(prev_free, quote=True)}">Free version</button></div><script>{SWITCH_JS}</script>')
    pro_box = ""
    if p["pro"]:
        items = "".join(f"<li><strong>{PRO_FEATURES[f][0]}</strong> {PRO_FEATURES[f][1]}</li>" for f in p["pro"])
        pro_box = (f'<div class="pro-box"><p class="t">Has Pro features · Works free</p><ul>{items}</ul>'
                   f'<p>Without Pro you still get the rest of this look: font, colours and animation. The Pro parts switch on with Captions Gen Pro.</p></div>')
    missing = [f for f in p["fonts"] if not font_ok(f)]
    font_note = ""
    if missing:
        links = ", ".join(f'<a href="https://fonts.google.com/?query={escape(f.replace(" ", "+"), quote=True)}" rel="noopener" target="_blank">{escape(f)}</a>' for f in missing)
        font_note = f'<p class="note"><b>Font:</b> this preset uses {links}, which Captions Gen doesn\'t install. Without it you get the closest installed font. Install the font, then reopen Premiere Pro.</p>'
    rows = "".join(f"<tr><th scope=\"row\">{k}</th><td>{v}</td></tr>" for k, v in uses_rows(p, read_settings(p)))
    same = [q for q in all_presets if q["id"] != p["id"] and q["category"] == p["category"]]
    others = [q for q in all_presets if q["id"] != p["id"] and q not in same]
    similar = (same + others)[:3]
    sim_html = f'<h2 id="similar">Similar presets</h2><div class="grid">{"".join(card(q) for q in similar)}</div>' if similar else ""
    cat_link = ctx["category_pages"].get(p["category"])
    more_link = f'<a href="/presets/{cat_link}">More {label} presets</a> · ' if cat_link else ""
    schema = [{
        "@context": "https://schema.org", "@type": "CreativeWork", "name": f"{name} caption preset",
        "description": desc or meta, "url": canonical, "inLanguage": "en", "isAccessibleForFree": True,
        "dateCreated": p["added"], "genre": CATEGORIES[p["category"]][1],
        "author": {"@type": "Organization" if author.get("name", "Captions Gen") == "Captions Gen" else "Person", "name": author.get("name", "Captions Gen"), **({"url": author["url"]} if author.get("url") else {})},
        "publisher": {"@type": "Organization", "name": "Captions Gen", "url": SITE},
        "encodingFormat": "application/json", "keywords": ", ".join([label, "captions", "Premiere Pro", *p.get("tags", [])]),
        **({"image": SITE + still} if still.startswith("/") else {}),
        **({"video": {"@type": "VideoObject", "name": f"{name} caption preset preview", "description": desc or meta,
                      "contentUrl": SITE + prev, "thumbnailUrl": SITE + still, "uploadDate": p["added"]}} if prev.startswith("/") and still.startswith("/") else {}),
    }, breadcrumbs(("Home", f"{SITE}/"), ("Caption presets", f"{SITE}/presets/"), (name, canonical))]
    featured_line = ('<p class="small">Using Captions Gen 2.0? This look is also in the panel\'s Featured row under Your presets: click <strong>Add</strong>.</p>' if p.get("featured") else "")
    featured_step = (" Or, in version 2.0, click <strong>Add</strong> on it in the Featured row." if p.get("featured") else "")
    added = date.fromisoformat(p["added"]).strftime("%d %B %Y").lstrip("0")
    body = f"""<body class="guide">
<a class="skip-link" href="#guide-content">Skip to preset</a>
{ctx['nav']}
<main id="guide-content" tabindex="-1"><article><div class="col" style="max-width:900px">
{crumb_html(("Home", "/"), ("Caption presets", "/presets/"), (name, ""))}
<h1>{escape(h1)}</h1>
<div class="meta">By {author_html} · Added <time datetime="{p['added']}">{added}</time></div>
<div class="preset-top{' wide' if wide else ''}">
<div><div class="player{' wide' if wide else ''}" style="background:#0d0d10 url('{escape(still, quote=True)}') center/cover">{video}</div>{switch}</div>
<div class="get">
<p class="lede">{escape(desc)}</p>
<p>{tags(p)}</p>
<a class="btn" href="{escape(file, quote=True)}" download="{escape(p['id'], quote=True)}.cgpreset">Download preset</a>
<p class="small">Free. A small .cgpreset file for the Captions Gen panel.</p>
{featured_line}
{pro_box}
</div>
</div>
{font_note}
<h2 id="how-to-use">How to use this preset</h2>
<ol class="steps">
<li><strong>Install Captions Gen</strong> if you don't have it yet. It's free, for Premiere Pro and After Effects on Windows. <a href="{ctx['free']}">Download Captions Gen</a>.</li>
<li><strong>Add the preset.</strong> In the Captions Gen panel, open the <strong>Presets</strong> tab, click <strong>Import</strong> next to Your presets and pick the file you downloaded.{featured_step}</li>
<li><strong>Make captions.</strong> Select your clip, pick <strong>{escape(name)}</strong> and press <strong>Generate</strong>. Change anything you like in Customize.</li>
</ol>
<h2 id="what-it-uses">What this preset uses</h2>
<div class="table-wrap"><table class="uses"><tbody>{rows}</tbody></table></div>
{sim_html}
<p>{more_link}<a href="/presets/">All caption presets</a> · <a href="/blog/premiere-pro-caption-presets.html">How caption presets work in Premiere Pro</a></p>
{ctx['closing']}
</div></article></main>
{ctx['footer']}
</body>
</html>
"""
    write(p["id"] + ".html", head(title, meta, canonical, ctx["css"], still, schema, "article") + "\n" + body)


def list_page(filename, presets, ctx, h1, title, desc, lede, crumbs, show_chips):
    canonical = f"{SITE}/presets/{'' if filename == 'index.html' else filename}"
    free = [p for p in presets if not p["pro"]]
    pro = [p for p in presets if p["pro"]]
    chips = ""
    if show_chips:
        cats = [c for c in CATEGORIES if any(p["category"] == c for p in presets)]
        chips = ('<div class="chips" role="group" aria-label="Filter presets"><button class="chip" type="button" data-filter="all" aria-pressed="true">All</button>'
                 + "".join(f'<button class="chip" type="button" data-filter="{c}" aria-pressed="false">{CATEGORIES[c][0]}</button>' for c in cats)
                 + ('<button class="chip" type="button" data-filter="pro" aria-pressed="false">Has Pro features</button>' if pro else "") + "</div>")
        cat_links = [f'<a href="/presets/{ctx["category_pages"][c]}">{CATEGORIES[c][1]}</a>' for c in cats if c in ctx["category_pages"]]
        if cat_links:
            chips += '<p class="section-note">Browse by style: ' + " · ".join(cat_links) + "</p>"
    sections = ""
    if free:
        sections += f'<section class="gal-section"><h2 id="free-looks">Free looks</h2><p class="section-note">Everything in these presets works in the free version of Captions Gen.</p><div class="grid">{"".join(card(p) for p in free)}</div></section>'
    if pro:
        sections += (f'<section class="gal-section"><h2 id="pro-looks">Looks with Pro features</h2><p class="section-note">These work free too: you get the font, colours and animation. '
                     f'Word Emphasis, emojis, speaker colours or motion tracking switch on with Captions Gen Pro.</p><div class="grid">{"".join(card(p) for p in pro)}</div></section>')
    items = [{"@type": "ListItem", "position": i + 1, "url": f"{SITE}/presets/{p['id']}.html", "name": f"{p['name']} caption preset"} for i, p in enumerate(presets)]
    schema = [{"@context": "https://schema.org", "@type": "CollectionPage", "name": h1, "description": desc, "url": canonical,
               "mainEntity": {"@type": "ItemList", "numberOfItems": len(items), "itemListElement": items}},
              breadcrumbs(*[(n, SITE + u) for n, u in crumbs[:-1]], (crumbs[-1][0], canonical))]
    first_still = url(presets[0].get("still", "")) if presets else None
    body = f"""<body class="guide">
<a class="skip-link" href="#guide-content">Skip to presets</a>
{ctx['nav']}
<main id="guide-content" tabindex="-1"><article><div class="col" style="max-width:1040px">
{crumb_html(*crumbs)}
<h1>{escape(h1)}</h1>
<p class="gal-lede">{lede}</p>
{chips}
{sections}
<p class="empty" id="none">No presets match this filter.</p>
<div class="box">
<p class="t">How to use a preset</p>
<p>Open a preset and click <strong>Download preset</strong>. Then, in the Captions Gen panel, open the <strong>Presets</strong> tab and click <strong>Import</strong> next to Your presets. A few featured looks are also in the panel itself (version 2.0): click <strong>Add</strong>. Every preset is a starting point: change the font, colours or animation in Customize and save it as your own.</p>
</div>
{ctx['closing']}
</div></article></main>
{ctx['footer']}
<script>{GALLERY_JS}</script>
</body>
</html>
"""
    write(filename, head(title, desc, canonical, ctx["css"], first_still, schema) + "\n" + body)


def generate(css, nav, footer, closing, free_url, data=DATA):
    """Write the gallery. Returns [(url, lastmod), ...] for the sitemap; [] when there is no data."""
    presets = load(data)
    if not presets:
        return []
    os.makedirs(OUT, exist_ok=True)
    counts = {c: sum(p["category"] == c for p in presets) for c in CATEGORIES}
    ctx = {"css": css, "nav": nav, "footer": footer, "closing": closing, "free": free_url,
           "category_pages": {c: f"{c}-caption-presets.html" for c, n in counts.items() if n >= MIN_CATEGORY and c != "other"}}
    newest = max(p["added"] for p in presets)
    urls = [(f"{SITE}/presets/", newest)]
    list_page("index.html", presets, ctx,
              "Free caption presets for Premiere Pro",
              "Free Caption Presets for Premiere Pro & After Effects | Captions Gen",
              f"{len(presets)} free caption presets for Captions Gen: bold, gaming, podcast, minimal and karaoke looks for Premiere Pro and After Effects. Download one and use it in seconds.",
              "Ready-made caption looks for the Captions Gen panel. Pick one you like, download it, and use it on your next video in Premiere Pro or After Effects. All of them are free.",
              (("Home", "/"), ("Caption presets", "")), True)
    for c, fname in ctx["category_pages"].items():
        sub = [p for p in presets if p["category"] == c]
        label, plural, lede = CATEGORIES[c]
        list_page(fname, sub, ctx, f"{plural} for Premiere Pro", f"{plural} for Premiere Pro (free) | Captions Gen",
                  f"{len(sub)} free {label.lower()} caption presets for Captions Gen in Premiere Pro and After Effects. {lede}",
                  escape(lede) + " Free to download.", (("Home", "/"), ("Caption presets", "/presets/"), (plural, "")), False)
        urls.append((f"{SITE}/presets/{fname}", max(p["added"] for p in sub)))
    for p in presets:
        preset_page(p, presets, ctx)
        urls.append((f"{SITE}/presets/{p['id']}.html", p.get("modified", p["added"])))
    print("community presets:", len(presets), "pages,", len(ctx["category_pages"]), "category pages")
    return urls
