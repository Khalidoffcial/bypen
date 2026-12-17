// نقاط نهاية المتجر: إنشاء طلب، واستلام إيصال تحويل، وتسليم الملف، وإصدار رابط
// بعد مراجعة بشرية.
//
// الحدّ الذي يحدد التصميم كله: لا شيء هنا يرى محفظة فودافون كاش، فلا سطر في هذا
// الملف يقول إن دفعًا تُحقّق منه. الإيصال ادّعاء يُخزَّن ويُفتح له التحميل، ويُسجَّل
// صراحة أنه غير مُتحقَّق منه. المراجعة البشرية تبقى في /store/release، وتستطيع
// إلغاء أي رابط أُصدر، لأن كل تنزيل يقرأ حالة الطلب أولًا.
//
// التخزين هو Vercel Blob (لا قاعدة بيانات: كتابة Firebase مقفلة). بلا توكن
// يعمل الإنشاء والمراجعة اليدوية، ويقول الموقع للقارئ الحقيقة بدل زر ميت.
import crypto from "node:crypto";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import zlib from "node:zlib";
import { CATALOG, BUNDLE, INSTAPAY, PAY_PENDING, WALLET } from "../src/store/catalog.js";

const SITE = "https://bypen.vercel.app";
const TOKEN_DAYS = 30;
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const MAX_RECEIPT_BYTES = 3_000_000;
const RECEIPT_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "application/pdf": "pdf",
};

// الأسعار والعناوين من السجل نفسه الذي تقرأه الصفحة، فلا يمكن أن يُعرض سعر
// ويُحاسب عليه آخر.
const PRICES = { ...Object.fromEntries(CATALOG.map((book) => [book.slug, book.price])), [BUNDLE.slug]: BUNDLE.price };
const TITLES = { ...Object.fromEntries(CATALOG.map((book) => [book.slug, book.title])), [BUNDLE.slug]: BUNDLE.title };

const secret = () => process.env.STORE_SECRET || "";
// مفتاح المراجع: قدرة ضيقة ومنفصلة. تدوير هذا المتغيّر أو إفراغه يقطع وصول
// المراجع وحده، ولا يمسّ STORE_SECRET ولا الملفات المرفوعة.
const reviewKey = () => process.env.STORE_REVIEW_KEY || "";
const localDir = () => process.env.STORE_LOCAL_DIR || "";

// ---------------------------------------------------------------- التوقيع

const sign = (payload) => {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const mac = crypto.createHmac("sha256", secret()).update(body).digest("base64url");
  return `${body}.${mac}`;
};

const verify = (token) => {
  if (!secret() || typeof token !== "string") return null;
  const [body, mac] = token.split(".");
  if (!body || !mac) return null;
  const expected = crypto.createHmac("sha256", secret()).update(body).digest("base64url");
  const a = Buffer.from(mac);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  let payload;
  try {
    payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
  } catch (error) {
    return null;
  }
  if (!payload || typeof payload.e !== "number" || payload.e * 1000 < Date.now()) return null;
  if (!TITLES[payload.b]) return null;
  return payload;
};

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

const storageConfigured = () => Boolean(localDir() || process.env.BLOB_READ_WRITE_TOKEN);

// بوابة البيع. مستقلة عن التخزين وعن المفتاح: تخزين جاهز لا يعني بيعًا مفتوحًا.
// مغلقة افتراضيًا، ولا يفتحها إلا STORE_SALES=on صريحًا في بيئة الخادم. وهي تمنع
// استلام الإيصال أصلًا، فلا يُسجَّل طلب ولا يُصدر رابط.
const salesOpen = () => process.env.STORE_SALES === "on";

// مقارنة ثابتة الزمن بين مفتاح مُرسل ومفتاح مخزّن.
const keyMatches = (given, expected) => {
  if (!expected) return false;
  const a = Buffer.from(String(given || ""));
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};

// إيصال التحويل صورة فيها اسم المشتري ورقمه ومبلغه، وكتاب مدفوع لا يجوز أن
// يُقرأ رابطه. كلاهما يُخزَّن مشفّرًا بمفتاح من STORE_SECRET، ويُفكّ على الخادم
// وحده بعد التحقق من الرمز أو المفتاح. حتى لو صار رابط الملف عامًا، لا يفيد.
const sealKey = () => crypto.createHash("sha256").update(`${secret()}:bypen-store`).digest();

const seal = (buffer) => {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", sealKey(), iv);
  const body = Buffer.concat([cipher.update(buffer), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), body]);
};

const unseal = (buffer) => {
  const iv = buffer.subarray(0, 12);
  const tag = buffer.subarray(12, 28);
  const body = buffer.subarray(28);
  const decipher = crypto.createDecipheriv("aes-256-gcm", sealKey(), iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(body), decipher.final()]);
};

// القراءة بالمفتاح من المسار المحدد، دون نشر رابط الملف أو الاعتماد على كاشه.
const readBlobBytes = async (pathname) => {
  const { get } = await blobSdk();
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  try {
    const result = await get(pathname, { access: "private", token, useCache: false });
    if (result?.statusCode === 200) return Buffer.from(await new Response(result.stream).arrayBuffer());
  } catch (error) {
    /* توافق مع مخزن عام قديم */
  }
  try {
    const result = await get(pathname, { access: "public", token });
    if (result?.statusCode === 200) return Buffer.from(await new Response(result.stream).arrayBuffer());
  } catch (error) {
    /* الملف غير متاح */
  }
  return null;
};

