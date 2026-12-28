// يولّد public/sitemap.xml من الصفحات الحقيقية وقت البناء.
// صفحات الأرشيف (مقالات وروايات) لا تُدرج هنا: عناوينها مكرّرة، وإدراجها يدفع
// محركات البحث إلى أضعف صفحات الموقع. تبقى متاحة للزيارة من الأرشيف نفسه.
const fs = require("fs");
const path = require("path");
const { loadModule } = require("./load-data");

const BASE = "https://bypen.vercel.app";
const root = path.join(__dirname, "..");

const escape = (value) =>
  String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const row = (loc, { lastmod, changefreq = "monthly", priority = "0.6" } = {}) =>
  [
    "  <url>",
    `    <loc>${escape(loc)}</loc>`,
    lastmod ? `    <lastmod>${lastmod}</lastmod>` : "",
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    "  </url>",
  ]
    .filter(Boolean)
    .join("\n");

const today = new Date().toISOString().slice(0, 10);

let courses = [];
let guides = [];
let tracks = [];
try {
  courses = loadModule(path.join(root, "src/compontants/courseData.js")).COURSES || [];
} catch (error) {
  console.warn(`sitemap: courses skipped: ${error.message}`);
}
try {
  guides = loadModule(path.join(root, "src/compontants/guides.js")).GUIDES || [];
} catch (error) {
  console.warn(`sitemap: guides skipped: ${error.message}`);
}
try {
  const dir = path.join(root, "src/learn");
  tracks = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".js") && file !== "index.js")
    .map((file) => {
      try {
        const track = loadModule(path.join(dir, file)).default;
        return track && Array.isArray(track.chapters) ? track : null;
      } catch (error) {
        console.warn(`sitemap: track ${file} skipped: ${error.message}`);
        return null;
      }
    })
    .filter(Boolean);
} catch (error) {
  console.warn(`sitemap: tracks skipped: ${error.message}`);
}

const urls = [
  row(`${BASE}/`, { changefreq: "weekly", priority: "1.0", lastmod: today }),
  row(`${BASE}/courses`, { changefreq: "weekly", priority: "0.9", lastmod: today }),
  row(`${BASE}/learn`, { changefreq: "weekly", priority: "0.9", lastmod: today }),
  row(`${BASE}/guides`, { changefreq: "weekly", priority: "0.9", lastmod: today }),
  row(`${BASE}/explain`, { changefreq: "monthly", priority: "0.7", lastmod: today }),
  row(`${BASE}/tools`, { changefreq: "monthly", priority: "0.7", lastmod: today }),
  row(`${BASE}/tools/playground`, { changefreq: "monthly", priority: "0.7", lastmod: today }),
  row(`${BASE}/tools/age`, { changefreq: "monthly", priority: "0.8", lastmod: today }),
  row(`${BASE}/tools/hijri`, { changefreq: "weekly", priority: "0.8", lastmod: today }),
  row(`${BASE}/tools/gpa`, { changefreq: "monthly", priority: "0.8", lastmod: today }),
  row(`${BASE}/tools/tafqeet`, { changefreq: "monthly", priority: "0.9", lastmod: today }),
  row(`${BASE}/cheatsheets`, { changefreq: "monthly", priority: "0.7", lastmod: today }),
  row(`${BASE}/services`, { changefreq: "monthly", priority: "0.6", lastmod: today }),
];

courses.forEach((course) => {
  urls.push(row(`${BASE}/courses/${course.id}`, { priority: "0.8", lastmod: today }));
});

guides.forEach((guide) => {
  urls.push(row(`${BASE}/guides/${guide.slug}`, { priority: "0.8", lastmod: guide.updated || today }));
});

tracks.forEach((track) => {
  urls.push(row(`${BASE}/learn/${track.id}`, { priority: "0.9", lastmod: today }));
  urls.push(row(`${BASE}/learn/${track.id}/cheatsheet`, { priority: "0.7", lastmod: today }));
  track.chapters.forEach((chapter) => {
    urls.push(row(`${BASE}/learn/${track.id}/${chapter.id}`, { priority: "0.7", lastmod: today }));
  });
});

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join(
  "\n"
)}\n</urlset>\n`;

fs.writeFileSync(path.join(root, "public", "sitemap.xml"), xml);
console.log(`sitemap: ${urls.length} URLs written`);
