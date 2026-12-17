# -*- coding: utf-8 -*-
"""يولّد src/store/books.js من ملفات EPUB نفسها: العنوان، الوصف، الفهرس، عدد
الكلمات، وفصل كامل للمعاينة. لا رقم مكتوب بيد هنا؛ كل ما يظهر في المتجر مقروء
من الكتاب الذي سيشتريه القارئ."""
import zipfile, re, json, os, html
from xml.etree import ElementTree as ET

SRC = "downloads"
OUT = "src/store/books.js"

BOOKS = [
    # slug, file, cover, price, shelf, sample chapter index (1-based among text files)
    dict(slug="programming", file="programming-13dfd558.epub", cover="programming-cover-1e0492a8.jpg",
         price=199, shelf="tech", sample=1),
    dict(slug="ai", file="ai-f501acd3.epub", cover="ai-cover-dfe0e191.jpg",
         price=149, shelf="tech", sample=1),
    dict(slug="networking", file="networking-f18a1bb3.epub", cover="networking-cover-a4e3d473.jpg",
         price=149, shelf="tech", sample=1),
    dict(slug="interview", file="1-interview-8949ef46.epub", cover="1-interview-cover-cf735f4a.jpg",
         price=149, shelf="career", sample=2),
    dict(slug="cv", file="2-cv-7a639237.epub", cover="2-cv-cover-b90e8b4b.jpg",
         price=99, shelf="career", sample=2),
    dict(slug="first-90-days", file="3-first-90-days-b0374e11.epub", cover="3-first-90-days-cover-4a84cd67.jpg",
         price=129, shelf="career", sample=2),
    dict(slug="salary", file="4-salary-26f0d65e.epub", cover="4-salary-cover-1a08ed83.jpg",
         price=129, shelf="career", sample=2),
]