const parseRecord = (bytes) => {
  try {
    return bytes ? JSON.parse(bytes.toString("utf8")) : null;
  } catch (error) {
    return null;
  }
};

const storage = {
  // سجل الطلب فيه اسم المشتري ورقمه ومسار إيصاله، فلا يُكتب مقروءًا على رابط:
  // يمرّ بالختم نفسه الذي يمرّ به الإيصال والكتاب.
  async putJson(name, value) {
    const body = Buffer.from(JSON.stringify(value), "utf8");
    await this.putFile(name, body, "application/json");
    return name;
  },

  async getJson(name) {
    // الجديد مختوم؛ والقديم (لو وُجد) يُقرأ كما هو حتى لا يضيع سجل قديم.
    if (localDir()) {
      const sealed = await this.readFile(name);
      if (sealed) return parseRecord(sealed);
      try {
        return parseRecord(await fsp.readFile(path.join(localDir(), name)));
      } catch (error) {
        return null;
      }
    }
    const bytes = await readBlobBytes(name);
    if (!bytes) return null;
    try {
      return parseRecord(unseal(bytes));
    } catch (error) {
      return parseRecord(bytes);
    }
  },

  // كل ملف حساس يُخزَّن مشفّرًا. المحاولة الأولى private (لا رابط عام أصلًا)،
  // وإن كان المخزن عامًا فقط يبقى الملف مشفّرًا فلا يُقرأ من رابطه.
  async putFile(name, buffer, contentType) {
    const sealed = seal(buffer);
    if (localDir()) {
      const target = path.join(localDir(), name);
      await fsp.mkdir(path.dirname(target), { recursive: true });
      await fsp.writeFile(target, sealed);
      return { pathname: name, mode: "local" };
    }
    const { put } = await blobSdk();
    try {
      const result = await put(name, sealed, {
        access: "private",
        contentType: "application/octet-stream",
        addRandomSuffix: false,
        allowOverwrite: true,
        token: process.env.BLOB_READ_WRITE_TOKEN,
      });
      return { pathname: result.pathname || name, mode: "private" };
    } catch (error) {
      const result = await put(name, sealed, {
        access: "public",
        contentType: "application/octet-stream",
        addRandomSuffix: false,
        allowOverwrite: true,
        token: process.env.BLOB_READ_WRITE_TOKEN,
      });
      return { pathname: result.pathname || name, mode: "public-sealed" };
    }
  },

  // قائمة السجلات تحت بادئة (الطلبات). تُقرأ للنشرة في /store/release.
  async listJson(prefix, limit = 100) {
    if (localDir()) {
      let names = [];
      try {
        names = await fsp.readdir(path.join(localDir(), prefix));
      } catch (error) {
        return [];
      }
      const out = [];
      for (const file of names.sort().reverse()) {
        if (!file.endsWith(".json")) continue;
        const record = await this.getJson(`${prefix}${file}`);
        if (record) out.push(record);
      }
      return out;
    }
    const { list } = await blobSdk();
    const { blobs } = await list({ prefix, token: process.env.BLOB_READ_WRITE_TOKEN, limit });
    const out = [];
    for (const row of blobs) {
      try {
        const bytes = await readBlobBytes(row.pathname);
        if (!bytes) continue;
        let record;
        try {
          record = parseRecord(unseal(bytes));
        } catch (error) {
          record = parseRecord(bytes);
        }
        if (record) out.push(record);
      } catch (error) {
        /* صفّ تالف لا يُسقط القائمة */
      }
    }
    return out;
  },

  async removeFile(name) {
    if (localDir()) {
      try {
        await fsp.rm(path.join(localDir(), name), { force: true });
        return true;
      } catch (error) {
        return false;
      }
    }
    try {
      const { del } = await blobSdk();
      await del(name, { token: process.env.BLOB_READ_WRITE_TOKEN });
      return true;
    } catch (error) {
      return false;
    }
  },

  async readFile(pathname) {
    if (localDir()) {
      try {
        return unseal(await fsp.readFile(path.join(localDir(), pathname)));
      } catch (error) {
        return null;
      }
    }
    const bytes = await readBlobBytes(pathname);
    if (!bytes) return null;
    try {
      return unseal(bytes);
    } catch (error) {
      return null;
    }
  },
};

// ---------------------------------------------------------------- أدوات

const orderCode = () => {
  const bytes = crypto.randomBytes(5);
  let out = "";
  for (const byte of bytes) out += ALPHABET[byte % ALPHABET.length];
  return `BYP-${out}`;
};

const readBody = (req) => {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string" && req.body.trim()) {
    try {
      return JSON.parse(req.body);
    } catch (error) {
      return {};
    }
  }
  return {};
};

const clean = (value, max) => String(value || "").trim().slice(0, max);
const phoneDigits = (value) => String(value || "").replace(/[^\d]/g, "");
const codePattern = /^BYP-[2-9A-HJ-NP-Z]{5}$/;

// لا رابط واتساب في المتجر: الرقمان المعلنان للتحويل فقط، ولا يفتح الموقع
// محادثة مع أحدهما. الحقل يبقى فارغًا لأن الواجهة تخفي الزر حين يفرغ.
const waLink = () => "";

