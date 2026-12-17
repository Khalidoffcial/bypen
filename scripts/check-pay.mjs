// حارس البناء: لا رقم هاتف يُنشر في المتجر إلا رقم موافَق عليه صراحةً.
//
// السبب أن الرقم يعيش في ثابت واحد (src/store/catalog.js)، فأي تعديل عليه ينشره
// في صفحة المتجر وشاشة الدفع معًا. هذا الملف يوقف البناء إن ظهر رقم غير مسموح،
// أو إن عاد رقم أُزيل بطلب صاحبه، فلا يعود شيء إلى النشر بالسهو.
import fs from "node:fs";
import path from "node:path";

// الأرقام المسموح نشرها، كل واحد بموافقة صاحبه. إضافة رقم هنا هي قرار النشر،
// فتُكتب بجانبه هوية صاحبه ومصدر الموافقة.
const APPROVED = [
  "01027728597", // فودافون كاش محمد — تأكيد صاحبه عبر صاحب المتجر، 17 ديسمبر 2026
  "01014647014", // إنستاباي خالد — رقمه الموثّق، وهو نفسه رقم التذييل
];
// لا شيء الآن. أي رقم هنا يُوقف البناء إن ظهر في الحزمة، حتى يُنقل إلى APPROVED.
const REVOKED = [];

const phonePattern = /01\d{9}/g;
const problems = [];

const catalogPath = process.argv[2] || "src/store/catalog.js";
const catalog = fs.readFileSync(catalogPath, "utf8");
const inCatalog = new Set(catalog.match(phonePattern) || []);
for (const number of inCatalog) {
  if (!APPROVED.includes(number)) {
    problems.push(`${catalogPath}: رقم غير موافَق عليه ${number}`);
  }
}

const bundleDir = "build/static/js";
if (fs.existsSync(bundleDir)) {
  // الحزمة نفسها تُفحص أيضًا: فيرجل تحقن REACT_APP_VERCEL_GIT_COMMIT_MESSAGE، فرسالة
  // الالتزام تصل إلى المتصفح. رقم مكتوب في رسالة التزام يظهر هنا كما يظهر في الكود.
  const inBundle = new Set();
  for (const file of fs.readdirSync(bundleDir)) {
    if (!file.endsWith(".js")) continue;
    const text = fs.readFileSync(path.join(bundleDir, file), "utf8");
    for (const match of text.matchAll(/01\d{9}/g)) inBundle.add(match[0]);
    for (const number of REVOKED) {
      if (text.includes(number)) problems.push(`${bundleDir}/${file}: رقم مُلغى ${number}`);
    }
  }
  for (const number of inBundle) {
    if (!APPROVED.includes(number)) {
      problems.push(`${bundleDir}: رقم غير موافَق عليه في الحزمة ${number}`);
    }
  }
}

if (problems.length) {
  console.error("check-pay: البناء موقوف.");
  for (const problem of problems) console.error(`  - ${problem}`);
  console.error("  لا يُنشر رقم هاتف إلا بعد موافقة صاحبه، وبإضافته إلى APPROVED هنا.");
  process.exit(1);
}
console.log(`check-pay: ok — ${inCatalog.size} رقم معلن، وكلها موافَق عليها.`);
