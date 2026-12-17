// يجمع ملفات المحتوى داخل content/ إلى ملف واحد لكل مجموعة داخل public/content/،
// بالشكل نفسه الذي كانت تعيده قاعدة البيانات، فلا يتغير شيء في الواجهة.
// يعمل قبل البناء، ولا يحتاج شبكة ولا قاعدة بيانات.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = path.join(root, "content");
const outDir = path.join(root, "public", "content");

const main = () => {
  if (!fs.existsSync(contentDir)) {
    console.log("content index: no content/ directory, nothing to build");
    return;
  }
  fs.mkdirSync(outDir, { recursive: true });
  const counts = {};
  // كل مجموعة معروفة تحصل على ملف، ولو فارغًا: الملف الفارغ يعني "لا يوجد محتوى"
  // ويمنع الرجوع إلى قاعدة البيانات فيُعيد ما حُذف.
  const known = new Set(["articles", "novels", "posts", "categories", "replyIndex", ...fs.readdirSync(contentDir)]);
  for (const collection of known) {
    const dir = path.join(contentDir, collection);
    if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
      fs.writeFileSync(path.join(outDir, `${collection}.json`), "{}", "utf8");
      console.log(`content index: ${collection} -> empty`);
      continue;
    }
    const bundle = {};
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith(".json")) continue;
      const key = file.replace(/\.json$/, "");
      try {
        bundle[key] = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
      } catch (error) {
        console.error(`content index: skipping ${collection}/${file}: ${error.message}`);
      }
    }
    counts[collection] = Object.keys(bundle).length;
    const target = path.join(outDir, `${collection}.json`);
    fs.writeFileSync(target, JSON.stringify(bundle), "utf8");
    const kb = Math.round(fs.statSync(target).size / 1024);
    console.log(`content index: ${collection} -> ${Object.keys(bundle).length} items, ${kb} kB`);
  }
  fs.writeFileSync(path.join(outDir, "counts.json"), JSON.stringify(counts), "utf8");
  console.log("content index: counts ->", JSON.stringify(counts));
};

main();