const orderName = (code) => `store/orders/${code}.json`;

// ---------------------------------------------------------------- الطلب

const createOrder = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method" });
    return;
  }
  // البيع المغلق لا ينشئ طلبًا أصلًا: الزر المعطّل في الواجهة ليس إغلاقًا،
  // والإغلاق هنا.
  if (!salesOpen()) {
    res.status(503).json({
      ok: false,
      error: "sales_closed",
      message: "المتجر لا يستقبل مالًا بعد. لا تحوّل، ولا يُفتح تحميل. يُعلَن الفتح هنا.",
    });
    return;
  }
  const body = readBody(req);
  const book = clean(body.book, 40);
  if (!PRICES[book]) {
    res.status(400).json({ ok: false, error: "book", message: "كتاب غير معروف." });
    return;
  }
  const name = clean(body.name, 80);
  const phone = phoneDigits(body.phone).slice(0, 15);
  const email = clean(body.email, 120);
  if (name.length < 2) {
    res.status(400).json({ ok: false, error: "name", message: "اكتب اسمك كما تريد أن يظهر في الطلب." });
    return;
  }
  if (phone.length < 10) {
    res.status(400).json({ ok: false, error: "phone", message: "رقم الهاتف غير مكتمل. اكتبه بالكامل." });
    return;
  }
  const amount = PRICES[book];
  if (body.amount !== undefined && Number(body.amount) !== amount) {
    res.status(409).json({
      ok: false,
      error: "price",
      message: "السعر تغيّر. أعد تحميل الصفحة لترى السعر الحالي.",
      amount,
    });
    return;
  }
  // الطلب يُكتب سجلًا عند إنشائه. بلا سجل لا يوجد ما يُستلم: كود مُخترع، أو كود
  // من فترة كان فيها الإنشاء بلا بوابة، لا يُطابق شيئًا فلا يُصدر له رابط.
  if (!storageConfigured()) {
    res.status(503).json({
      ok: false,
      error: "storage_off",
      message: "الشراء غير مفعّل بعد. لا تحوّل الآن؛ يُعلَن الفتح هنا.",
    });
    return;
  }
  const code = orderCode();
  await storage.putJson(orderName(code), {
    code,
    book,
    amount,
    name,
    phone,
    email,
    status: "created",
    verified: false,
    at: new Date().toISOString(),
  });
  res.setHeader("cache-control", "no-store");
  res.status(200).json({
    ok: true,
    code,
    amount,
    currency: "EGP",
    book: { slug: book, title: TITLES[book] },
    // وسائل الدفع المعلنة، كل واحدة بصفّها. لا رابط واتساب لأي منها.
    pay: [WALLET, INSTAPAY].filter((option) => option && option.number && option.rail),
    wallet: WALLET,
    sales: salesOpen(),
    at: new Date().toISOString(),
    wa: waLink(book, amount, code, name),
    receipt: storageConfigured(),
  });
};

// ------------------------------------------------- استلام الإيصال والتحميل

