# usage: python tools/setmod.py FILE SLUG DATE  -> sets modified= for that guide
import sys, re
f, slug, d = sys.argv[1:4]
s = open(f, encoding="utf-8").read()
m = re.search(r"""\[['"]%s['"]\]\s*=\s*(?:dict\(|\{)""" % re.escape(slug), s)
end = s.find('\n)', m.end())
block = s[m.end():end]
nb, n = re.subn(r"""(["']?modified["']?\s*[=:]\s*)["'][\d-]+["']""", r"\g<1>'%s'" % d, block, count=1)
if not n:
    nb = "\nmodified='%s',%s" % (d, block) if "dict(" in m.group(0) else block
s = s[:m.end()] + nb + s[end:]
open(f, "w", encoding="utf-8", newline="").write(s)
print("modified", slug, n)
