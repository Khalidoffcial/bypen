// يكتب public/content/state.json: عدد ما نُشر فعليًا في كل قسم.
// الشريط العلوي يقرأ هذا الملف، فيظهر القسم في القوائم فقط إذا كان فيه محتوى،
// ويختفي إذا فرغ. يعمل وقت البناء، فكل نشر جديد يحدّثه تلقائيًا.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const DB = "https://tiaralamal-default-rtdb.firebaseio.com";
const CUTOFF = Date.parse("2026-12-17T00:00:00Z");
const COLLECTIONS = ["articles", "novels", "posts"];

const stampOf = (item) => {
  const raw = item && (item.timestamp || item.date);
  if (!raw) return 0;
  const numeric = Number(raw);
  if (Number.isFinite(numeric) && numeric > 0) return numeric > 1e11 ? numeric : 0;
  const parsed = Date.parse(String(raw));
  return Number.isFinite(parsed) ? parsed : 0;
};

const isPublished = (item) => {
  if (!item) return false;
  if (item.curated === true) return true;
  const stamp = stampOf(item);
  return stamp > 0 && stamp >= CUTOFF;
};

const fromRepo = (collection) => {
  const dir = path.join(root, "content", collection);
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) return null;
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".json"))
    .map((file) => {
      try {
        return JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
      } catch (error) {
        return null;
      }
    })
    .filter(Boolean);
};

const fromFirebase = async (collection) => {
  try {
    const response = await fetch(`${DB}/${collection}.json`);
    if (!response.ok) return [];
    const data = await response.json();
    return data ? Object.values(data).filter((row) => row && typeof row === "object" && !Array.isArray(row)) : [];
  } catch (error) {
    console.warn(`nav state: ${collection} unreadable: ${error.message}`);
    return [];
  }
};

(async () => {
  const counts = {};
  for (const collection of COLLECTIONS) {
    const rows = fromRepo(collection) || (await fromFirebase(collection));
    counts[collection] = rows.filter(isPublished).length;
  }

  const outDir = path.join(root, "public", "content");
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(
    path.join(outDir, "state.json"),
    JSON.stringify({ ...counts, generatedAt: new Date().toISOString() })
  );
  console.log(`nav state: ${JSON.stringify(counts)}`);
})();
