#!/usr/bin/env python3
"""Does a redesign lose what search engines and AI assistants read? (Mithun, 31 Dec 2026: "with design change we shall
not lose the SEO, GEO and AEO abilities", svasamm#159.)

Compares every page of two static builds and lists what the new one LOST: the page itself, its title, description,
canonical, h1, headings, questions with answers, structured data types and their fields, internal links, hreflang,
words, table rows, picture alt words. A changed title or heading is shown as was -> is, so a person decides.

  yarn test:seo                                 out/ against tests/seo-baseline.json (pull requests and releases run it)
  yarn test:seo:update                          the change is meant: save the new baseline and commit it, like an approved picture
  python3 scripts/seo-guard.py OLD NEW [--page /pages/x.html]     two builds, or a saved baseline and a build
  python3 scripts/seo-guard.py --selftest

Exit 1 when anything is lost. Reading the baseline's diff in the pull request is the review.
"""
import argparse, html, json, os, re, sys
from html.parser import HTMLParser

SKIP = {"script", "style", "noscript", "svg", "header", "footer", "template"}


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.skip = 0; self.main = 0; self.cap = None; self.buf = []
        self.title = self.desc = self.canon = ""; self.robots = ""; self.lang = {}
        self.h1 = []; self.heads = []; self.words = []; self.links = set(); self.alts = set(); self.rows = 0; self.ld = []
        self.in_ld = False; self.ldbuf = []

    def handle_starttag(self, t, a):
        a = dict(a)
        if t == "meta" and a.get("name") == "description": self.desc = a.get("content", "")
        if t == "meta" and a.get("name") == "robots": self.robots = a.get("content", "")
        if t == "link" and a.get("rel") == "canonical": self.canon = a.get("href", "")
        if t == "link" and a.get("rel") == "alternate" and a.get("hreflang", a.get("hrefLang")): self.lang[a.get("hreflang", a.get("hrefLang"))] = a.get("href")
        if t == "script" and a.get("type") == "application/ld+json": self.in_ld, self.ldbuf = True, []
        if t == "main": self.main += 1
        if t in SKIP: self.skip += 1
        if t == "title" and not self.skip and not self.title: self.cap, self.buf = "title", []
        if self.main and not self.skip:
            if t in ("h1", "h2", "h3"): self.cap, self.buf = t, []
            if t == "a" and a.get("href", "").startswith("/"): self.links.add(a["href"].split("#")[0].split("?")[0] or "/")
            if t == "img" and a.get("alt"): self.alts.add(a["alt"])
            if t == "tr": self.rows += 1

    def handle_endtag(self, t):
        if t == "script" and self.in_ld:
            self.in_ld = False
            try: self.ld.append(json.loads("".join(self.ldbuf)))
            except ValueError: self.ld.append({"@type": "BROKEN"})
        if t in SKIP and self.skip: self.skip -= 1
        if t == self.cap:
            s = " ".join("".join(self.buf).split())
            if t == "title": self.title = s
            else:
                self.heads.append(s)
                if t == "h1": self.h1.append(s)
            self.cap = None
        if t == "main": self.main -= 1

    def handle_data(self, d):
        if self.in_ld: self.ldbuf.append(d)
        if self.cap: self.buf.append(d + (" " if self.cap != "title" else ""))
        if self.main and not self.skip: self.words += re.findall(r"\w+", d.lower())


def ld_facts(ld):
    """Every type, the fields it carries, and every question answered."""
    types, qs = set(), {}
    def walk(x):
        if isinstance(x, list): [walk(i) for i in x]
        elif isinstance(x, dict):
            t = x.get("@type")
            for one in (t if isinstance(t, list) else [t] if t else []):
                types.update(f"{one}.{k}" for k in x if not k.startswith("@")); types.add(one)
            if t == "Question": qs[x.get("name", "")] = str((x.get("acceptedAnswer") or {}).get("text", ""))
            [walk(v) for v in x.values()]
    walk(ld)
    return types, qs


FIELDS = ("title", "desc", "canon", "robots", "h1", "heads", "rows")


def save(out, to):
    d = {u: p and {**{k: getattr(p, k) for k in FIELDS}, "links": sorted(p.links), "alts": sorted(p.alts), "types": sorted(p.types), "qs": p.qs, "lang": p.lang, "words": len(p.words)} for u, p in read(out).items()}
    json.dump(d, open(to, "w"), indent=1, ensure_ascii=False, sort_keys=True); print(f"{len(d)} pages saved to {to}")


