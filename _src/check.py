#!/usr/bin/env python3
"""Static integrity checks for the built site. Run: python3 _src/check.py (from repo root or anywhere)."""
import os, re, json, sys, xml.dom.minidom, html
from urllib.parse import urlparse, unquote
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://omar-osama-ali.github.io"
errs = []
def bad(m): errs.append(m)
pages = []
for d, _, fs in os.walk(ROOT):
    if set(os.path.relpath(d, ROOT).split(os.sep)) & {"_src", "node_modules", ".git", "docs", "assets", "links", "WEBSITE_OPTIMIZATION"}: continue
    for f in fs:
        if f.endswith(".html"): pages.append(os.path.join(d, f))
def route(p):
    r = "/" + os.path.relpath(p, ROOT).replace("\\", "/")
    return "/" if r == "/index.html" else (r[:-10] if r.endswith("/index.html") else r)
def resolve(page, ref):
    u = urlparse(ref)
    if u.scheme or ref.startswith(("#", "mailto:", "tel:", "data:", "//")): return None
    path = unquote(u.path)
    base = os.path.dirname(page)
    t = os.path.normpath(os.path.join(base, path))
    if path.endswith("/") or os.path.isdir(t): t = os.path.join(t, "index.html")
    return t
for p in pages:
    s = open(p, encoding="utf-8").read(); r = route(p)
    for m in re.finditer(r'(?:href|src)="([^"]+)"', s):
        t = resolve(p, m.group(1))
        if t and not os.path.exists(t): bad(f"{r}: missing {m.group(1)}")
    ids = re.findall(r'\sid="([^"]+)"', s)
    if len(ids) != len(set(ids)): bad(f"{r}: duplicate ids")
    for need in ("<title>", 'name="description"', 'property="og:image"', 'name="twitter:card"', 'rel="icon"', 'rel="apple-touch-icon"', "omar-osama-primary-light.webp"):
        if need not in s: bad(f"{r}: missing {need}")
    if chr(0x2014) in s: bad(f"{r}: em dash")
    if s.count("<h1") != 1: bad(f"{r}: h1 count {s.count('<h1')}")
    if "Student and independent digital creator, Cairo" in s and r == "/": bad("home: removed text present")
    if re.search(r"student and independent digital creator", s, re.I): bad(r + ": outdated student positioning present")
    if r == "/" and "Project Index" in s: bad("home: Project Index present")
    for im in re.findall(r"<img[^>]*>", s):
        if "alt=" not in im: bad(f"{r}: img without alt")
# contact
c = open(os.path.join(ROOT, "contact/index.html"), encoding="utf-8").read()
for h in ("tel:+201200140223", "https://wa.me/201200140223", "mailto:omar.osama2011@yahoo.com", "mailto:omar.osama.ali2011@gmail.com", "https://www.linkedin.com/in/omar-osama-476351339", "https://github.com/Omar-Osama-Ali"):
    if f'href="{h}"' not in c: bad(f"contact missing {h}")
for f in ("llms.txt", "llms-full.txt", "docs/AI_CONTEXT.md"):
    t = open(os.path.join(ROOT, f), encoding="utf-8").read()
    for k in ("201200140223", "omar.osama2011@yahoo.com", "omar.osama.ali2011@gmail.com", "linkedin.com/in/omar-osama-476351339", "github.com/Omar-Osama-Ali"):
        if k not in t.replace("+20 12 00140223", "201200140223").replace("+201200140223", "201200140223"): bad(f"{f} missing {k}")
# portfolio order
order = ["bio-community", "bustan-al-daad", "flagverse", "local-chess", "ahmed-myriam", "elsayed-ellakka"]
pf = open(os.path.join(ROOT, "portfolio/index.html"), encoding="utf-8").read()
vis = re.findall(r'<article class="pcard" id="([^"]+)"', pf)
if vis != order: bad(f"portfolio visible order {vis}")
for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', pf, re.S):
    g = json.loads(m.group(1))["@graph"]
    for node in g:
        if node.get("@type") == "CollectionPage" or "itemListElement" in node and node.get("@type") == "ItemList":
            me = node.get("mainEntity") or node
            els = me.get("itemListElement") or node.get("hasPart") or []
            slugs = [re.search(r"/portfolio/([^/]+)/", json.dumps(e)).group(1) for e in els]
            if slugs != order: bad(f"JSON-LD order {slugs}")
            else: print("JSON-LD order matches visible order")
# sitemap
sm = xml.dom.minidom.parse(os.path.join(ROOT, "sitemap.xml"))
locs = [n.firstChild.data for n in sm.getElementsByTagName("loc")]
if len(locs) != len(set(locs)): bad("sitemap duplicates")
canon = set()
for p in pages:
    s = open(p, encoding="utf-8").read()
    m = re.search(r'rel="canonical" href="([^"]+)"', s)
    if m: canon.add(m.group(1))
    elif "noindex" not in s: bad(f"{route(p)} no canonical and not noindex")
if set(locs) != canon: bad(f"sitemap vs canonical mismatch: {set(locs) ^ canon}")
for l in locs:
    if not l.startswith(BASE + "/"): bad(f"sitemap non-prod {l}")
    if "404" in l or "401" in l: bad(f"sitemap includes error page {l}")
rb = open(os.path.join(ROOT, "robots.txt")).read()
if f"Sitemap: {BASE}/sitemap.xml" not in rb or "Disallow" in rb: bad("robots.txt")
# assets referenced from css
css = open(os.path.join(ROOT, "assets/css/site.css")).read()
for m in re.findall(r'url\("?([^")]+)"?\)', css):
    if not os.path.exists(os.path.normpath(os.path.join(ROOT, "assets/css", m))): bad(f"css missing {m}")
if css.count("{") != css.count("}"): bad("css brace imbalance")
print(f"pages checked: {len(pages)}, sitemap entries: {len(locs)}")
print("FAIL" if errs else "PASS"); [print(" -", e) for e in errs]; sys.exit(1 if errs else 0)
