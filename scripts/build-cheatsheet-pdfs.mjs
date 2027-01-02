// يولّد ملفات PDF للشيتات من نفس بيانات المسارات في src/learn، فلا توجد نسخة ثانية تُصان باليد.
// يعمل قبل البناء: إن لم يوجد متصفح Chrome في البيئة يتخطى التوليد ويترك الملفات المولودة سابقًا.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public", "cheatsheets");
const TRACK_IDS = ["html", "css", "javascript", "python", "ai", "networking", "excel", "git", "sql", "security", "ai-risks", "ai-income", "ai-assist", "prompting", "ai-api", "ai-data", "react", "node-server", "servers", "power-bi", "projects", "crm"];
const BASE = "https://bypen.vercel.app";

const findChrome = () => {
  const candidates = [
    process.env.CHROME_PATH,
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean);
  return candidates.find((candidate) => {
    try {
      fs.accessSync(candidate, fs.constants.X_OK);
      return true;
    } catch {
      return false;
    }
  });
};

const loadTracks = async () => {
  const dir = path.join(root, "src", "learn");
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bypen-tracks-"));
  const tracks = [];
  for (const id of TRACK_IDS) {
    const source = path.join(dir, `${id}.js`);
    if (!fs.existsSync(source)) continue;
    const copy = path.join(tmp, `${id}.mjs`);
    fs.copyFileSync(source, copy);
    const mod = await import(pathToFileURL(copy).href);
    tracks.push(mod.default);
  }
  return tracks;
};

const esc = (value) =>
  String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const label = (value, lang) => (value && (value[lang] || value.ar)) || "";

const PAGE_CSS = `
@page { size: A4; margin: 14mm 12mm; }
* { box-sizing: border-box; }
body { font-family: "Noto Sans Arabic", "Segoe UI", system-ui, sans-serif; color: #16233a; margin: 0; font-size: 10.5pt; line-height: 1.7; }
h1 { font-size: 20pt; margin: 0 0 2mm; color: #1b3a6b; }
.brand { font-weight: 700; letter-spacing: 0.02em; color: #1b3a6b; font-size: 12pt; }
.url { color: #5a6b85; font-size: 9pt; margin: 0 0 6mm; }
.track { margin-top: 6mm; page-break-inside: auto; }
.track-title { font-size: 15pt; margin: 6mm 0 2mm; padding-bottom: 1.5mm; border-bottom: 1.5pt solid #1b3a6b; color: #1b3a6b; }
.group { margin: 4mm 0 0; page-break-inside: avoid; }
.group-title { font-size: 11.5pt; margin: 0 0 1.5mm; color: #1b3a6b; }
ul { margin: 0; padding: 0; list-style: none; }
li { display: flex; gap: 4mm; align-items: baseline; padding: 1mm 0; border-bottom: 0.4pt solid #e3e9f2; page-break-inside: avoid; }
code { font-family: "DejaVu Sans Mono", ui-monospace, monospace; font-size: 9.5pt; color: #12203a; background: #f4f6fa; padding: 0.6mm 1.6mm; border-radius: 2mm; direction: ltr; unicode-bidi: isolate; white-space: pre-wrap; flex: 1 1 auto; }
.note { flex: 0 0 34%; color: #46536b; font-size: 9.5pt; }
.foot { margin-top: 8mm; padding-top: 2mm; border-top: 0.4pt solid #d5ddea; color: #5a6b85; font-size: 8.5pt; }
`;

const buildHtml = (tracks, lang) => {
  const isAr = lang === "ar";
  const dir = isAr ? "rtl" : "ltr";
  const heading = isAr ? "الشيت الكامل" : "All cheatsheets";
  const title = tracks.length === 1 ? label(tracks[0].title, lang) : heading;
  const subtitle = isAr ? "مرجع سريع من ByPen" : "A quick reference from ByPen";
  const body = tracks
    .map(
      (track) => `
    <section class="track">
      ${tracks.length > 1 ? `<h2 class="track-title">${esc(label(track.title, lang))}</h2>` : ""}
      ${track.cheatsheet
        .map(
          (group) => `
        <section class="group">
          <h3 class="group-title">${esc(label(group.group, lang))}</h3>
          <ul>
            ${group.items
              .map(
                (item) =>
                  `<li><code>${esc(item.code)}</code><span class="note">${esc(label(item.note, lang))}</span></li>`
              )
              .join("\n            ")}
          </ul>
        </section>`
        )
        .join("")}
    </section>`
    )
    .join("");

  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
<head>
<meta charset="utf-8" />
<title>${esc(title)} · ByPen</title>
<style>${PAGE_CSS}</style>
</head>
<body>
  <div class="brand">bypen</div>
  <h1>${esc(title)}</h1>
  <p class="url">${esc(subtitle)} · ${BASE}/cheatsheets</p>
  ${body}
  <p class="foot">ByPen · ${BASE} · ${isAr ? "هذا الملف مولّد من نفس محتوى صفحات الشيتات على الموقع." : "Generated from the same content as the cheatsheet pages on the site."}</p>
</body>
</html>`;
};

const main = async () => {
  const chrome = findChrome();
  const tracks = await loadTracks();
  if (!tracks.length) {
    console.log("cheatsheet pdfs: no tracks found, nothing to generate");
    return;
  }
  if (!chrome) {
    console.log("cheatsheet pdfs: no Chrome in this environment, keeping the committed PDFs");
    return;
  }
  fs.mkdirSync(outDir, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bypen-pdf-"));
  const jobs = [];
  for (const lang of ["ar", "en"]) {
    for (const track of tracks) jobs.push({ name: lang === "ar" ? track.id : `${track.id}-en`, tracks: [track], lang });
    jobs.push({ name: lang === "ar" ? "all" : "all-en", tracks, lang });
  }

  for (const job of jobs) {
    const htmlPath = path.join(tmp, `${job.name}.html`);
    const pdfPath = path.join(outDir, `${job.name}.pdf`);
    fs.writeFileSync(htmlPath, buildHtml(job.tracks, job.lang), "utf8");
    execFileSync(
      chrome,
      [
        "--headless",
        "--disable-gpu",
        "--no-sandbox",
        "--no-pdf-header-footer",
        "--virtual-time-budget=4000",
        `--print-to-pdf=${pdfPath}`,
        pathToFileURL(htmlPath).href,
      ],
      { stdio: "pipe" }
    );
    const bytes = fs.statSync(pdfPath).size;
    const head = fs.readFileSync(pdfPath).subarray(0, 5).toString("latin1");
    console.log(`cheatsheet pdfs: ${job.name}.pdf ${bytes} bytes ${head === "%PDF-" ? "ok" : "BAD HEADER"}`);
    if (head !== "%PDF-") throw new Error(`PDF header missing for ${job.name}`);
  }
};

main().catch((error) => {
  console.error("cheatsheet pdfs: failed, keeping existing files:", error.message);
  process.exit(0);
});
