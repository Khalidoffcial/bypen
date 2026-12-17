// يبني كتاب ByPen كملف PDF واحد: المسارات الأربعة، وأوراقها المرجعية، وخطة
// التسعين يومًا، في تنسيق مقاس A5 يُقرأ على الهاتف ويُطبع على A4.
// التشغيل: node scripts/build-book.js
const fs = require("fs");
const path = require("path");
const { loadModule } = require("./load-data");

const root = path.join(__dirname, "..");
const outDir = path.join(root, "product");
const htmlPath = path.join(outDir, "bypen-book.html");
const pdfPath = path.join(outDir, "bypen-book.pdf");

const esc = (value) =>
  String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const label = (value, lang = "ar") => (value && (value[lang] || value.ar)) || "";

const courses = loadModule(path.join(root, "src/compontants/courseData.js")).COURSES || [];
const guides = loadModule(path.join(root, "src/compontants/guides.js")).GUIDES || [];
const trackFiles = fs
  .readdirSync(path.join(root, "src/learn"))
  .filter((file) => file.endsWith(".js") && file !== "index.js");
const tracks = trackFiles
  .map((file) => {
    try {
      return loadModule(path.join(root, "src/learn", file)).default;
    } catch (error) {
      console.warn(`book: track ${file} skipped: ${error.message}`);
      return null;
    }
  })
  .filter((track) => track && Array.isArray(track.chapters));

const FONT_DIR = "/usr/share/fonts/truetype/noto";
const fontFace = (family, file, weight) => {
  const full = path.join(FONT_DIR, file);
  if (!fs.existsSync(full)) return "";
  return `@font-face{font-family:"${family}";src:url("file://${full}") format("truetype");font-weight:${weight};font-display:block;}`;
};

const blocksHtml = (blocks = []) =>
  blocks
    .map((block) => {
      switch (block.kind) {
        case "h":
          return `<h3>${esc(block.text)}</h3>`;
        case "p":
          return `<p>${esc(block.text)}</p>`;
        case "code":
          return `<pre dir="ltr"><code>${esc(block.text)}</code></pre>`;
        case "list":
          return `<ul>${(block.items || []).map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`;
        case "tip":
          return `<p class="tip">${esc(block.text)}</p>`;
        case "exercise":
          return `<div class="exercise"><span class="label">تمرين</span><ol>${(block.items || [])
            .map((item) => `<li>${esc(item)}</li>`)
            .join("")}</ol></div>`;
        case "answers":
          return `<div class="answers"><span class="label">حلول</span><ol>${(block.items || [])
            .map((item) => `<li>${esc(item)}</li>`)
            .join("")}</ol></div>`;
        case "pairs":
          return `<table class="pairs"><tbody>${(block.items || [])
            .map((pair) => `<tr><td dir="ltr">${esc(pair.en)}</td><td dir="rtl">${esc(pair.ar)}</td></tr>`)
            .join("")}</tbody></table>`;
        default:
          return "";
      }
    })
    .join("\n");

const exampleHtml = (example, kind) => {
  if (!example) return "";
  return `<div class="example"><span class="label">مثال</span><pre dir="ltr"><code>${esc(
    example.code
  )}</code></pre>${example.note ? `<p class="note">${esc(example.note)}</p>` : ""}</div>`;
};

const exerciseHtml = (exercise) => {
  if (!exercise) return "";
  return `<div class="exercise"><span class="label">تمرين</span><p>${esc(exercise.task)}</p>
  <div class="answer"><span class="label label--quiet">الحل</span><pre dir="ltr"><code>${esc(
    exercise.answer
  )}</code></pre></div></div>`;
};

const cheatsheetHtml = (track) =>
  (track.cheatsheet || [])
    .map(
      (group) => `<section class="cheat-group">
        <h4>${esc(label(group.group))}</h4>
        <table class="cheat"><tbody>${(group.items || [])
          .map(
            (item) =>
              `<tr><td class="cheat-code" dir="ltr"><code>${esc(item.code)}</code></td><td class="cheat-note">${esc(
                label(item.note)
              )}</td></tr>`
          )
          .join("")}</tbody></table>
      </section>`
    )
    .join("\n");

const parts = [];
const toc = [];

