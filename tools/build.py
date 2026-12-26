#!/usr/bin/env python3
"""Run after editing any page:  python3 tools/build.py
English pages are the source. This writes the French pages (fr/), structured data, Markdown copies,
llms.txt, the search indexes and the sitemap. It stops if any translatable text has no French."""
import glob, html, json, os, re, subprocess, sys
from html.parser import HTMLParser
sys.dont_write_bytecode = True
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
sys.path.insert(0, "tools")
from htmlspans import parse

BASE = "https://doc.raghim.com/"
SECTIONS = [("Use Raghim", "Utiliser Raghim", ["what-is-raghim", "using-raghim", "first-flow"]),
            ("Build", "Développer", ["api-quickstart", "mcp-setup", "integration-guide", "examples", "api-reference"]),
            ("Self-host", "Auto-hébergement", ["quick-start", "deployment-guide", "configuration", "best-practices", "troubleshooting"]),
            ("Security", "Sécurité", ["security-guide"])]
PAGES = ["index"] + [p for s in SECTIONS for p in s[2]]
FR = json.load(open("assets/js/translations.json", encoding="utf-8"))["fr"]

def read(f):
    return open(f, encoding="utf-8").read()

def write(f, s):
    open(f, "w", encoding="utf-8").write(s)

def french(key):
    d = FR
    for part in key.split("."):
        d = d.get(part) if isinstance(d, dict) else None
    return d if isinstance(d, str) else None

def plain(s):
    return " ".join(html.unescape(re.sub(r"<[^>]+>", "", s)).split())

def url(name, lang):
    return BASE + ("fr/" if lang == "fr" else "") + ("" if name == "index" else name + ".html")

def translate(src, missing):
    edits = []
    def visit(e):
        key = e.attrs.get("data-translate")
        if key:
            value, english = french(key), src[e.inner:e.inner_end]
            if value is None:
                missing.add(key)
            elif not any("data-translate" in c.attrs for d in e.children for c in d.walk()):
                for code in re.findall(r"<code>.*?</code>", english, re.S):
                    text = code[6:-7]
                    if code not in value and text in value:
                        value = value.replace(text, code, 1)
                edits.append((e.inner, e.inner_end, value))
                return
        for c in e.children:
            visit(c)
    visit(parse(src))
    for a, b, v in sorted(edits, reverse=True):
        src = src[:a] + v + src[b:]
    return src

def head(src, name, lang):
    """Canonical, language alternates and structured data, replacing what an earlier run wrote."""
    src = re.sub(r"\s*<!--build-->.*?<!--/build-->", "", src, flags=re.S)
    title = plain(re.search(r"<title[^>]*>(.*?)</title>", src, re.S)[1])
    m = re.search(r'<meta name="description" content="([^"]*)"', src)
    desc = html.unescape(m[1]) if m else title
    data = {"@context": "https://schema.org", "@type": "WebSite" if name == "index" else "TechArticle",
            "name": title, "headline": title, "description": desc, "inLanguage": lang, "url": url(name, lang),
            "publisher": {"@type": "Organization", "name": "Raghim", "url": "https://www.raghim.com"}}
    section = next((s for s in SECTIONS if name in s[2]), None)
    if section:
        data["breadcrumb"] = {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Docs", "item": url("index", lang)},
            {"@type": "ListItem", "position": 2, "name": section[1 if lang == "fr" else 0]},
            {"@type": "ListItem", "position": 3, "name": title, "item": url(name, lang)}]}
    block = "\n    <!--build-->\n" + "".join(
        f'    <link rel="alternate" hreflang="{l}" href="{url(name, l)}">\n' for l in ("en", "fr"))
    block += f'    <link rel="alternate" type="text/markdown" href="{url(name, lang) if name != "index" else BASE + ("fr/" if lang == "fr" else "")}{"index.md" if name == "index" else ""}">\n' if name == "index" else \
             f'    <link rel="alternate" type="text/markdown" href="{url(name, lang)[:-5]}.md">\n'
    block += '    <script type="application/ld+json">' + json.dumps(data, ensure_ascii=False).replace("</", "<\\/") + "</script>\n    <!--/build-->"
    src = re.sub(r'(<link rel="canonical" href=")[^"]*', lambda m: m[1] + url(name, lang), src)
    src = re.sub(r'(<meta property="og:url" content=")[^"]*', lambda m: m[1] + url(name, lang), src)
    return src.replace("\n</head>", block + "\n</head>")

