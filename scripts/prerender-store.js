// يكتب صفحات المتجر والترشيحات ملفات HTML ثابتة، مثل scripts/prerender.js،
// لأن الموقع React يعمل في المتصفح فقط: بلا هذه الخطوة تصل كل صفحة إلى محرك
// البحث بملف فارغ، وتفتح /store/xxx على 404 لأن Vercel لا يجد ملفًا لها.
//
// يعمل قبل prerender.js (انظر postbuild في package.json) حتى يقرأ الاثنان
// قالب index.html النظيف نفسه، فلا يتراكم محتوى مسبق فوق محتوى.
const fs = require("fs");
const path = require("path");
const { loadModule } = require("./load-data");

const root = path.join(__dirname, "..");
const build = path.join(root, "build");
const BASE = "https://bypen.vercel.app";

if (!fs.existsSync(path.join(build, "index.html"))) {
  console.warn("prerender-store: build/index.html غير موجود، تخطّي الخطوة");
  process.exit(0);
}

const template = fs.readFileSync(path.join(build, "index.html"), "utf8");

const esc = (value) =>
  String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// السجل وحده: books.js يستورد منه، وloadModule لا يتبع الاستيراد، فالمصدر هنا
// هو catalog.js مباشرة. حقائق EPUB (الفهرس والفصل) تبقى للواجهة وحدها.
const store = loadModule(path.join(root, "src/store/catalog.js"));
const picksModule = loadModule(path.join(root, "src/store/picks.js"));
const BOOKS = store.CATALOG || [];
const BUNDLE = store.BUNDLE || { slug: "bundle", title: "الحزمة الكاملة", price: 249 };
const PICKS = picksModule.PICKS || [];

const pages = [];

pages.push({
  path: "/store",
  title: "المتجر: كتب عربية كاملة | ByPen",
  description:
    "كتب عربية كاملة بصيغة EPUB في المسار المهني والتقنية: تقرأ فصلًا كاملًا قبل الشراء، والدفع بفودافون كاش.",
  h1: "متجر ByPen: كتب عربية كاملة",
  intro:
    "كتب كاملة بصيغة EPUB، تُقرأ على الهاتف والحاسوب بلا تطبيق ولا اشتراك. كل كتاب له صفحة فيها فهرسه وفصل كامل منه مفتوح قبل الدفع.",
  links: [
    ...BOOKS.map((book) => ({ href: `/store/${book.slug}`, text: `${book.title} — ${book.price} ج.م` })),
    { href: `/store/${BUNDLE.slug}`, text: `${BUNDLE.title} — ${BUNDLE.price} ج.م` },
    { href: "/picks", text: "ترشيحات: جهاز وكتاب قبل أن تبدأ" },
  ],
});

BOOKS.forEach((book) => {
  pages.push({
    path: `/store/${book.slug}`,
    title: `${book.title} | متجر ByPen`,
    description: book.subtitle.slice(0, 190),
    h1: book.title,
    intro: `${book.subtitle} — ${book.chapters} قسمًا، ${book.price} ج.م، ملف EPUB بلا حماية.`,
    sections: [{ h: "ما في الكتاب", p: book.bullets.join(" · ") }],
    links: [
      { href: "/store", text: "كل كتب المتجر" },
      { href: "/picks", text: "ترشيحات قبل الشراء" },
    ],
  });
});

pages.push({
  path: `/store/${BUNDLE.slug}`,
  title: `${BUNDLE.title} | متجر ByPen`,
  description: `كل كتب المتجر في طلب واحد بسعر ${BUNDLE.price} جنيهًا، ملف واحد أو ملفات منفصلة، والدفع بفودافون كاش.`,
  h1: BUNDLE.title,
  intro: `كل كتب المتجر (${BOOKS.length}) في طلب واحد بسعر أقل من مجموع أسعارها.`,
  links: BOOKS.map((book) => ({ href: `/store/${book.slug}`, text: book.title })),
});

pages.push({
  path: "/store/release",
  title: "إصدار رابط تحميل | ByPen",
  description: "صفحة لمن يرى المحفظة: إصدار رابط تحميل بعد تحويل مؤكَّد.",
  h1: "إصدار رابط تحميل بعد تحويل مؤكَّد",
  intro: "لا تُصدر رابطًا قبل أن ترى التحويل بمبلغه في المحفظة.",
  noindex: true,
  links: [{ href: "/store", text: "المتجر" }],
});

pages.push({
  path: "/store/review",
  title: "مراجعة الطلبات | ByPen",
  description: "صفحة المراجع: قراءة الطلبات، عرض الإيصال، وإصدار الطلب بعد التأكد من التحويل.",
  h1: "مراجعة الطلبات",
  intro: "مفتاح المراجع يقرأ الطلبات ويعرض الإيصالات ويصدر الطلب، ولا يرفع كتبًا ولا يلغي روابط.",
  noindex: true,
  links: [{ href: "/store", text: "المتجر" }],
});

