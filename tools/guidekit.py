# -*- coding: utf-8 -*-
"""Building blocks for the plain-English guide layout (Dec 2026).
Styles live in genblog.py READABLE_CSS."""

def quick(answer, *points):
    """Plain-English answer box right under the title."""
    pts = "".join(f"<li>{p}</li>" for p in points)
    return f'<div class="quick"><p class="t">Quick answer</p><p class="a">{answer}</p>' + (f"<ul>{pts}</ul>" if pts else "") + "</div>"

def stats(*items):
    """Big-number cards: stats(("648", "dropped frames"), ...)."""
    return '<div class="stats">' + "".join(f'<div class="stat"><b>{n}</b><span>{l}</span></div>' for n, l in items) + "</div>"

def steps(*items):
    return '<ol class="steps">' + "".join(f"<li>{i}</li>" for i in items) + "</ol>"

def more(summary, html):
    """Fold-away extra detail. Stays in the HTML for search and AI readers."""
    return f'<details class="more"><summary>{summary}</summary><div>{html}</div></details>'

def tip(text):
    return f'<p class="tip"><b>Tip:</b> {text}</p>'

def note(text):
    return f'<p class="note"><b>Note:</b> {text}</p>'
