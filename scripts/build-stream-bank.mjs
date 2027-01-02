// يبني بنك المحتوى الدوّار من مواد موجودة فعلًا في المستودع:
// مصطلحات الشيتات، وتمارين الفصول مع حلولها، ونصائح الفصول، ودروس الدورات.
// وأي ملف يضعه الإنسان في content/stream/ يُضاف فوقها بلا تعديل كود.
// الناتج: public/content/stream.json — لا شبكة ولا قاعدة بيانات.
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public", "content");
const TRACK_IDS = ["html", "css", "javascript", "python", "ai", "networking", "excel", "git", "sql", "security", "ai-risks", "ai-income", "ai-assist", "prompting", "ai-api", "ai-data", "react", "node-server", "servers", "power-bi", "projects", "crm"];

const importTrack = async (id) => {
  const source = path.join(root, "src", "learn", `${id}.js`);
  if (!fs.existsSync(source)) return null;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bypen-stream-"));
  const copy = path.join(tmp, `${id}.mjs`);
  fs.copyFileSync(source, copy);
  const mod = await import(pathToFileURL(copy).href);
  return mod.default;
};

const importCourses = async () => {
  const source = path.join(root, "src", "compontants", "courseData.js");
  if (!fs.existsSync(source)) return [];
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bypen-courses-"));
  const copy = path.join(tmp, "courseData.mjs");
  fs.copyFileSync(source, copy);
  const mod = await import(pathToFileURL(copy).href);
  return mod.COURSES || [];
};

const label = (value, lang) => (value && (value[lang] || value.ar)) || "";

// صف الشيت لا يدخل البنك إلا إذا كان يقف وحده: اسم، وسطر يشرحه، ثم المقتطف إن لزم.
// المقتطف وحده بلا اسم ولا معنى لا يعلّم شيئًا، فلا يُنشر.
const NAME_PATTERNS = [
  /^[a-z_][a-z0-9_]*\.([a-z_][a-z0-9_]*)\s*\(/i,
  /^[a-z_][a-z0-9_]*\.([a-z_][a-z0-9_]*)\s*=/i,
  /^([a-z][a-z0-9-]*)\s*:/i,
  /^([a-z][a-z0-9-]*)\s*\(/i,
  /^([a-z_][a-z0-9_-]*)\s*=/i,
  /^(?:def|class)\s+([a-z_][a-z0-9_]*)/i,
  /^import\s+([a-z_][a-z0-9_.]*)/i,
];
const GENERIC = new Set(["el", "x", "y", "n", "a", "b", "f", "obj", "item", "value", "key"]);

const asTerm = (item, source, href) => {
  if (!item || !item.code) return null;
  const code = String(item.code).trim();
  const line = label(item.note, "ar").trim();
  if (line.length < 12) return null;

  let name = "";
  for (const pattern of NAME_PATTERNS) {
    const match = code.match(pattern);
    if (match) {
      name = match[1];
      break;
    }
  }
  if (!name || name.length < 3) return null;
  if (GENERIC.has(name.toLowerCase())) return null;
  if (/^["'#]/.test(code)) return null;
  if (/^import\s/i.test(code)) return null;
  if (["type"].includes(name.toLowerCase())) return null;

  const snippet = code.length > 46 || code.includes("\n") ? code : "";
  return {
    type: "term",
    name,
    text: name,
    line,
    snippet,
    source,
    href,
  };
};


const main = async () => {
  const items = [];

  for (const id of TRACK_IDS) {
    const track = await importTrack(id);
    if (!track) continue;
    const trackTitle = label(track.title, "ar");

    for (const chapter of track.chapters || []) {
      for (const block of chapter.blocks || []) {
        if (block.kind === "tip" && block.text) {
          items.push({
            type: "tip",
            text: block.text,
            source: `${trackTitle} · ${label(chapter.title, "ar")}`,
            href: `/learn/${id}/${chapter.id}`,
          });
        }
      }
      if (chapter.exercise && chapter.exercise.task && chapter.exercise.answer) {
        items.push({
          type: "exercise",
          text: chapter.exercise.task,
          answer: chapter.exercise.answer,
          source: `${trackTitle} · ${label(chapter.title, "ar")}`,
          href: `/learn/${id}/${chapter.id}`,
        });
      }
    }

    for (const group of track.cheatsheet || []) {
      for (const item of group.items || []) {
        const term = asTerm(item, `${trackTitle} · ${label(group.group, "ar")}`, `/learn/${id}/cheatsheet`);
        if (term) items.push(term);
      }
    }
  }

  for (const course of await importCourses()) {
    for (const lesson of course.lessons || []) {
      for (const block of lesson.blocks || []) {
        if (block.kind === "tip" && block.text) {
          items.push({
            type: "tip",
            text: block.text,
            source: `${label(course.title, "ar")} · ${label(lesson.title, "ar")}`,
            href: `/courses/${course.id}/${lesson.id}`,
          });
        }
      }
    }
  }

  // ملفات يضيفها الإنسان: محتوى/stream/*.json، كل ملف مصفوفة عناصر.
  const handDir = path.join(root, "content", "stream");
  let handCount = 0;
  if (fs.existsSync(handDir)) {
    for (const file of fs.readdirSync(handDir).sort()) {
      if (!file.endsWith(".json")) continue;
      try {
        const rows = JSON.parse(fs.readFileSync(path.join(handDir, file), "utf8"));
        if (!Array.isArray(rows)) continue;
        for (const row of rows) {
          if (!row || !row.text || !row.type) continue;
          items.push(row);
          handCount += 1;
        }
      } catch (error) {
        console.error(`stream: skipping ${file}: ${error.message}`);
      }
    }
  }

  // ترتيب ثابت حتى لا يتغير العنصر المرتبط بالساعة بين بناء وبناء.
  const key = (item) => `${item.type}|${item.text}`;
  const seen = new Set();
  const bank = items.filter((item) => {
    const k = key(item);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });

  // ترتيب ثابت يتناوب: تمرين، نصيحة، مصطلح. لا يتكرر نوع في نافذتين متتاليتين،
  // والتمارين والنصائح تأتي ضعف المصطلحات.
  const hash = (value) => crypto.createHash("sha1").update(value).digest("hex");
  const byType = (type) =>
    bank
      .filter((item) => item.type === type)
      .sort((a, b) => (hash(key(a)) < hash(key(b)) ? -1 : 1));

  const exercises = byType("exercise");
  const tips = byType("tip");
  const terms = byType("term");
  const others = bank.filter((item) => !["exercise", "tip", "term"].includes(item.type));

  const ranked = [];
  const cycle = [exercises, tips, terms];
  let cursor = 0;
  while (ranked.length < bank.length) {
    const list = cycle[cursor % cycle.length];
    cursor += 1;
    if (!list.length) continue;
    ranked.push(list.shift());
  }
  ranked.push(...others);

  // نسخة موقّعة: لو أضاف الإنسان ملفات جديدة، الزائر الذي خزّن البنك القديم يستبدله.
  const version = crypto.createHash("sha1").update(JSON.stringify(ranked)).digest("hex").slice(0, 12);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "stream.json"), JSON.stringify({ version, items: ranked }), "utf8");
  const counts = bank.reduce((acc, item) => ({ ...acc, [item.type]: (acc[item.type] || 0) + 1 }), {});
  console.log(`stream bank: ${ranked.length} items (${handCount} hand-added)`, JSON.stringify(counts));
};

main().catch((error) => {
  console.error("stream bank failed:", error.message);
  process.exit(1);
});