// يستقبل صورة التحويل، يحفظها مع الطلب، ويعيد رابط تحميل موقّعًا في الحال.
// الإيصال ادّعاء: يُخزَّن ليُراجَع، ولا يعني أن المال وصل. هذا مكتوب في الرد
// نفسه (verified:false) وفي الصفحة، ويُقرأ عند كل تنزيل.
const claimOrder = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method" });
    return;
  }
  // البيع المغلق يسبق كل شيء: لا إيصال يُستلم، ولا طلب يُسجَّل، ولا رابط يُصدر.
  if (!salesOpen()) {
    res.status(503).json({
      ok: false,
      error: "sales_closed",
      message: "المتجر لا يستقبل مالًا بعد. لا تحوّل، ولا يُفتح تحميل. يُعلَن الفتح هنا.",
    });
    return;
  }
  if (!storageConfigured()) {
    res.status(503).json({
      ok: false,
      error: "storage_off",
      message: "استلام الإيصال على الموقع غير مفعّل بعد. لا تحوّل الآن؛ يُعلَن الفتح هنا.",
    });
    return;
  }
  const body = readBody(req);
  const code = clean(body.code, 12).toUpperCase();
  const book = clean(body.book, 40);
  if (!codePattern.test(code)) {
    res.status(400).json({ ok: false, error: "code", message: "الكود غير صحيح. انسخه من صفحة الطلب." });
    return;
  }
  if (!PRICES[book]) {
    res.status(400).json({ ok: false, error: "book", message: "كتاب غير معروف." });
    return;
  }
  const receipt = body.receipt && typeof body.receipt === "object" ? body.receipt : null;
  const type = receipt ? clean(receipt.type, 40).toLowerCase() : "";
  const ext = RECEIPT_TYPES[type];
  if (!receipt || !ext) {
    res.status(400).json({ ok: false, error: "receipt", message: "أرفق صورة التحويل (JPG أو PNG) أو ملف PDF." });
    return;
  }
  const base64 = String(receipt.data || "").replace(/^data:[^;]+;base64,/, "");
  let buffer;
  try {
    buffer = Buffer.from(base64, "base64");
  } catch (error) {
    res.status(400).json({ ok: false, error: "receipt", message: "تعذّر قراءة الملف. جرّب صورة أصغر." });
    return;
  }
  if (!buffer.length) {
    res.status(400).json({ ok: false, error: "receipt", message: "الملف فارغ." });
    return;
  }
  if (buffer.length > MAX_RECEIPT_BYTES) {
    res.status(413).json({
      ok: false,
      error: "receipt_big",
      message: "الملف أكبر من ٣ ميجابايت. صوّر الإيصال بدقة أقل.",
    });
    return;
  }

  const existing = await storage.getJson(orderName(code));
  // الكود يجب أن يكون سجلًا أنشأه الخادم: لا إيصال على كود مُخترع.
  if (!existing) {
    res.status(404).json({
      ok: false,
      error: "unknown_code",
      message: "لا يوجد طلب بهذا الكود. أنشئ الطلب من صفحة الكتاب أولًا.",
    });
    return;
  }
  if (existing.status === "revoked") {
    res.status(403).json({ ok: false, error: "revoked", message: "أُلغي هذا الطلب." });
    return;
  }
  if (existing.receiptPath || existing.receiptUrl) {
    res.status(409).json({
      ok: false,
      error: "claimed",
      message: "هذا الكود استُخدم لإيصال من قبل. احفظ الكود وتواصل مع صاحب المتجر إن لم يصلك الملف.",
    });
    return;
  }

  // مسار الإيصال يحتوي جزءًا عشوائيًا: الصور شخصية، ولا تُترك باسم يمكن تخمينه.
  const noise = crypto.randomBytes(6).toString("hex");
  const receiptFile = await storage.putFile(`store/receipts/${code}-${noise}.${ext}`, buffer, type);
  const expires = Math.floor(Date.now() / 1000) + TOKEN_DAYS * 24 * 3600;
  const record = {
    code,
    book,
    amount: PRICES[book],
    name: clean(body.name, 80),
    phone: phoneDigits(body.phone).slice(0, 15),
    receiptPath: receiptFile.pathname,
    receiptMode: receiptFile.mode,
    receiptType: type,
    receiptBytes: buffer.length,
    // أهم حقل في هذا السجل: الإيصال لم يُتحقّق منه. من يراجع لاحقًا يقرأ هذا.
    verified: false,
    // لا رابط عند الاستلام: الطلب ينتظر مراجعة بشرية، والرابط يُصدر بعدها بمفتاح.
    status: "awaiting_review",
    at: new Date().toISOString(),
    expiresAt: new Date(expires * 1000).toISOString(),
  };
  await storage.putJson(orderName(code), record);

  res.setHeader("cache-control", "no-store");
  res.status(200).json({
    ok: true,
    code,
    awaitingReview: true,
    verified: false,
    message:
      "وصل إيصالك، والطلب الآن عند المراجعة. يُفتح التحميل بعد التأكد من التحويل، ويصلك الرابط على رقمك. احفظ الكود.",
  });
};

// ---------------------------------------------------------------- المراجعة

const createRelease = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method" });
    return;
  }
  if (!secret()) {
    res.status(503).json({
      ok: false,
      error: "not_configured",
      message:
        "التسليم غير مهيّأ بعد. أضف متغيّر البيئة STORE_SECRET في Vercel (أي نص طويل عشوائي) ثم أعد النشر.",
    });
    return;
  }
  const body = readBody(req);
  const key = String(body.key || "");
  const expected = secret();
  const a = Buffer.from(key);
  const b = Buffer.from(expected);
  const match = a.length === b.length && crypto.timingSafeEqual(a, b);
  if (!match) {
    res.status(401).json({ ok: false, error: "key", message: "المفتاح غير صحيح." });
    return;
  }
  const book = clean(body.book, 40);
  if (!PRICES[book]) {
    res.status(400).json({ ok: false, error: "book", message: "اختر الكتاب." });
    return;
  }
  // بلا كود طلب لا رابط: كل رابط يجب أن يكون قابلًا للإلغاء، والإلغاء يقرأ
  // سجل الطلب. رابط بلا كود ينجو من الإلغاء، وذلك أسوأ من ألا يوجد رابط.
  const code = clean(body.code, 12).toUpperCase();
  if (!codePattern.test(code)) {
    res.status(400).json({
      ok: false,
      error: "code",
      message: "اكتب كود الطلب (BYP-XXXXX). الرابط يُربط به، وبلا كود لا يمكن إلغاؤه.",
    });
    return;
  }
  // الرابط لا يسلّم شيئًا بذاته: التنزيل يقرأ السجل، والسجل لا يسمح إلا بحالة
  // released. فالإصدار هو اللحظة التي يُكتب فيها هذا السماح.
  if (!storageConfigured()) {
    res.status(503).json({
      ok: false,
      error: "storage_off",
      message: "لا تخزين بعد، فلا يمكن تسجيل الإصدار. لن يعمل الرابط بدونه.",
    });
    return;
  }
  const label = clean(body.label, 80);
  const existing = await storage.getJson(orderName(code));
  await storage.putJson(orderName(code), {
    ...(existing || { code, book, name: label, at: new Date().toISOString() }),
    book,
    status: "released",
    releasedAt: new Date().toISOString(),
    releasedBy: "key",
  });
  const expires = Math.floor(Date.now() / 1000) + TOKEN_DAYS * 24 * 3600;
  const token = sign({ b: book, n: code, l: label, e: expires });
  res.setHeader("cache-control", "no-store");
  res.status(200).json({
    ok: true,
    url: `${SITE}/s/${token}`,
    code,
    book: { slug: book, title: TITLES[book] },
    label,
    expiresAt: new Date(expires * 1000).toISOString(),
    days: TOKEN_DAYS,
  });
};