// ---------- الغلاف ----------
parts.push(`<section class="cover">
  <div class="cover-mark">bypen</div>
  <h1 class="cover-title">تعلّم البرمجة من الصفر</h1>
  <p class="cover-sub">أربعة مسارات كاملة، وأوراق مرجعية، وخطة تسعين يومًا</p>
  <p class="cover-meta">HTML · CSS · JavaScript · Python</p>
  <p class="cover-foot">bypen.vercel.app</p>
</section>`);

// ---------- كيف تستخدم الكتاب ----------
parts.push(`<section class="chapter intro">
  <h1>قبل أن تبدأ</h1>
  <p>هذا الكتاب نسخة كاملة تعمل بلا إنترنت. افتحه على هاتفك أو اطبعه، وستجد فيه كل ما في الموقع: أربعة مسارات، وكل فصل فيه شرح ومثال وتمرين بحله، والأوراق المرجعية، وخطة التسعين يومًا.</p>
  <p>الكتاب مصمّم ليُقرأ على شاشة صغيرة ولتُطبع صفحاته على ورق A4 بلا أن يضيع شيء. الهامش الأيمن عريض قليلًا لتكتب ملاحظاتك بالقلم إن طبعته.</p>
  <h3>كيف تدرس منه</h3>
  <ul>
    <li>اقرأ الفصل كاملًا أولًا بلا توقف.</li>
    <li>أعد كتابة المثال بيدك، لا تنسخه. الكتابة تكشف ما تظن أنك فهمته.</li>
    <li>حل التمرين قبل أن تنظر إلى الحل، ولو أخذ وقتًا.</li>
    <li>ارجع إلى الورقة المرجعية للمسار حين تنسى أمرًا، لا إلى الإنترنت.</li>
  </ul>
  <h3>ترتيب الدراسة</h3>
  <p>المسارات مرتبة بالترتيب الذي ننصح به: HTML، ثم CSS، ثم JavaScript، ثم Python. يمكنك البدء من أي مسار، لكن من يبدأ من الصفر يستفيد من هذا الترتيب.</p>
  <p class="note">هذه نسخة للاستخدام الشخصي. لا تُعد توزيعها أو بيعها.</p>
</section>`);

// ---------- المحتويات ----------
parts.push('<section class="chapter toc"><h1>المحتويات</h1><ol class="toc-list">');
parts.push('<li class="toc-part">خطة التسعين يومًا</li>');
guides
  .filter((guide) => guide.slug === "plan-90-days")
  .forEach((guide) => parts.push(`<li>${esc(label(guide.title))}</li>`));
tracks.forEach((track) => {
  parts.push(`<li class="toc-part">مسار ${esc(label(track.title))}</li>`);
  track.chapters.forEach((chapter) => parts.push(`<li>${esc(label(chapter.title))}</li>`));
  parts.push(`<li>الورقة المرجعية: ${esc(label(track.title))}</li>`);
});
courses.forEach((course) => {
  parts.push(`<li class="toc-part">دورة ${esc(label(course.title))}</li>`);
  course.lessons.forEach((lesson) => parts.push(`<li>${esc(label(lesson.title))}</li>`));
});
parts.push("</ol></section>");

// ---------- خطة التسعين يومًا ----------
guides
  .filter((guide) => guide.slug === "plan-90-days")
  .forEach((guide) => {
    parts.push(`<section class="chapter"><h1>${esc(label(guide.title))}</h1>
    <p class="lead">${esc(label(guide.description))}</p>`);
    guide.sections.forEach((section) => {
      parts.push(`<h2>${esc(section.h)}</h2>`);
      (section.p || []).forEach((paragraph) => parts.push(`<p>${esc(paragraph)}</p>`));
      if (section.list) {
        parts.push(`<ul>${section.list.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`);
      }
      if (section.code) parts.push(`<pre dir="ltr"><code>${esc(section.code)}</code></pre>`);
      if (section.tip) parts.push(`<p class="tip">${esc(section.tip)}</p>`);
    });
    if (guide.faq && guide.faq.length) {
      parts.push('<h2>أسئلة متكررة</h2><dl class="faq">');
      guide.faq.forEach((item) => {
        parts.push(`<dt>${esc(item.q)}</dt><dd>${esc(item.a)}</dd>`);
      });
      parts.push("</dl>");
    }
    parts.push("</section>");
  });

