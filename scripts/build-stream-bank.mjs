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
const TRACK_IDS = ["html", "css", "javascript", "python"];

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
        if (!item.code) continue;
        items.push({
          type: "term",
          text: item.code,
          note: label(item.note, "ar"),
          source: `${trackTitle} · ${label(group.group, "ar")}`,
          href: `/learn/${id}/cheatsheet`,
        });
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

  // ترتيب ثابت لكنه مخلوط: لو رتّبنا حسب النوع لعرضت اللوحة 142 مصطلحًا متتاليًا.
  // البصمة تجعل الترتيب نفسه في كل بناء، وتخلط الأنواع والفصول.
  const ranked = [...bank].sort((a, b) => {
    const ha = crypto.createHash("sha1").update(key(a)).digest("hex");
    const hb = crypto.createHash("sha1").update(key(b)).digest("hex");
    return ha < hb ? -1 : ha > hb ? 1 : 0;
  });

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