// إلغاء رابط أُصدر بإيصال: يُقرأ عند كل تنزيل، فيصير الإلغاء حقيقيًا لا شكليًا.
const revokeOrder = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method" });
    return;
  }
  if (!secret()) {
    res.status(503).json({ ok: false, error: "not_configured", message: "المراجعة غير مهيّأة." });
    return;
  }
  const body = readBody(req);
  const key = String(body.key || "");
  const a = Buffer.from(key);
  const b = Buffer.from(secret());
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    res.status(401).json({ ok: false, error: "key", message: "المفتاح غير صحيح." });
    return;
  }
  if (!storageConfigured()) {
    res.status(503).json({ ok: false, error: "storage_off", message: "لا يوجد سجل طلبات لإلغائه." });
    return;
  }
  const code = clean(body.code, 12).toUpperCase();
  const record = await storage.getJson(orderName(code));
  // كود بلا سجل (رابط أُصدر يدويًا) يُكتب له سجل إلغاء: الرابط نفسه يحمل الكود،
  // فحالة السجل هي ما يوقفه عند التنزيل.
  await storage.putJson(orderName(code), {
    ...(record || { code, book: clean(body.book, 40) || "", at: new Date().toISOString(), manual: !record }),
    status: clean(body.status, 20) || "revoked",
    revokedAt: new Date().toISOString(),
  });
  res.setHeader("cache-control", "no-store");
  res.status(200).json({ ok: true, code, status: "revoked" });
};

// قائمة الطلبات: سطح المراجعة الذي تُقرأ منه كل طلب. مفتاح فقط، ولا إيصالات
// هنا: الإيصال يُطلب بكوده من showReceipt.
const listOrders = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method" });
    return;
  }
  if (!secret() || !storageConfigured()) {
    res.status(503).json({ ok: false, error: "not_configured", message: "المراجعة غير مهيّأة." });
    return;
  }
  const body = readBody(req);
  const a = Buffer.from(String(body.key || ""));
  const b = Buffer.from(secret());
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    res.status(401).json({ ok: false, error: "key", message: "المفتاح غير صحيح." });
    return;
  }
  const records = await storage.listJson("store/orders/", 100);
  const orders = records
    .filter((record) => record && record.code)
    .sort((left, right) => String(right.at || "").localeCompare(String(left.at || "")))
    .slice(0, 60)
    .map((record) => ({
      code: record.code,
      book: record.book || "",
      title: TITLES[record.book] || record.book || "",
      amount: record.amount || 0,
      name: record.name || "",
      phone: record.phone || "",
      status: record.status || "",
      at: record.at || "",
      hasReceipt: Boolean(record.receiptPath || record.receiptUrl),
      expiresAt: record.expiresAt || "",
    }));
  res.setHeader("cache-control", "no-store");
  res.status(200).json({ ok: true, count: orders.length, orders });
};

// ---------------------------------------------------------------- المراجع

// كل ما يفعله المراجع: يقرأ الطلبات، يرى الإيصال، ويصدر طلبًا واحدًا. لا رفع
// كتب، ولا إلغاء، ولا وصول إلى مفتاح الإدارة، ولا أرقام محافظ.
const reviewGuard = (req, res) => {
  if (!reviewKey()) {
    res.status(503).json({ ok: false, error: "review_off", message: "المراجعة غير مفعّلة بعد." });
    return false;
  }
  const body = readBody(req);
  if (!keyMatches(body.key, reviewKey())) {
    res.status(401).json({ ok: false, error: "key", message: "مفتاح المراجع غير صحيح." });
    return false;
  }
  return true;
};

const reviewOrders = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method" });
    return;
  }
  if (!reviewGuard(req, res)) return;
  if (!storageConfigured()) {
    res.status(503).json({ ok: false, error: "storage_off", message: "لا طلبات بعد." });
    return;
  }
  const records = await storage.listJson("store/orders/", 100);
  const orders = records
    .filter((record) => record && record.code)
    .sort((left, right) => String(right.at || "").localeCompare(String(left.at || "")))
    .slice(0, 60)
    // بلا رقم هاتف وبلا مبالغ داخلية: ما يحتاجه المراجع فقط.
    .map((record) => ({
      code: record.code,
      book: record.book || "",
      title: TITLES[record.book] || record.book || "",
      amount: record.amount || 0,
      name: record.name || "",
      status: record.status || "",
      at: record.at || "",
      hasReceipt: Boolean(record.receiptPath || record.receiptUrl),
      demo: Boolean(record.demo),
    }));
  res.setHeader("cache-control", "no-store");
  res.status(200).json({ ok: true, count: orders.length, orders });
};

const reviewReceipt = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method" });
    return;
  }
  if (!reviewGuard(req, res)) return;
  if (!storageConfigured()) {
    res.status(503).json({ ok: false, error: "storage_off", message: "لا إيصالات بعد." });
    return;
  }
  const body = readBody(req);
  const code = clean(body.code, 12).toUpperCase();
  const record = await storage.getJson(orderName(code));
  if (!record || !record.receiptPath) {
    res.status(404).json({ ok: false, error: "missing", message: "لا يوجد إيصال بهذا الكود." });
    return;
  }
  const bytes = await storage.readFile(record.receiptPath);
  if (!bytes) {
    res.status(503).json({ ok: false, error: "unreadable", message: "تعذّر قراءة الملف من التخزين." });
    return;
  }
  res.setHeader("content-type", record.receiptType || "application/octet-stream");
  res.setHeader("cache-control", "private, max-age=0, no-store");
  res.status(200).send(bytes);
};

