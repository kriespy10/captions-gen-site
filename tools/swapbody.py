# Replace one guide's body (and optionally other simple fields) in its source file.
# usage: python tools/swapbody.py FILE SLUG NEWBODY.py   (NEWBODY.py defines BODY, optional FAQ/MODIFIED)
import sys, re, runpy
f, slug, newf = sys.argv[1:4]
src = open(f, encoding="utf-8").read()
m = re.search(r"""(?:POSTS|P|P3|AE_POSTS)\[['"]%s['"]\]\s*=\s*(?:dict\(|\{)""" % re.escape(slug), src)
assert m, slug
start = m.end()
bm = re.search(r'''(["']?body["']?\s*[=:]\s*)(?:[a-z_]+\([^\n]*\n)?''', src[start:])
i = src.index('body', start)
# body value runs from after 'body=' / '"body":' to the closing triple quote that ends it
k = re.compile(r'''["']?body["']?\s*[=:]\s*''').match(src, i)
assert k, "body key"
vstart = k.end()
vend = src.index('"""', src.index('"""', vstart) + 3) + 3
new = runpy.run_path(newf)
src = src[:vstart] + new["BODY_SRC"] + src[vend:]
open(f, "w", encoding="utf-8", newline="").write(src)
print("swapped", slug)