class Markdown(HTMLParser):
    def __init__(self, base, tabs=None):
        super().__init__()
        self.tabs, self.head_row = tabs or {}, False
        self.base, self.out, self.skip, self.pre, self.href, self.cells = base, [], 0, False, None, None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if self.skip or tag in ("script", "style", "nav", "button", "svg") or "page-nav" in (a.get("class") or ""):
            if tag not in ("br", "img", "input", "meta", "link", "hr"):
                self.skip += 1
            return
        if tag == "table": self.head_row = True
        panel = (a.get("id") or "")[4:] if "mcp-panel" in (a.get("class") or "") else ""
        if panel in self.tabs:
            self.out.append("\n\n### " + self.tabs[panel] + "\n\n")
            return
        if re.fullmatch(r"h[1-6]", tag): self.out.append("\n\n" + "#" * int(tag[1]) + " ")
        elif tag in ("p", "div", "section", "ul", "ol", "table"): self.out.append("\n\n")
        elif tag == "li": self.out.append("\n- ")
        elif tag == "br": self.out.append("\n")
        elif tag == "pre": self.pre = True; self.out.append("\n\n```\n")
        elif tag == "code" and not self.pre: self.out.append("`")
        elif tag == "a" and a.get("href"): self.href = a["href"]; self.out.append("[")
        elif tag == "tr": self.cells = 0; self.out.append("\n|")
        elif tag in ("td", "th"): self.cells += 1; self.out.append(" ")
    def handle_endtag(self, tag):
        if self.skip:
            self.skip -= 1
            return
        if tag == "pre": self.pre = False; self.out.append("\n```\n")
        elif tag == "code" and not self.pre: self.out.append("`")
        elif tag == "a" and self.href:
            h = self.href
            if not re.match(r"[a-z]+:", h): h = self.base + h.lstrip("/")
            self.out.append(f"]({h})"); self.href = None
        elif tag in ("td", "th"): self.out.append(" |")
        elif tag == "tr" and self.head_row:
            self.out.append("\n|" + " --- |" * self.cells); self.head_row = False
    def handle_data(self, data):
        if not self.skip:
            self.out.append(data if self.pre else re.sub(r"\s+", " ", data))
    def text(self):
        parts = re.split(r"(```\n.*?\n```)", "".join(self.out), flags=re.S)
        parts[::2] = [re.sub(r"\n{3,}", "\n\n", re.sub(r"(?m)^[ \t]+|[ \t]+$", "", p)) for p in parts[::2]]
        return "".join(parts).strip() + "\n"

def search_index(folder, lang):
    entries = []
    for name in PAGES:
        src = read(f"{folder}{name}.html")
        body = re.search(r"<main.*?</main>", src, re.S)[0]
        h1 = re.search(r"<h1[^>]*>(.*?)</h1>", body, re.S)
        page = plain(h1[1]) if h1 else name
        section = next((s[1 if lang == "fr" else 0] for s in SECTIONS if name in s[2]), "")
        for part in re.split(r"(?=<h[23]\b)", body):
            m = re.match(r'<h[23]([^>]*)>(.*?)</h[23]>', part, re.S)
            if m:
                anchor = re.search(r'id="([^"]+)"', m[1])
                entries.append({"page": page, "section": section, "heading": plain(m[2]),
                                "url": name + ".html" + ("#" + anchor[1] if anchor else ""), "text": plain(part)[:600]})
        entries.append({"page": page, "section": section, "heading": page, "url": name + ".html", "text": plain(body)[:300]})
    write(f"assets/search-index{'.fr' if lang == 'fr' else ''}.json", json.dumps(entries, ensure_ascii=False, separators=(",", ":")))

subprocess.run([sys.executable, "tools/build-nav.py"], check=True)
os.makedirs("fr", exist_ok=True)
missing = set()
for name in PAGES:
    english = head(read(name + ".html"), name, "en")
    write(name + ".html", english)
    page = translate(english, missing).replace('<html lang="en">', '<html lang="fr">')
    page = re.sub(r'(href|src)="assets/', r'\1="/assets/', page)
    desc = french(f"text.{name.replace('-', '_')}.description")
    if desc:
        page = re.sub(r'(<meta (?:name|property)="(?:og:)?description" content=")[^"]*', lambda m: m[1] + html.escape(desc), page)
    write(f"fr/{name}.html", head(page, name, "fr"))
if missing:
    sys.exit("No French for: " + ", ".join(sorted(missing)))

for folder, lang in (("", "en"), ("fr/", "fr")):
    search_index(folder, lang)
    docs = {}
    for name in PAGES:
        source = read(f"{folder}{name}.html")
        tabs = {k: plain(v) for k, v in re.findall(r'<button[^>]*data-tab="([^"]+)"[^>]*>(.*?)</button>', source)}
        converter = Markdown(BASE + folder, tabs)
        converter.feed(re.search(r"<main.*?</main>", source, re.S)[0])
        docs[name] = converter.text()
        write(f"{folder}{name}.md", docs[name])
    fr = lang == "fr"
    index = ["# Raghim documentation" if not fr else "# Documentation Raghim", "",
             "> " + ("Raghim answers questions about your documents and runs agent flows, hosted or on your own servers."
                     if not fr else "Raghim répond aux questions sur vos documents et exécute des flux d’agents, hébergé ou sur vos serveurs.")]
    for section in SECTIONS:
        index += ["", "## " + section[1 if fr else 0], ""]
        for name in section[2]:
            title = docs[name].split("\n", 1)[0].lstrip("# ")
            index.append(f"- [{title}]({BASE}{folder}{name}.md)")
    if not fr:
        index += ["", "## Optional", "", f"- [Documentation en français]({BASE}fr/llms.txt)", f"- [Everything in one file]({BASE}llms-full.txt)"]
    write(folder + "llms.txt", "\n".join(index) + "\n")
    write(folder + "llms-full.txt", "\n\n---\n\n".join(f"Source: {url(n, lang)}\n\n{docs[n]}" for n in PAGES))

entries = "".join(
    f"  <url><loc>{url(n, l)}</loc>" + "".join(f'<xhtml:link rel="alternate" hreflang="{a}" href="{url(n, a)}"/>' for a in ("en", "fr")) + "</url>\n"
    for n in PAGES for l in ("en", "fr"))
write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + entries + "</urlset>\n")
print("built", len(PAGES), "pages in 2 languages")
