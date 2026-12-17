// نشر صفحات السيرة والمحفظة: إنشاء سجل، قراءته، وحذفه.
//
// الحدّ الذي يحدد التصميم: الزائر لا يملك حسابًا، فلا شيء يُكتب في Firebase
// (كتابتها مقفلة، وتخزين Firebase على خطة Spark يرد 402). التخزين هنا هو
// Vercel Blob: ملف واحد لكل سجل تحت معرّف عشوائي غير قابل للتخمين.
//
// الخصوصية في هذا الملف:
// - المعرّف 16 بايت عشوائية، فلا يمكن الوصول إلى سجل بالتنقيب.
// - السجل لا يُدرج ولا يُفهرس: لا قائمة عامة، وX-Robots-Tag على كل رد.
// - الحذف يحتاج مفتاحًا أنشأه الخادم مرة واحدة وأعاد نسخته للزائر وحدها؛
//   المخزَّن هنا بصمة sha256 للمفتاح، لا المفتاح نفسه.
// - للسجل عمر محدد (180 يومًا)، ويُحذف عند أول قراءة بعده.
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

const SITE = "https://bypen.vercel.app";
const TTL_DAYS = 180;
const ROUTE = { cv: "/cv/", portfolio: "/portfolio/" };
const MAX_IMAGES = 8;
const MAX_IMAGE_BYTES = 1_500_000;
const MAX_RECORD_CHARS = 80_000;
const ID_PATTERN = /^[A-Za-z0-9_-]{16,40}$/;
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";

const assetUrl = (pathname) => `/api/share?asset=${encodeURIComponent(pathname)}`;

const token = () => process.env.BLOB_READ_WRITE_TOKEN || "";
const localDir = () => process.env.SHARE_LOCAL_DIR || "";

const newId = (bytes = 16) => {
  const buffer = crypto.randomBytes(bytes);
  let out = "";
  for (const byte of buffer) out += ALPHABET[byte % ALPHABET.length];
  return out;
};

const newKey = () => crypto.randomBytes(18).toString("base64url");
const hash = (value) => crypto.createHash("sha256").update(String(value)).digest("hex");

// ---------------------------------------------------------------- التخزين

const blobSdk = async () => {
  try {
    return await import("@vercel/blob");
  } catch (error) {
    const failure = new Error("blob_sdk_missing");
    failure.code = "blob_sdk_missing";
    throw failure;
  }
};

const storage = {
  async put(pathname, body, contentType) {
    if (localDir()) {
      const target = path.join(localDir(), pathname);
      await fs.mkdir(path.dirname(target), { recursive: true });
      await fs.writeFile(target, body);
      return;
    }
    const { put } = await blobSdk();
    await put(pathname, body, {
      access: "private",
      contentType,
      addRandomSuffix: false,
      allowOverwrite: true,
      token: token(),
    });
  },

  async list(prefix) {
    if (localDir()) {
      const root = path.join(localDir(), prefix);
      const rows = [];
      const walk = async (dir, base) => {
        let entries = [];
        try {
          entries = await fs.readdir(dir, { withFileTypes: true });
        } catch (error) {
          return;
        }
        for (const entry of entries) {
          const full = path.join(dir, entry.name);
          const relative = `${base}${entry.name}`;
          if (entry.isDirectory()) await walk(full, `${relative}/`);
          else rows.push({ pathname: relative, url: assetUrl(relative) });
        }
      };
      await walk(root, prefix);
      return rows;
    }
    const { list } = await blobSdk();
    const { blobs } = await list({ prefix, token: token() });
    return blobs.map((blob) => ({ pathname: blob.pathname, url: blob.url }));
  },

  async get(pathname) {
    if (localDir()) {
      try {
        return { bytes: await fs.readFile(path.join(localDir(), pathname)) };
      } catch (error) {
        if (error.code !== "ENOENT") throw error;
        return null;
      }
    }
    const { get } = await blobSdk();
    const result = await get(pathname, { access: "private", token: token(), useCache: false });
    if (result?.statusCode !== 200) return null;
    return {
      bytes: Buffer.from(await new Response(result.stream).arrayBuffer()),
      contentType: result.blob.contentType,
    };
  },

  async remove(urls) {
    if (!urls.length) return;
    if (localDir()) {
      for (const url of urls) {
        const name = decodeURIComponent(String(url).split("asset=")[1] || "");
        if (!name) continue;
        try {
          await fs.unlink(path.join(localDir(), name));
        } catch (error) {
          /* الملف راح بالفعل */
        }
      }
      return;
    }
    const { del } = await blobSdk();
    await del(urls, { token: token() });
  },
};

const configured = () => Boolean(localDir() || token());

// ---------------------------------------------------------------- التنظيف

