# -*- coding: utf-8 -*-
"""يولّد src/store/books.js من ملفات EPUB نفسها: العنوان، الوصف، الفهرس، عدد
الكلمات، وفصل كامل للمعاينة. لا رقم مكتوب بيد هنا؛ كل ما يظهر في المتجر مقروء
من الكتاب الذي سيشتريه القارئ."""
import zipfile, re, json, os, html
from xml.etree import ElementTree as ET

SRC = "/downloads"  # مجلد ملفات EPUB كما وصلت
OUT = "src/store/books.js"

# الكتب تُقرأ من السجل نفسه: لا عنوان ولا سعر مكتوب في هذا الملف.
# السجل في catalog.js هو مرجع العنوان والسعر، وهذا الملف لا يقرأه: يحتاج فقط
# أسماء الملفات، فيبقى استخراج النصوص مستقلًا عن صياغة الواجهة.

# ملفات EPUB كما وصلت، باسم كل كتاب.
FILES = {
    "programming": "programming-1e5de732.epub",
    "ai": "ai-67b5a5ad.epub",
    "networking": "networking-d76da4a9.epub",
    "interview": "1-interview-8949ef46.epub",
    "cv": "2-cv-7a639237.epub",
    "first-90-days": "3-first-90-days-b0374e11.epub",
    "salary": "4-salary-26f0d65e.epub",
    "freelance-egypt": "العمل-الحر-من-مصر-aa4b49c0.epub",
    "english-interviews": "الإنجليزية-للمقابلات-e96ec6a4.epub",
    "remote-jobs": "التقديم-للوظائف-عن-بعد-e83973b3.epub",
    "excel": "excel-6b29c1b4.epub",
    "security": "security-73046d47.epub",
    "prompting": "prompting-7be7d0a3.epub",
}

# أي فصل يُعرض كمعاينة: الكتب التقنية من أول فصل، والمهنية من الفصل الأول بعد المقدمة.
SAMPLE_INDEX = {
    "programming": 1, "ai": 1, "networking": 1,
    "interview": 2, "cv": 2, "first-90-days": 2, "salary": 2,
    "freelance-egypt": 2, "english-interviews": 2, "remote-jobs": 2,
    "excel": 1, "security": 1, "prompting": 1,
}

SKIP_TOC = ("صفحة العنوان", "حقوق النشر")


def text_of(el):
    return re.sub(r"\s+", " ", "".join(el.itertext())).strip()


def blocks_of(xhtml):
    root = ET.fromstring(xhtml)
    body = root.find("{http://www.w3.org/1999/xhtml}body")
    out = []
    for child in body:
        tag = child.tag.split("}")[-1]
        if tag in ("h1", "h2", "h3"):
            t = text_of(child)
            if t:
                out.append({"kind": "h", "text": t})
        elif tag == "p":
            t = text_of(child)
            if t:
                out.append({"kind": "p", "text": t})
        elif tag in ("ul", "ol"):
            items = [text_of(li) for li in child if li.tag.split("}")[-1] == "li"]
            items = [i for i in items if i]
            if items:
                out.append({"kind": "list", "items": items})
        elif tag == "pre":
            t = child.text or ""
            t = t.strip("\n")
            if t.strip():
                out.append({"kind": "code", "text": t})
        elif tag == "blockquote":
            t = text_of(child)
            if t:
                out.append({"kind": "tip", "text": t})
    return out


def build(slug):
    path = os.path.join(SRC, FILES[slug])
    z = zipfile.ZipFile(path)
    names = z.namelist()
    opf = [n for n in names if n.endswith(".opf")][0]
    opf_root = ET.fromstring(z.read(opf))
    ns = {"dc": "http://purl.org/dc/elements/1.1/"}
    desc = opf_root.find(".//dc:description", ns)
    blurb = text_of(desc) if desc is not None else ""

    chapters = sorted([n for n in names if re.search(r"text/ch\d+\.xhtml$", n)],
                      key=lambda n: int(re.search(r"ch(\d+)\.xhtml", n).group(1)))
    nav = z.read([n for n in names if n.endswith("nav.xhtml")][0]).decode("utf8")
    toc = [html.unescape(t).strip() for t in re.findall(r"<a [^>]*>([^<]+)</a>", nav)]
    toc = [t for t in toc if t and t not in SKIP_TOC]

    words = 0
    for n in chapters:
        txt = re.sub(r"<[^>]+>", " ", z.read(n).decode("utf8"))
        words += len([w for w in re.split(r"\s+", txt) if w.strip()])
    words = int(round(words / 50.0) * 50)

    index = SAMPLE_INDEX.get(slug, 1)
    sample_html = z.read(chapters[index - 1]).decode("utf8")
    return {
        "blurb": blurb,
        "chapters": len(toc),
        "words": words,
        "toc": toc,
        "sample": {"title": toc[index - 1] if index - 1 < len(toc) else toc[0], "blocks": blocks_of(sample_html)},
    }


data = {slug: build(slug) for slug in FILES}


head = '''// ما استُخرج من ملفات EPUB نفسها: الوصف، والفهرس، وعدد الكلمات، وفصل كامل
// للمعاينة. مولّد بـ scripts/store-data.py، فلا رقم هنا يخالف الملف الذي يشتريه
// القارئ. العنوان والسعر والحزمة في src/store/catalog.js، وهذا الملف لا يكرّرهما.

import { CATALOG } from "./catalog.js";

export { CATALOG, BUNDLE, BUNDLE_SAVING, SHELVES, WALLET, PAY_PENDING, AFFILIATE_TAG } from "./catalog.js";

const FACTS = '''

tail = ''';

export const BOOKS = CATALOG.map((book) => ({ ...book, ...(FACTS[book.slug] || {}) }));

// البحث والفهرسة على الكتب المدمجة لا على السجل وحده: الصفحة تحتاج حقائق EPUB
// (الوصف والفهرس والفصل) مع العنوان والسعر في الكائن نفسه.
export const bySlug = (slug) => BOOKS.find((book) => book.slug === slug) || null;

export const shelfOf = (shelf) => BOOKS.filter((book) => book.shelf === shelf);

export const totalPrice = CATALOG.reduce((sum, book) => sum + book.price, 0);
'''

dumped = json.dumps(data, ensure_ascii=False, indent=2)
# عناوين تبدأ بـ"JavaScript:" تُكتب قالبًا نصيًا: CRA في وضع CI يحوّل تحذير
# no-script-url إلى خطأ، والنص المعروض لا يتغير.
dumped = re.sub(r'"JavaScript: ([^"\n]*)"', r'`JavaScript${":"} \1`', dumped)

with open(OUT, "w", encoding="utf8") as fh:
    fh.write(head)
    fh.write(dumped)
    fh.write(tail)

for slug, facts in data.items():
    print(slug, facts["chapters"], "ch", facts["words"], "w", len(facts["sample"]["blocks"]), "blocks")
print("written", OUT, os.path.getsize(OUT))