// ---------- المسارات ----------
tracks.forEach((track) => {
  parts.push(`<section class="chapter part-open"><p class="part-label">مسار</p>
    <h1>${esc(label(track.title))}</h1>
    <p class="lead">${esc(label(track.subtitle))}</p>
    <p>${esc(label(track.summary))}</p></section>`);

  track.chapters.forEach((chapter, index) => {
    parts.push(`<section class="chapter">
      <p class="chapter-num">الفصل ${index + 1} من ${track.chapters.length} · ${esc(label(track.title))}</p>
      <h1>${esc(label(chapter.title))}</h1>
      <p class="meta">${chapter.minutes || 5} دقائق قراءة</p>
      ${blocksHtml(chapter.blocks)}
      ${exampleHtml(chapter.example, track.exampleKind)}
      ${exerciseHtml(chapter.exercise)}
    </section>`);
  });

  parts.push(`<section class="chapter cheatsheet">
    <p class="part-label">ورقة مرجعية</p>
    <h1>${esc(label(track.title))} — كل الأوامر في صفحات</h1>
    ${cheatsheetHtml(track)}
  </section>`);
});

// ---------- الدورات ----------
courses.forEach((course) => {
  parts.push(`<section class="chapter part-open"><p class="part-label">دورة</p>
    <h1>${esc(label(course.title))}</h1>
    <p class="lead">${esc(label(course.level))}</p>
    <p>${esc(label(course.summary))}</p></section>`);
  course.lessons.forEach((lesson, index) => {
    parts.push(`<section class="chapter">
      <p class="chapter-num">الدرس ${index + 1} من ${course.lessons.length}</p>
      <h1>${esc(label(lesson.title))}</h1>
      <p class="meta">${lesson.minutes || 5} دقائق قراءة</p>
      ${blocksHtml(lesson.blocks)}
    </section>`);
  });
});

// ---------- الخاتمة ----------
parts.push(`<section class="chapter closing">
  <h1>ما بعد الصفحة الأخيرة</h1>
  <p>إن وصلت إلى هنا فقد قرأت ما يكفي لتبدأ مشروعك الأول. لا تنتظر أن تكتمل معرفتك: اختر شيئًا صغيرًا تريد بناءه، وابنِه بما تعرفه اليوم، وتعلّم الباقي أثناء بنائه.</p>
  <p>كل درس في هذا الكتاب له نسخة تعمل داخل المتصفح على <strong>bypen.vercel.app</strong>، وفيها أمثلة تستطيع تشغيلها وتمرين تحلّه فورًا. الكتاب للعمل بلا إنترنت، والموقع للتجربة.</p>
  <p class="note">ByPen · نسخة ${new Date().toISOString().slice(0, 10)}</p>
</section>`);