const str = (value, max) => (typeof value === "string" ? value.replace(/\u0000/g, "").trim().slice(0, max) : "");
const list = (value, max, map) => (Array.isArray(value) ? value.slice(0, max).map(map).filter(Boolean) : []);
const oneOf = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback);
const hexColour = (value) => (/^#[0-9a-fA-F]{6}$/.test(String(value || "")) ? String(value).toLowerCase() : "#2563eb");
// الروابط وحدها المسموحة: http و https و mailto. أي شيء آخر (javascript: خاصة) يُسقط.
const safeLink = (value, max = 300) => {
  const clean = str(value, max);
  if (/^https?:\/\//i.test(clean)) return clean;
  if (/^mailto:[^\s]+@[^\s]+$/i.test(clean)) return clean;
  // نطاق مكتوب بلا بروتوكول (linkedin.com/in/x) يُقبل بإضافة https، بدل إسقاطه.
  if (/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/[^\s]*)?$/i.test(clean)) return `https://${clean}`;
  return "";
};

const cleanCv = (raw) => {
  const data = raw && typeof raw === "object" ? raw : {};
  return {
    name: str(data.name, 80),
    title: str(data.title, 120),
    phone: str(data.phone, 40),
    email: str(data.email, 120),
    city: str(data.city, 80),
    link: safeLink(data.link, 200),
    summary: str(data.summary, 1600),
    experience: list(data.experience, 8, (item) => ({
      role: str(item && item.role, 100),
      org: str(item && item.org, 100),
      from: str(item && item.from, 20),
      to: str(item && item.to, 20),
      bullets: str(item && item.bullets, 1200),
    })),
    education: list(data.education, 6, (item) => ({
      degree: str(item && item.degree, 120),
      org: str(item && item.org, 120),
      from: str(item && item.from, 20),
      to: str(item && item.to, 20),
      note: str(item && item.note, 400),
    })),
    skills: str(data.skills, 800),
    languages: list(data.languages, 8, (item) => ({
      name: str(item && item.name, 40),
      level: str(item && item.level, 40),
    })),
    accent: hexColour(data.accent),
    layout: oneOf(data.layout, ["classic", "sidebar", "compact"], "classic"),
    dir: oneOf(data.dir, ["rtl", "ltr"], "rtl"),
    images: {},
  };
};

const cleanPortfolio = (raw) => {
  const data = raw && typeof raw === "object" ? raw : {};
  return {
    name: str(data.name, 80),
    headline: str(data.headline, 140),
    bio: str(data.bio, 1600),
    email: str(data.email, 120),
    accent: hexColour(data.accent),
    projects: list(data.projects, 9, (item) => ({
      title: str(item && item.title, 120),
      desc: str(item && item.desc, 600),
      link: safeLink(item && item.link, 300),
      image: "",
    })),
    links: list(data.links, 8, (item) => ({
      label: str(item && item.label, 40),
      url: safeLink(item && item.url, 300),
    })),
    images: {},
  };
};

const CLEANERS = { cv: cleanCv, portfolio: cleanPortfolio };

// الصور تصل كـ data URL بعد تصغيرها في المتصفح، فلا نثق بحجمها ولا بنوعها.
const decodeImage = (value) => {
  const match = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(String(value || ""));
  if (!match) return null;
  const buffer = Buffer.from(match[2], "base64");
  if (!buffer.length || buffer.length > MAX_IMAGE_BYTES) return null;
  return { buffer, contentType: `image/${match[1]}` };
};

// ---------------------------------------------------------------- القراءة

const recordPath = (id) => `share/${id}/record.json`;

const findRecord = async (id) => {
  const file = await storage.get(recordPath(id));
  if (!file) return null;
  let record = null;
  try {
    record = JSON.parse(file.bytes.toString("utf8"));
  } catch (error) {
    return null;
  }
  if (!record || record.id !== id) return null;
  return record;
};

const purge = async (record) => {
  const rows = await storage.list(`share/${record.id}/`);
  await storage.remove(rows.map((row) => row.url));
};

const publicView = (record) => {
  const data = record.data || {};
  return {
    id: record.id,
    kind: record.kind,
    createdAt: record.createdAt,
    expiresAt: record.expiresAt,
    data,
    images: data.images || {},
  };
};

// ---------------------------------------------------------------- المعالج

const readBody = (req) => {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string" && req.body.trim()) {
    try {
      return JSON.parse(req.body);
    } catch (error) {
      return null;
    }
  }
  return null;
};

const json = (res, status, body) => {
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.setHeader("cache-control", "no-store");
  res.setHeader("x-robots-tag", "noindex, nofollow, noarchive");
  res.status(status).json(body);
};