// إصدار طلب واحد: الكتاب يُقرأ من السجل، فلا يختار المراجع كتابًا بنفسه.
const reviewRelease = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method" });
    return;
  }
  if (!reviewGuard(req, res)) return;
  if (!storageConfigured() || !secret()) {
    res.status(503).json({ ok: false, error: "not_configured", message: "التسليم غير مهيّأ." });
    return;
  }
  const body = readBody(req);
  const code = clean(body.code, 12).toUpperCase();
  if (!codePattern.test(code)) {
    res.status(400).json({ ok: false, error: "code", message: "كود الطلب غير صحيح." });
    return;
  }
  const record = await storage.getJson(orderName(code));
  if (!record) {
    res.status(404).json({ ok: false, error: "unknown_code", message: "لا يوجد طلب بهذا الكود." });
    return;
  }
  if (record.status === "revoked") {
    res.status(403).json({ ok: false, error: "revoked", message: "هذا الطلب ملغى، لا يُصدر." });
    return;
  }
  if (!PRICES[record.book]) {
    res.status(400).json({ ok: false, error: "book", message: "كتاب الطلب غير معروف." });
    return;
  }
  const expires = Math.floor(Date.now() / 1000) + TOKEN_DAYS * 24 * 3600;
  await storage.putJson(orderName(code), {
    ...record,
    status: "released",
    releasedAt: new Date().toISOString(),
    releasedBy: "reviewer",
  });
  res.setHeader("cache-control", "no-store");
  res.status(200).json({
    ok: true,
    code,
    demo: Boolean(record.demo),
    url: `${SITE}/s/${sign({ b: record.book, n: code, l: record.name || "", e: expires })}`,
    book: { slug: record.book, title: TITLES[record.book] },
    expiresAt: new Date(expires * 1000).toISOString(),
    days: TOKEN_DAYS,
  });
};

// طلبات تجريبية: تُنشأ وتُمسح بمفتاح الإدارة وحده، وتُوسم demo فتُعرف في القائمة
// وتُمسح كلها بعد العرض، فلا تبقى طلبية وهمية في القائمة الحقيقية.
// أكواد تجريبية بحروف مسموحة فقط في صيغة الكود (لا أرقام 0 و1).
const DEMO_CODES = ["BYP-DEMAA", "BYP-DEMAB", "BYP-DEMAC"];
// أكواد من نسخة سابقة، تُمسح أيضًا حتى لا يبقى لها أثر.
const DEMO_CODES_OLD = ["BYP-TEST1", "BYP-TEST2", "BYP-TEST3"];
const demoOrders = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method" });
    return;
  }
  if (!secret() || !keyMatches(readBody(req).key, secret())) {
    res.status(401).json({ ok: false, error: "key", message: "مفتاح الإدارة غير صحيح." });
    return;
  }
  if (!storageConfigured()) {
    res.status(503).json({ ok: false, error: "storage_off", message: "لا تخزين." });
    return;
  }
  const mode = clean(readBody(req).mode, 10) || "create";
  if (mode === "clear") {
    let removed = 0;
    for (const code of [...DEMO_CODES, ...DEMO_CODES_OLD]) {
      const record = await storage.getJson(orderName(code));
      if (record && record.receiptPath) await storage.removeFile(record.receiptPath);
      if (record) {
        await storage.removeFile(orderName(code));
        removed += 1;
      }
    }
    res.status(200).json({ ok: true, cleared: removed });
    return;
  }
  // إيصال وهمي: صورة صغيرة مولّدة هنا، لا صورة شخص حقيقي.
  const fake = Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
    "base64"
  );
  const created = [];
  const books = CATALOG.slice(0, 3).map((book) => book.slug);
  for (let index = 0; index < DEMO_CODES.length; index += 1) {
    const code = DEMO_CODES[index];
    const book = books[index] || books[0];
    const receiptFile = await storage.putFile(`store/receipts/${code}-demo.png`, fake, "image/png");
    await storage.putJson(orderName(code), {
      code,
      book,
      amount: PRICES[book],
      name: `طلب تجريبي ${index + 1} — لا تحوّل`,
      phone: "",
      receiptPath: receiptFile.pathname,
      receiptType: "image/png",
      receiptBytes: fake.length,
      verified: false,
      demo: true,
      status: "awaiting_review",
      at: new Date().toISOString(),
    });
    created.push(code);
  }
  res.status(200).json({ ok: true, created });
};

// ------------------------------------------------------------ رفع الكتب

