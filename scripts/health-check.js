// فحص صحة يعمل في GitHub Actions كل يوم. يتحقق من الصفحات التي يجب أن تعمل،
// ويكتب تقريرًا عربيًا في reports/health-latest.md. أي فشل يعني فتح Issue.
const fs = require("fs");
const path = require("path");

const BASE = "https://bypen.vercel.app";
const DB = "https://tiaralamal-default-rtdb.firebaseio.com";

const results = [];

const record = (name, ok, detail) => {
  results.push({ name, ok, detail });
  console.log(`${ok ? "OK  " : "FAIL"} ${name} — ${detail}`);
};

const get = async (url, options = {}) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
};

const checkPage = async (name, url, expected) => {
  try {
    const response = await get(url);
    const body = await response.text();
    if (!response.ok) {
      record(name, false, `HTTP ${response.status}`);
      return;
    }
    if (expected && !body.includes(expected)) {
      record(name, false, `HTTP 200 لكن النص «${expected}» غير موجود`);
      return;
    }
    record(name, true, `HTTP 200 · ${Math.round(body.length / 1024)}KB`);
  } catch (error) {
    record(name, false, String((error && error.message) || error));
  }
};

(async () => {
  await checkPage("الرئيسية", `${BASE}/`, "bypen");
  await checkPage("دورة أساسيات البرمجة", `${BASE}/courses/programming-basics-ar`, "أساسيات البرمجة");
  await checkPage("مسار HTML", `${BASE}/learn/html`, "HTML");
  await checkPage("الأدلة", `${BASE}/guides`, "أدلة");
  await checkPage("شرح الكود", `${BASE}/explain`, "اشرح");
  await checkPage("الخدمات", `${BASE}/services`, "خدمات");

  try {
    const response = await get(`${BASE}/sitemap.xml`);
    const xml = await response.text();
    const count = (xml.match(/<loc>/g) || []).length;
    record("خريطة الموقع", response.ok && count >= 20, `${count} رابط`);
  } catch (error) {
    record("خريطة الموقع", false, String((error && error.message) || error));
  }

  try {
    const response = await get(`${BASE}/api/health`);
    const data = await response.json();
    record(
      "دالة الصحة",
      response.ok && data.ok === true,
      `HTTP ${response.status} · firebase=${data.checks && data.checks.firebase && data.checks.firebase.ok}`
    );
    record(
      "شرح الكود مفعّل",
      Boolean(data.checks && data.checks.explain && data.checks.explain.configured),
      data.checks && data.checks.explain && data.checks.explain.configured
        ? "المفتاح مضبوط"
        : "بلا مفتاح: الصفحة تعمل لكن الأداة معطّلة"
    );
  } catch (error) {
    record("دالة الصحة", false, String((error && error.message) || error));
  }

  try {
    const response = await get(`${DB}/.json?shallow=true`);
    record("قاعدة المحتوى", response.ok, `HTTP ${response.status}`);
  } catch (error) {
    record("قاعدة المحتوى", false, String((error && error.message) || error));
  }

  // تحذير لا يُفشل الفحص: صفحات ضعيفة أو مكرّرة ليست عطلًا تقنيًا.
  const failures = results.filter((item) => !item.ok);
  const stamp = new Date().toISOString().replace("T", " ").slice(0, 16);

  const report = [
    `# فحص ByPen — ${stamp} UTC`,
    "",
    failures.length ? `**${failures.length} فحص فشل.**` : "كل الفحوص نجحت.",
    "",
    "| الفحص | النتيجة | التفاصيل |",
    "| --- | --- | --- |",
    ...results.map((item) => `| ${item.name} | ${item.ok ? "✓" : "✗"} | ${item.detail} |`),
    "",
  ].join("\n");

  fs.mkdirSync(path.join(process.cwd(), "reports"), { recursive: true });
  fs.writeFileSync(path.join(process.cwd(), "reports", "health-latest.md"), report);

  if (failures.length) {
    fs.writeFileSync(path.join(process.cwd(), "reports", "health-failed.txt"), failures.map((f) => f.name).join(", "));
    process.exit(1);
  }
})();