const create = async (req, res) => {
  const body = readBody(req);
  if (!body) return json(res, 400, { error: "bad_body" });

  const kind = oneOf(body.kind, ["cv", "portfolio"], "");
  if (!kind) return json(res, 400, { error: "bad_kind" });

  const cleaner = CLEANERS[kind];
  const data = cleaner(body.data);

  // حدّ لحجم السجل نفسه: نصّ طويل لا يُقبل، والصفحة لا تحتاج أكثر من ذلك.
  const images = Array.isArray(body.images) ? body.images.slice(0, MAX_IMAGES) : [];
  const uploads = [];
  for (const image of images) {
    const slot = str(image && image.slot, 24).replace(/[^a-z0-9-]/gi, "");
    if (!slot) continue;
    const decoded = decodeImage(image && image.dataUrl);
    if (!decoded) return json(res, 400, { error: "bad_image" });
    uploads.push({ slot, ...decoded });
  }

  const id = newId();
  const deleteKey = newKey();
  const createdAt = new Date().toISOString();
  const expiresAt = new Date(Date.now() + TTL_DAYS * 86400000).toISOString();

  for (const upload of uploads) {
    const pathname = `share/${id}/${upload.slot}.jpg`;
    await storage.put(pathname, upload.buffer, upload.contentType);
    const url = assetUrl(pathname);
    if (kind === "cv") {
      data.images[upload.slot] = url;
    } else if (upload.slot === "photo") {
      data.images.photo = url;
    } else if (upload.slot.startsWith("project-")) {
      const index = Number(upload.slot.slice(8));
      if (Number.isInteger(index) && data.projects[index]) data.projects[index].image = url;
    }
  }

  const record = {
    v: 1,
    id,
    kind,
    createdAt,
    expiresAt,
    deleteHash: hash(deleteKey),
    data,
  };

  const payload = JSON.stringify(record);
  if (payload.length > MAX_RECORD_CHARS) {
    await storage.remove((await storage.list(`share/${id}/`)).map((row) => row.url));
    return json(res, 413, { error: "too_large" });
  }

  await storage.put(recordPath(id), payload, "application/json");
  return json(res, 200, { id, url: `${SITE}${ROUTE[kind]}${id}`, deleteKey, expiresAt });
};

const remove = async (req, res) => {
  const body = readBody(req);
  if (!body) return json(res, 400, { error: "bad_body" });
  const id = str(body.id, 40);
  const key = str(body.key, 120);
  if (!ID_PATTERN.test(id) || !key) return json(res, 400, { error: "bad_request" });

  const record = await findRecord(id);
  if (!record) return json(res, 404, { error: "not_found" });

  const given = Buffer.from(hash(key), "hex");
  const stored = Buffer.from(String(record.deleteHash || ""), "hex");
  if (given.length !== stored.length || !crypto.timingSafeEqual(given, stored)) {
    return json(res, 403, { error: "forbidden" });
  }

  await purge(record);
  return json(res, 200, { deleted: true });
};

const read = async (req, res) => {
  const id = str(req.query && req.query.id, 40);
  if (!ID_PATTERN.test(id)) return json(res, 400, { error: "bad_id" });

  const record = await findRecord(id);
  if (!record) return json(res, 404, { error: "not_found" });

  if (record.expiresAt && new Date(record.expiresAt).getTime() < Date.now()) {
    await purge(record);
    return json(res, 410, { error: "expired" });
  }

  return json(res, 200, publicView(record));
};

const asset = async (req, res) => {
  // لا نمرّر مسارًا عشوائيًا للمخزن: الصورة يجب أن تكون ضمن سجل مشاركة حيّ.
  const name = req.query && req.query.asset;
  const match = typeof name === "string" && /^share\/([A-Za-z0-9_-]{16,40})\/[A-Za-z0-9-]{1,24}\.jpg$/.exec(name);
  if (!match) return json(res, 400, { error: "bad_asset" });

  const record = await findRecord(match[1]);
  if (!record) return json(res, 404, { error: "not_found" });
  if (record.expiresAt && new Date(record.expiresAt).getTime() < Date.now()) {
    await purge(record);
    return json(res, 410, { error: "expired" });
  }
  const links = Object.values(record.data?.images || {});
  for (const project of record.data?.projects || []) links.push(project.image);
  if (!links.includes(assetUrl(name))) return json(res, 404, { error: "not_found" });

  const file = await storage.get(name);
  if (!file) return json(res, 404, { error: "not_found" });
  let contentType = file.contentType;
  if (localDir()) {
    contentType = "image/jpeg";
    if (file.bytes[0] === 0x89 && file.bytes.toString("ascii", 1, 4) === "PNG") contentType = "image/png";
    if (file.bytes.toString("ascii", 8, 12) === "WEBP") contentType = "image/webp";
  }
  if (!["image/jpeg", "image/png", "image/webp"].includes(contentType)) {
    return json(res, 404, { error: "not_found" });
  }
  res.setHeader("content-type", contentType);
  res.setHeader("x-content-type-options", "nosniff");
  res.setHeader("cache-control", "no-store");
  res.setHeader("x-robots-tag", "noindex, nofollow, noarchive");
  return res.status(200).send(file.bytes);
};

export default async function handler(req, res) {
  if (!configured()) {
    return json(res, 503, { error: "storage_off" });
  }

  try {
    if (req.method === "GET") {
      if (req.query && req.query.asset) return await asset(req, res);
      return await read(req, res);
    }
    if (req.method === "POST") {
      const body = readBody(req);
      const action = str(body && body.action, 16) || "create";
      if (action === "delete") return await remove(req, res);
      return await create(req, res);
    }
    res.setHeader("allow", "GET, POST");
    return json(res, 405, { error: "method" });
  } catch (error) {
    const code = (error && error.code) || "storage_failed";
    console.error("[share]", code, String((error && error.message) || error));
    return json(res, 502, { error: code === "blob_sdk_missing" ? "storage_off" : "storage_failed" });
  }
}