// يُستخدم مرة عند التجهيز: يرفع ملفات EPUB إلى Blob، فيعمل التسليم بلا قرص ولا
// مستودع عام. مفتوح بالمفتاح نفسه، ولا يقبل إلا ملفات EPUB.
const seedBook = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method" });
    return;
  }
  if (!secret() || !storageConfigured()) {
    res.status(503).json({ ok: false, error: "not_configured", message: "التخزين أو المفتاح غير مهيّأ بعد." });
    return;
  }
  const body = readBody(req);
  const a = Buffer.from(String(body.key || ""));
  const b = Buffer.from(secret());
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    res.status(401).json({ ok: false, error: "key", message: "المفتاح غير صحيح." });
    return;
  }
  const slug = clean(body.slug, 40);
  if (!PRICES[slug] || slug === BUNDLE.slug) {
    res.status(400).json({ ok: false, error: "book", message: "اختر كتابًا واحدًا (لا الحزمة)." });
    return;
  }
  const base64 = String((body.file && body.file.data) || "").replace(/^data:[^;]+;base64,/, "");
  let buffer;
  try {
    buffer = Buffer.from(base64, "base64");
  } catch (error) {
    res.status(400).json({ ok: false, error: "file", message: "تعذّر قراءة الملف." });
    return;
  }
  if (buffer.length < 1000 || buffer.slice(0, 2).toString() !== "PK") {
    res.status(400).json({ ok: false, error: "file", message: "هذا ليس ملف EPUB صالحًا." });
    return;
  }
  const savedPath = await storage.putFile(`books/${slug}.epub`, buffer, "application/epub+zip");
  res.setHeader("cache-control", "no-store");
  res.status(200).json({ ok: true, slug, path: savedPath.pathname, mode: savedPath.mode, bytes: buffer.length });
};

// الإيصال لا يُقرأ من رابطه: يُقرأ من هنا بمفتاح المراجعة، ويُرسل إلى المتصفح
// الذي طلبه فقط. هذا ما يمنع أن يصير اسم مشترٍ ورقمه صورةً متاحة لمن رأى رابطًا.
const showReceipt = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method" });
    return;
  }
  if (!secret() || !storageConfigured()) {
    res.status(503).json({ ok: false, error: "not_configured", message: "المراجعة غير مهيّأة." });
    return;
  }
  const body = readBody(req);
  const a = Buffer.from(String(body.key || ""));
  const b = Buffer.from(secret());
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    res.status(401).json({ ok: false, error: "key", message: "المفتاح غير صحيح." });
    return;
  }
  const code = clean(body.code, 12).toUpperCase();
  const record = await storage.getJson(orderName(code));
  if (!record || !record.receiptPath) {
    res.status(404).json({ ok: false, error: "missing", message: "لا يوجد إيصال بهذا الكود." });
    return;
  }
  const bytes = await storage.readFile(record.receiptPath);
  if (!bytes) {
    res.status(503).json({ ok: false, error: "unreadable", message: "تعذّر قراءة الملف من التخزين." });
    return;
  }
  res.setHeader("content-type", record.receiptType || "application/octet-stream");
  res.setHeader("cache-control", "private, max-age=0, no-store");
  res.setHeader("content-length", String(bytes.length));
  res.status(200).send(bytes);
};

// ---------------------------------------------------------------- التسليم

// لا تُحفظ ملفات الكتب في هذا المستودع لأنه عام، وأي ملف فيه يُصبح متاحًا للجميع،
// فيصير الدفع بلا معنى. BOOKS_DIR يشير إلى مجلد خاص.
const bookDirs = () => {
  const dir = process.env.BOOKS_DIR || "";
  if (!dir) return [];
  return dir.split(",").map((item) => item.trim()).filter(Boolean);
};

// مصدر الملف: قرص خاص (BOOKS_DIR) إن وُجد، ثم Vercel Blob. على Vercel لا يوجد
// قرص دائم، فBlob هو المصدر الذي يعمل في الإنتاج. رابطه لا يُعرض لأحد: الخادم
// يقرأه ويرسله بعد التحقق من الرمز، فلا يصير الكتاب متاحًا بلا دفع.
const readBookFromBlob = async (slug) => {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null;
  return storage.readFile(`books/${slug}.epub`);
};

const readBook = async (slug) => {
  const file = `${slug}.epub`;
  for (const dir of bookDirs()) {
    try {
      const full = path.join(dir, file);
      if (fs.existsSync(full)) return fs.readFileSync(full);
    } catch (error) {
      /* مسار غير موجود: نجرّب التالي */
    }
  }
  return readBookFromBlob(slug);
};

const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();

const crc32 = (buffer) => {
  let crc = -1;
  for (let i = 0; i < buffer.length; i += 1) crc = (crc >>> 8) ^ CRC_TABLE[(crc ^ buffer[i]) & 0xff];
  return (crc ^ -1) >>> 0;
};

const makeZip = (entries) => {
  const chunks = [];
  const central = [];
  let offset = 0;
  entries.forEach(({ name, data }) => {
    const nameBuf = Buffer.from(name, "utf8");
    const deflated = zlib.deflateRawSync(data, { level: 9 });
    const crc = crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(8, 8);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(deflated.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    chunks.push(local, nameBuf, deflated);

    const head = Buffer.alloc(46);
    head.writeUInt32LE(0x02014b50, 0);
    head.writeUInt16LE(20, 4);
    head.writeUInt16LE(20, 6);
    head.writeUInt16LE(0x0800, 8);
    head.writeUInt16LE(8, 10);
    head.writeUInt32LE(crc, 16);
    head.writeUInt32LE(deflated.length, 20);
    head.writeUInt32LE(data.length, 24);
    head.writeUInt16LE(nameBuf.length, 28);
    head.writeUInt32LE(offset, 42);
    central.push(head, nameBuf);
    offset += local.length + nameBuf.length + deflated.length;
  });
  const centralBuf = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(centralBuf.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...chunks, centralBuf, end]);
};