pages.push({
  path: "/picks",
  title: "ترشيحات: جهاز وكتاب قبل أن تبدأ | ByPen",
  description:
    "أربع صفحات قرار: لابتوب البرمجة الأول، كتب جافاسكريبت، تعلّم الشبكات، وقوالب السيرة الذاتية، بمعايير واضحة قبل الأسماء.",
  h1: "ترشيحات: ما يُقاس عليه قبل أن تشتري",
  intro: "كل صفحة تشرح المعيار أولًا، ثم تقترح ما تشتريه، بلا أسعار مكتوبة تتقادم.",
  links: PICKS.map((pick) => ({ href: `/picks/${pick.slug}`, text: pick.title })),
});

PICKS.forEach((pick) => {
  pages.push({
    path: `/picks/${pick.slug}`,
    title: `${pick.title} | ByPen`,
    description: pick.description,
    h1: pick.title,
    intro: pick.lead,
    sections: pick.sections.slice(0, 2).map((section) => ({ h: section.h, p: section.p[0] })),
    links: [
      { href: "/picks", text: "كل الترشيحات" },
      { href: "/store", text: "كتب المتجر" },
    ],
  });
});

const headFor = (page) => {
  const url = `${BASE}${page.path}`;
  return [
    `    <title>${esc(page.title)}</title>`,
    `    <meta name="description" content="${esc(page.description)}" />`,
    `    <link rel="canonical" href="${esc(url)}" />`,
    `    <meta property="og:site_name" content="ByPen" />`,
    `    <meta property="og:title" content="${esc(page.title)}" />`,
    `    <meta property="og:description" content="${esc(page.description)}" />`,
    `    <meta property="og:url" content="${esc(url)}" />`,
    `    <meta property="og:image" content="${BASE}/og.jpg" />`,
    `    <meta property="og:locale" content="ar_EG" />`,
    `    <meta property="og:type" content="website" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    page.noindex ? `    <meta name="robots" content="noindex,follow" />` : "",
  ]
    .filter(Boolean)
    .join("\n");
};

const bodyFor = (page) => {
  const links = (page.links || [])
    .map((link) => `        <li><a href="${esc(link.href)}">${esc(link.text)}</a></li>`)
    .join("\n");
  const sections = (page.sections || [])
    .map(
      (section) =>
        `      <section>\n        <h2>${esc(section.h)}</h2>\n        ${section.p ? `<p>${esc(section.p)}</p>` : ""}\n      </section>`
    )
    .join("\n");
  return [
    '  <div id="prerender" dir="rtl" lang="ar">',
    `    <header>\n      <h1>${esc(page.h1)}</h1>\n      ${page.intro ? `<p>${esc(page.intro)}</p>` : ""}\n    </header>`,
    sections ? `    <div>\n${sections}\n    </div>` : "",
    links ? `    <nav>\n      <ul>\n${links}\n      </ul>\n    </nav>` : "",
    "  </div>",
  ]
    .filter(Boolean)
    .join("\n");
};

const render = (page) => {
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/gi, "")
    .replace(/<meta name="description"[^>]*>/gi, "")
    .replace(/<meta property="og:[^>]*>/gi, "")
    .replace(/<meta name="twitter:[^>]*>/gi, "")
    .replace(/<link rel="canonical"[^>]*>/gi, "")
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, "");

  html = html.replace("</head>", `${headFor(page)}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root"></div>\n${bodyFor(page)}`);
  return html;
};

let written = 0;
pages.forEach((page) => {
  const dir = path.join(build, page.path.replace(/^\//, ""));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), render(page));
  written += 1;
  // نسخة name.html للمسارات ذات المقطع الواحد، كما يفعل prerender.js.
  if (page.path.split("/").filter(Boolean).length === 1) {
    fs.writeFileSync(path.join(build, `${page.path.replace(/^\//, "")}.html`), render(page));
  }
});

// خريطة الموقع: تُكتب في prebuild من المحتوى القديم، فتُضاف صفحات المتجر هنا.
const sitemapPath = path.join(build, "sitemap.xml");
if (fs.existsSync(sitemapPath)) {
  const today = new Date().toISOString().slice(0, 10);
  const rows = pages
    .filter((page) => !page.noindex)
    .map((page) =>
      [
        "  <url>",
        `    <loc>${BASE}${page.path}</loc>`,
        `    <lastmod>${today}</lastmod>`,
        "    <changefreq>monthly</changefreq>",
        `    <priority>${page.path === "/store" ? "0.8" : "0.6"}</priority>`,
        "  </url>",
      ].join("\n")
    )
    .join("\n");
  const xml = fs.readFileSync(sitemapPath, "utf8");
  if (!xml.includes(`<loc>${BASE}/store</loc>`)) {
    fs.writeFileSync(sitemapPath, xml.replace("</urlset>", `${rows}\n</urlset>`));
  }
}

console.log(`prerender-store: ${written} pages written`);