const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8" />
<title>ByPen — تعلّم البرمجة من الصفر</title>
<style>
${fontFace("BookNaskh", "NotoNaskhArabic-Regular.ttf", 400)}
${fontFace("BookNaskh", "NotoNaskhArabic-Bold.ttf", 700)}
${fontFace("BookKufi", "NotoKufiArabic-Bold.ttf", 700)}
${fontFace("BookKufi", "NotoKufiArabic-Regular.ttf", 400)}
@page { size: A5; margin: 16mm 14mm 18mm 18mm; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body {
  margin: 0;
  font-family: "BookNaskh", "Noto Naskh Arabic", serif;
  font-size: 11.4pt;
  line-height: 1.95;
  color: #14202e;
}
h1, h2, h3, h4 { font-family: "BookKufi", "Noto Kufi Arabic", sans-serif; line-height: 1.5; color: #0d1a2b; }
h1 { font-size: 19pt; margin: 0 0 10pt; }
h2 { font-size: 14pt; margin: 16pt 0 6pt; }
h3 { font-size: 12pt; margin: 12pt 0 4pt; }
p { margin: 0 0 8pt; }
ul, ol { margin: 0 0 10pt; padding-inline-start: 16pt; }
li { margin-bottom: 3pt; }
pre {
  direction: ltr; text-align: left;
  font-family: "DejaVu Sans Mono", ui-monospace, monospace;
  font-size: 8.6pt; line-height: 1.6;
  background: #f4f6fa; border: 0.5pt solid #dbe2ee; border-radius: 3pt;
  padding: 6pt 8pt; margin: 0 0 9pt; white-space: pre-wrap; word-break: break-word;
}
code { font-family: "DejaVu Sans Mono", ui-monospace, monospace; }
.chapter { break-before: page; }
.cover { break-after: page; height: 100%; display: flex; flex-direction: column; justify-content: center; text-align: center; }
.cover-mark { font-family: "BookKufi", sans-serif; font-size: 26pt; letter-spacing: 1pt; color: #1d4ed8; }
.cover-title { font-size: 27pt; margin: 18pt 0 10pt; }
.cover-sub { font-size: 13pt; color: #33415c; margin-bottom: 16pt; }
.cover-meta { font-family: "BookKufi", sans-serif; font-size: 10pt; letter-spacing: 0.6pt; color: #5b6b85; }
.cover-foot { position: absolute; bottom: 12mm; left: 0; right: 0; font-size: 9pt; color: #7b8798; }
.part-open { display: flex; flex-direction: column; justify-content: center; min-height: 60%; }
.part-label { font-family: "BookKufi", sans-serif; font-size: 9pt; letter-spacing: 2pt; color: #1d4ed8; margin-bottom: 4pt; }
.chapter-num { font-size: 8.8pt; color: #6b7a90; margin-bottom: 2pt; }
.meta { font-size: 9pt; color: #7b8798; margin-bottom: 10pt; }
.lead { font-size: 12pt; color: #2b3a52; }
.tip { background: #eef3ff; border-inline-start: 2.5pt solid #1d4ed8; padding: 6pt 8pt; border-radius: 2pt; font-size: 10.6pt; }
.note { font-size: 9.4pt; color: #5d6b80; }
.example, .exercise, .answers, .answer {
  border: 0.5pt solid #dbe2ee; border-radius: 3pt; padding: 7pt 9pt; margin: 0 0 10pt;
}
.exercise { background: #fbfcfe; }
.answers, .answer { background: #f7f9fc; }
.label { font-family: "BookKufi", sans-serif; font-size: 8.4pt; letter-spacing: 0.5pt; color: #1d4ed8; display: block; margin-bottom: 3pt; }
.label--quiet { color: #6b7a90; }
table { width: 100%; border-collapse: collapse; margin-bottom: 10pt; }
.pairs td { border-bottom: 0.5pt solid #e6ebf3; padding: 3pt 4pt; font-size: 10.4pt; }
.cheat { font-size: 9.6pt; }
.cheat-code { width: 45%; padding: 2.5pt 4pt; border-bottom: 0.5pt solid #eef1f6; }
.cheat-note { padding: 2.5pt 4pt; border-bottom: 0.5pt solid #eef1f6; }
.cheat-group { break-inside: avoid; margin-bottom: 8pt; }
.cheat-group h4 { margin: 8pt 0 3pt; font-size: 10.5pt; color: #1d4ed8; }
.toc-list { padding-inline-start: 14pt; }
.toc-list li { font-size: 10.6pt; margin-bottom: 2.5pt; }
.toc-part { font-family: "BookKufi", sans-serif; font-weight: 700; margin-top: 8pt; color: #1d4ed8; list-style: none; }
.faq dt { font-weight: 700; margin-top: 6pt; }
.faq dd { margin: 0 0 6pt; color: #33415c; }
.closing p { font-size: 11.6pt; }
</style>
</head>
<body>
${parts.join("\n")}
</body>
</html>`;

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(htmlPath, html, "utf8");
console.log(`book: html written (${Math.round(html.length / 1024)}KB)`);

(async () => {
  const puppeteer = require("puppeteer");
  const browser = await puppeteer.launch({
    executablePath: "/usr/bin/google-chrome",
    headless: "new",
    args: ["--no-sandbox", "--font-render-hinting=none"],
  });
  const page = await browser.newPage();
  await page.goto(`file://${htmlPath}`, { waitUntil: "networkidle0" });
  await page.evaluateHandle("document.fonts.ready");
  await page.pdf({
    path: pdfPath,
    format: "A5",
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: "<div></div>",
    footerTemplate:
      '<div style="width:100%;font-size:7.5pt;color:#8b95a5;text-align:center;font-family:sans-serif;"><span class="pageNumber"></span></div>',
    margin: { top: "14mm", bottom: "16mm", left: "16mm", right: "12mm" },
  });
  await browser.close();
  const size = fs.statSync(pdfPath).size;
  console.log(`book: pdf written ${pdfPath} (${Math.round(size / 1024)}KB)`);
})();
