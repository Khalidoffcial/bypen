// تحميل ملفات بيانات الواجهة (src/**) داخل سكربت بناء يعمل بـNode، دون مترجم.
// الملفات كلها كائنات ومصفوفات بسيطة، فإزالة كلمات التصدير تكفي لقراءتها.
const fs = require("fs");

function loadModule(file) {
  let src = fs.readFileSync(file, "utf8");
  const names = [...src.matchAll(/export\s+const\s+([A-Za-z0-9_$]+)/g)].map((match) => match[1]);
  const defaultMatch = src.match(/export\s+default\s+([A-Za-z0-9_$]+)\s*;?/);
  const defaultName = defaultMatch ? defaultMatch[1] : null;

  src = src.replace(/^\s*import\s[^\n]*\n/gm, "");
  src = src.replace(/export\s+default\s+[A-Za-z0-9_$]+\s*;?/g, "");
  src = src.replace(/export\s+const\s+/g, "const ");
  src = src.replace(/export\s+function\s+/g, "function ");

  const parts = [...names];
  if (defaultName) parts.push(`default: ${defaultName}`);
  const returned = `{ ${parts.join(", ")} }`;
  // eslint-disable-next-line no-new-func
  const factory = new Function(`${src}\nreturn ${returned};`);
  return factory();
}

module.exports = { loadModule };