def read(out):
    if out.endswith(".json"):
        pages = {}
        for u, d in json.load(open(out)).items():
            p = Page()
            for k, v in d.items(): setattr(p, k, set(v) if k in ("links", "alts", "types") else [0] * v if k == "words" else v)
            pages[u] = p
        return pages
    pages = {}
    for loc in re.findall(r"<loc>https?://[^/<]+([^<]*)</loc>", open(os.path.join(out, "sitemap.xml")).read()):
        u = loc or "/"
        f = os.path.join(out, "index.html" if u == "/" else u.lstrip("/") + ".html")
        if not os.path.exists(f): f = os.path.join(out, u.lstrip("/"))  # some guides are exported as x.html, not x.html.html
        if not os.path.isfile(f): sys.exit(f"{u} is in the sitemap and has no file in {out}: the check would be blind to it")
        p = Page(); p.feed(open(f, encoding="utf-8").read()); p.types, p.qs = ld_facts(p.ld); pages[u] = p
    return pages


def squash(s): return re.sub(r"\W+", "", html.unescape(s).lower())


def lost(o, n):
    if n is None: return {"page": "gone from the sitemap or the build"}
    r = {}
    for k in ("title", "desc", "canon", "robots"):
        if getattr(o, k) != getattr(n, k): r[k] = f"{getattr(o, k)!r} -> {getattr(n, k)!r}"
    if [squash(x) for x in o.h1] != [squash(x) for x in n.h1]: r["h1"] = f"{o.h1} -> {n.h1}"
    if len(n.h1) != 1: r["h1 count"] = str(len(n.h1))
    have = {squash(x) for x in n.heads}
    h = [x for x in dict.fromkeys(o.heads) if squash(x) not in have]
    if h: r["headings"] = " | ".join(h)
    for name, a, b in (("structured data", o.types, n.types), ("questions", set(o.qs), set(n.qs)), ("links", o.links, n.links), ("hreflang", set(o.lang.items()), set(n.lang.items()))):
        if a - b: r[name] = ", ".join(sorted(map(str, a - b)))
    ch = [q for q in o.qs if q in n.qs and o.qs[q] != n.qs[q]]
    if ch: r["answers changed"] = " | ".join(ch)
    if len(n.words) < len(o.words) * 0.95: r["words"] = f"{len(o.words)} -> {len(n.words)}"
    if n.rows < o.rows: r["table rows"] = f"{o.rows} -> {n.rows}"
    if len(n.alts) < len(o.alts): r["picture words"] = f"{len(o.alts)} -> {len(n.alts)}"
    return r


def selftest():
    def pg(s): p = Page(); p.feed(s); p.types, p.qs = ld_facts(p.ld); return p
    a = '<title>T</title><meta name="description" content="d"><link rel="canonical" href="c"><script type="application/ld+json">{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Q1","acceptedAnswer":{"@type":"Answer","text":"A"}}]}</script><main><h1>One <br>two</h1><h2>Steel</h2><p>%s</p><a href="/x#y">x</a><table><tr></tr></table><img alt="k"></main>' % ("word " * 100)
    assert lost(pg(a), pg(a)) == {}
    for cut, kind in (("<h2>Steel</h2>", "headings"), ('<a href="/x#y">x</a>', "links"), ("<title>T</title>", "title"), ("<tr></tr>", "table rows"), ("word " * 40, "words"), ('{"@type":"Question","name":"Q1","acceptedAnswer":{"@type":"Answer","text":"A"}}', "questions"), ('<img alt="k">', "picture words")):
        assert kind in lost(pg(a), pg(a.replace(cut, "", 1))), kind
    assert lost(pg(a), None)
    print("selftest ok")


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("old", nargs="?"); ap.add_argument("new", nargs="?")
    ap.add_argument("--page"); ap.add_argument("--save"); ap.add_argument("--selftest", action="store_true")
    a = ap.parse_args()
    if a.selftest: return selftest()
    if a.save: return save(a.old, a.save)
    o, n, bad = read(a.old), read(a.new), 0
    for u, p in o.items():
        if a.page and u != a.page: continue
        for kind, what in lost(p, n.get(u)).items():
            bad += 1
            print(f"LOST  {u}  {kind}: {what[:400]}")
    print(f"{len(o)} pages before, {len(n)} now; new: {' '.join(sorted(set(n) - set(o))) or 'none'}; {bad} losses to look at")
    sys.exit(bool(bad))


if __name__ == "__main__": main()
