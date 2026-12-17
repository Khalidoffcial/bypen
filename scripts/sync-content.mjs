// يسحب محتوى الموقع مرة واحدة من قاعدة البيانات إلى ملفات داخل المستودع.
// بعد هذه الخطوة يصبح المستودع هو مصدر المحتوى، والنشر = ملف جديد + دفع إلى main.
// التشغيل: node scripts/sync-content.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DB = "https://tiaralamal-default-rtdb.firebaseio.com";
const COLLECTIONS = ["articles", "novels", "posts", "categories", "replyIndex"];

const main = async () => {
  for (const collection of COLLECTIONS) {
    const response = await fetch(`${DB}/${collection}.json`);
    if (!response.ok) {
      console.log(`sync-content: ${collection} skipped (${response.status})`);
      continue;
    }
    const data = await response.json();
    if (!data || typeof data !== "object") {
      console.log(`sync-content: ${collection} empty`);
      continue;
    }
    const dir = path.join(root, "content", collection);
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    let written = 0;
    for (const key of Object.keys(data)) {
      const value = data[key];
      if (!value || typeof value !== "object" || Array.isArray(value)) continue;
      fs.writeFileSync(path.join(dir, `${key}.json`), `${JSON.stringify(value, null, 2)}\n`, "utf8");
      written += 1;
    }
    console.log(`sync-content: ${collection} -> ${written} files`);
  }
};

main().catch((error) => {
  console.error("sync-content failed:", error.message);
  process.exit(1);
});