const sendFile = async (req, res) => {
  // ولا تسليم والبيع مغلق: لا شيء يُسلَّم حتى يُفتح البيع بقرار صريح.
  if (!salesOpen()) {
    res.status(503).json({
      ok: false,
      error: "sales_closed",
      message: "المتجر لا يسلّم الآن. يُعلَن الفتح هنا.",
    });
    return;
  }
  const payload = verify(req.query && req.query.t);
  if (!payload) {
    res.status(403).json({
      ok: false,
      error: "token",
      message: "الرابط غير صالح أو انتهت مدته. اطلب رابطًا جديدًا من صاحب المتجر.",
    });
    return;
  }
  // لا تسليم إلا لطلب مُصدَر: يُقرأ السجل عند كل تنزيل، فالإلغاء يعمل فعلًا،
  // والطلب الذي لم يُراجَع بعد لا يسلّم ولو كان معه رمز صالح.
  if (!payload.n || !storageConfigured()) {
    res.status(403).json({
      ok: false,
      error: "not_released",
      message: "هذا الرابط غير مفعّل. التحميل يُفتح بعد مراجعة التحويل.",
    });
    return;
  }
  const record = await storage.getJson(orderName(payload.n));
  if (record && record.demo) {
    // الطلب التجريبي يُصدر ويُسلَّم، لكن ما يصل ليس كتابًا: ملف صغير يقول إن هذا
    // تسليم تجريبي. الغرض تدريب المراجع، لا تسليم نسخة.
    const note = Buffer.from(
      [
        "ByPen — تسليم تجريبي",
        "",
        "هذا ملف تجريبي، وليس كتابًا.",
        "أُصدر من طلب تجريبي في صفحة المراجعة لتدريب المراجع على خطوة الإصدار.",
        "لا يحتوي أي كتاب، ولا يُعتدّ به كتسليم.",
        "",
        `كود الطلب: ${record.code}`,
      ].join("\n"),
      "utf8"
    );
    res.setHeader("content-type", "text/plain; charset=utf-8");
    res.setHeader("content-disposition", 'attachment; filename="bypen-demo-delivery.txt"');
    res.setHeader("cache-control", "private, max-age=0, no-store");
    res.setHeader("x-bypen-demo", "1");
    res.status(200).send(note);
    return;
  }
  if (!record || record.status !== "released") {
    res.status(403).json({
      ok: false,
      error: record && record.status === "revoked" ? "revoked" : "not_released",
      message:
        record && record.status === "revoked"
          ? "أُلغي هذا الرابط. تواصل مع صاحب المتجر بكود طلبك."
          : "التحميل لم يُفتح بعد لهذا الطلب. يُفتح بعد مراجعة التحويل.",
    });
    return;
  }
  let buffer;
  let name;
  if (payload.b === BUNDLE.slug) {
    const entries = (
      await Promise.all(
        CATALOG.map(async (book) => {
          const data = await readBook(book.slug);
          return data ? { name: `${book.title.replace(/[\\/:*?"<>|]/g, "-")}.epub`, data } : null;
        })
      )
    ).filter(Boolean);
    if (entries.length !== CATALOG.length) {
      res.status(503).json({ ok: false, error: "missing_files", message: "ملفات الحزمة غير متاحة على الخادم." });
      return;
    }
    buffer = makeZip(entries);
    name = "bypen-books.zip";
    res.setHeader("content-type", "application/zip");
  } else {
    buffer = await readBook(payload.b);
    if (!buffer) {
      res.status(503).json({ ok: false, error: "missing_file", message: "ملف الكتاب غير متاح على الخادم الآن." });
      return;
    }
    name = `${payload.b}.epub`;
    res.setHeader("content-type", "application/epub+zip");
  }
  res.setHeader("content-disposition", `attachment; filename="${name}"`);
  res.setHeader("cache-control", "private, max-age=0, no-store");
  res.setHeader("content-length", String(buffer.length));
  res.status(200).send(buffer);
};

export default async function handler(req, res) {
  const action = (req.query && req.query.a) || "";
  try {
    if (action === "order") return await createOrder(req, res);
    if (action === "claim") return await claimOrder(req, res);
    if (action === "release") return await createRelease(req, res);
    if (action === "revoke") return await revokeOrder(req, res);
    if (action === "seed") return await seedBook(req, res);
    if (action === "receipt") return await showReceipt(req, res);
    if (action === "orders") return await listOrders(req, res);
    if (action === "review-orders") return await reviewOrders(req, res);
    if (action === "review-receipt") return await reviewReceipt(req, res);
    if (action === "review-release") return await reviewRelease(req, res);
    if (action === "demo-orders") return await demoOrders(req, res);
    if (action === "file") return await sendFile(req, res);
    if (action === "state") {
      res.setHeader("cache-control", "no-store");
      return res.status(200).json({
        ok: true,
        delivery: Boolean(secret()),
        sales: salesOpen(),
        storage: storageConfigured(),
        files: bookDirs().length > 0,
        books: Object.keys(PRICES),
      });
    }
    res.status(404).json({ ok: false, error: "unknown_action" });
  } catch (error) {
    res.status(500).json({ ok: false, error: "server", message: String((error && error.message) || error) });
  }
  return undefined;
}