# ما يقوله الغلاف عن الكتاب، مكتوبًا هنا لأن الغلاف صورة لا نص.
COVER = {
    "programming": dict(title="البرمجة من الصفر", kicker="من الصفر إلى أول مشروع",
                        sub="HTML وCSS وJavaScript وPython في كتاب واحد، مع تمارين وحلول",
                        bullets=["أربع لغات في كتاب واحد، بالترتيب الذي تتعلمها به",
                                 "مشروع كامل في كل مرحلة: صفحة، ثم قائمة مهام، ثم سكربت",
                                 "تمارين محلولة بعد كل فصل، لا أمثلة تُقرأ فقط",
                                 "خطة تسعين يومًا بعد الكتاب"]),
    "ai": dict(title="الذكاء الاصطناعي بالعربية", kicker="استخدمه في عملك ودراستك",
               sub="دليل عملي لهندسة الطلبات، من أول طلب يعمل إلى مسار عمل كامل",
               bullets=["القالب الخماسي: طلب واحد يعمل من أول مرة",
                        "أي أداة لأي مهمة، ومتى لا تستخدم نموذجًا لغويًا",
                        "الهلوسة والتحقق: كيف تكشف جوابًا مخترعًا",
                        "ثلاثة وثلاثون طلبًا جاهزًا في الملحق"]),
    "networking": dict(title="أساسيات الشبكات بالعربية", kicker="من الصفر إلى العمل",
                       sub="عناوين IP والمنافذ وDNS والتوجيه والأمان، بتمارين عملية",
                       bullets=["كل مفهوم بمثال تراه على جهازك",
                                "أدوات التشخيص: ping وtraceroute وnslookup",
                                "ثلاثة أعطال حقيقية محلولة خطوة بخطوة",
                                "مشروع: شبكة بيت نظيفة من الصفر"]),
    "interview": dict(title="مقابلة العمل", kicker="مسار مهني",
                      sub="كيف تجيب عن الأسئلة الصعبة، وتبني قصصك، وتصل إلى العرض في مصر والخليج",
                      bullets=["ستون سؤالًا مع بنية الإجابة، لا إجابات تحفظها",
                               "طريقة STAR بالعربية خطوة بخطوة",
                               "أسئلة الخليج: الإقامة والبدلات وفترة الإشعار",
                               "خطة تحضير لسبعة أيام"]),
    "cv": dict(title="السيرة الذاتية التي تفتح المقابلة", kicker="مسار مهني",
               sub="كيف تكتب سيرة تجتاز الفرز وتصل إلى المقابلة — لمصر والخليج",
               bullets=["ما يراه المحاور في ست ثوان، وما يجعله يكمل",
                        "صيغة كتابة الإنجاز بالأرقام من عمل بلا أرقام",
                        "ثلاث سير محللة قبل وبعد",
                        "رسالة التقديم ولينكدإن"]),
    "first-90-days": dict(title="أول تسعين يومًا", kicker="مسار مهني",
                          sub="كيف تبني الثقة وتثبت قيمتك في أول ثلاثة أشهر",
                          bullets=["خطة 30 / 60 / 90 واضحة",
                                   "أول أسبوع: ما تفعله وما تتجنبه",
                                   "بناء الثقة مع مديرك في أول شهر",
                                   "الأخطاء السبعة التي تُنهي الوظيفة الجديدة"]),
    "salary": dict(title="التفاوض على الراتب", kicker="مسار مهني",
                   sub="كيف تعرف قيمتك، وتجيب عن سؤال الراتب، وتحصل على عرض أفضل",
                   bullets=["ثلاث طرق لتقدير نطاقك قبل أن تسمع رقمهم",
                            "صيغ جاهزة لسؤال الراتب في كل مرحلة",
                            "البنود غير المالية التي تُحرّك العرض",
                            "الحزمة الكاملة في الخليج: سكن وتذاكر وتأمين"]),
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


def build(book):
    path = os.path.join(SRC, book["file"])
    z = zipfile.ZipFile(path)
    names = z.namelist()
    opf = [n for n in names if n.endswith(".opf")][0]
    opf_root = ET.fromstring(z.read(opf))
    ns = {"dc": "http://purl.org/dc/elements/1.1/", "opf": "http://www.idpf.org/2007/opf"}
    md = {}
    for tag in ("title", "creator", "description", "publisher", "subject", "rights", "language"):
        el = opf_root.find(".//dc:" + tag, ns)
        md[tag] = text_of(el) if el is not None else ""

    chapters = sorted([n for n in names if re.search(r"text/ch\d+\.xhtml$", n)],
                      key=lambda n: int(re.search(r"ch(\d+)\.xhtml", n).group(1)))
    nav = z.read([n for n in names if n.endswith("nav.xhtml")][0]).decode("utf8")
    toc = [html.unescape(t) for t in re.findall(r"<a [^>]*>([^<]+)</a>", nav)]
    toc = [t.strip() for t in toc if t.strip() and t.strip() not in SKIP_TOC]

    words = 0
    for n in chapters:
        txt = re.sub(r"<[^>]+>", " ", z.read(n).decode("utf8"))
        words += len([w for w in re.split(r"\s+", txt) if w.strip()])
    words = int(round(words / 50.0) * 50)

    sample_html = z.read(chapters[book["sample"] - 1]).decode("utf8")
    sample = blocks_of(sample_html)

    cover = COVER[book["slug"]]
    return {
        "slug": book["slug"],
        "shelf": book["shelf"],
        "title": cover["title"],
        "kicker": cover["kicker"],
        "subtitle": cover["sub"],
        "bullets": cover["bullets"],
        "price": book["price"],
        "cover": "/books/%s.jpg" % book["slug"],
        "file": "%s.epub" % book["slug"],
        "blurb": md["description"],
        "author": md["creator"],
        "chapters": len(toc),
        "words": words,
        "toc": toc,
        "sample": {"title": toc[book["sample"] - 1] if book["sample"] - 1 < len(toc) else toc[0],
                   "blocks": sample},
    }


data = [build(b) for b in BOOKS]

head = '''// بيانات المتجر: كل كتاب، وسعره، وما فيه، وفصل كامل من الكتاب نفسه.
// مولّد من ملفات EPUB بـ scripts/store-data.py، فلا يوجد رقم أو عنوان مكتوب بيد
// هنا يخالف الملف الذي يشتريه القارئ. السعر وحده مكتوب بيد، وهو في مكان واحد.

// رقم المحفظة التي يستقبل عليها المال. يظهر في كل صفحة دفع، ويُغيّر من هنا.
export const WALLET = {
  number: "01027728597",
  name: "خالد عبد الحميد",
  rail: "فودافون كاش",
};

// وسم أمازون للمسوّقين. اتركه فارغًا حتى يصدر الوسم؛ الروابط تعمل بدونه.
// بعد الحصول عليه من affiliate-program.amazon.eg ضعه هنا وحده، فتلتقطه كل صفحات
// الترشيحات. الشكل: "bypen-21".
export const AFFILIATE_TAG = "";

// حزمة الكتب السبعة: سعر واحد أقل من مجموع الأسعار.
export const BUNDLE = { slug: "bundle", title: "الحزمة الكاملة: السبعة", price: 599 };

export const SHELVES = {
  career: { title: "المسار المهني", note: "أربعة كتب للوظيفة: من السيرة إلى أول تسعين يومًا إلى الراتب." },
  tech: { title: "التقنية والتعلّم", note: "ثلاثة كتب للمهارة نفسها: البرمجة، والذكاء الاصطناعي، والشبكات." },
};

export const BOOKS = '''

tail = '''

export const bySlug = (slug) => BOOKS.find((book) => book.slug === slug) || null;

export const shelfOf = (slug) => BOOKS.filter((book) => book.shelf === slug);

export const totalPrice = BOOKS.reduce((sum, book) => sum + book.price, 0);
'''

with open(OUT, "w", encoding="utf8") as fh:
    fh.write(head)
    fh.write(json.dumps(data, ensure_ascii=False, indent=2))
    fh.write(tail)

for b in data:
    print(b["slug"], b["chapters"], "ch", b["words"], "w", len(b["sample"]["blocks"]), "blocks |", b["sample"]["title"][:50])
print("written", OUT, os.path.getsize(OUT))
