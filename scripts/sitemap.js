// يولّد public/sitemap.xml من محتوى Firebase قبل البناء.
// لو تعذر الاتصال، يكتب خريطة بالصفحات الأساسية فقط ولا يفشل البناء.
const fs = require("fs");
const path = require("path");

const BASE = "https://bypen.vercel.app";
const DB = "https://tiaralamal-default-rtdb.firebaseio.com";

const collections = [
  { name: "articles", prefix: "/Articles/" },
  { name: "novels", prefix: "/Articles/" },
];

const readLocal = (name) => {
  const dir = path.join(__dirname, "..", "content", name);
  if (!fs.existsSync(dir)) return null;
  const bundle = {};
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith(".json")) continue;
    try {
      bundle[file.replace(/\.json$/, "")] = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
    } catch (error) {
      console.error("sitemap: skipping", file, error.message);
    }
  }
  return Object.keys(bundle).length ? bundle : null;
};

const toRows = (value) => {
  if (!value) return [];
  const rows = Array.isArray(value) ? value : Object.values(value);
  return rows.filter((row) => row && typeof row === "object" && !Array.isArray(row));
};

const idOf = (row, key) => String(row.id || key || "").replace(/^[a-z]+/i, "").trim();

const escape = (value) =>
  String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const url = (loc, lastmod, changefreq, priority) =>
  `  <url>\n    <loc>${escape(loc)}</loc>${
    lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ""
  }\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;

(async () => {
  const urls = [
    url(`${BASE}/`, "", "daily", "1.0"),
    url(`${BASE}/articles`, "", "daily", "0.9"),
    url(`${BASE}/novels`, "", "daily", "0.9"),
    url(`${BASE}/posts`, "", "weekly", "0.6"),
    url(`${BASE}/courses`, "", "weekly", "0.7"),
    url(`${BASE}/courses/programming-basics-ar`, "", "monthly", "0.6"),
    url(`${BASE}/courses/english-for-beginners`, "", "monthly", "0.6"),
    url(`${BASE}/learn`, "", "weekly", "0.8"),
    url(`${BASE}/cheatsheets`, "", "weekly", "0.7"),
    url(`${BASE}/learn/html`, "", "monthly", "0.7"),
    url(`${BASE}/learn/html/cheatsheet`, "", "monthly", "0.6"),
    url(`${BASE}/learn/css`, "", "monthly", "0.7"),
    url(`${BASE}/learn/css/cheatsheet`, "", "monthly", "0.6"),
    url(`${BASE}/learn/javascript`, "", "monthly", "0.7"),
    url(`${BASE}/learn/javascript/cheatsheet`, "", "monthly", "0.6"),
    url(`${BASE}/learn/python`, "", "monthly", "0.7"),
    url(`${BASE}/learn/python/cheatsheet`, "", "monthly", "0.6"),
  ];

  for (const collection of collections) {
    try {
      let data = readLocal(collection.name);
      if (!data) {
        const response = await fetch(`${DB}/${collection.name}.json`);
        if (!response.ok) throw new Error(String(response.status));
        data = await response.json();
      }
      const rows = toRows(data);
      const keys = data && !Array.isArray(data) ? Object.keys(data) : [];

      rows.forEach((row, index) => {
        const id = idOf(row, keys[index]);
        if (!id) return;
        const stamp = Number(row.timestamp);
        const lastmod = Number.isFinite(stamp) && stamp > 0 ? new Date(stamp).toISOString() : "";
        urls.push(url(`${BASE}${collection.prefix}${id}`, lastmod, "monthly", "0.7"));
      });
    } catch (error) {
      console.warn(`sitemap: skipped ${collection.name}: ${error.message}`);
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join(
    "\n"
  )}\n</urlset>\n`;

  const target = path.join(__dirname, "..", "public", "sitemap.xml");
  fs.writeFileSync(target, xml);
  console.log(`sitemap: ${urls.length} URLs written`);
})();
