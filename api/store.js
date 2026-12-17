// نقاط نهاية المتجر: إنشاء طلب، وإصدار رابط تحميل بعد تأكيد التحويل، وتسليم الملف.
//
// الحدّ الذي يحدد التصميم كله: لا شيء هنا يرى محفظة فودافون كاش. تحويل المحفظة
// لا يُؤكَّد من خادم، فلا يوجد في هذا الملف سطر يزعم أنه تحقق من دفع. الذي يحدث:
// الطلب يُنشأ بكود مرجعي، والمال يصل إلى المحفظة، وإنسان يرى التحويل في المحفظة
// ثم يفتح /store/release ويصدر رابطًا موقّعًا. التسليم نفسه حقيقي ومقيّد: الملف
// لا يُسلَّم إلا برابط موقّع لم ينتهِ.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

// الأسعار هنا هي المرجع الذي يُحاسب عليه الخادم، ويجب أن تطابق src/store/books.js.
// الواجهة ترسل المبلغ الذي عرضته، ويُرفض الطلب إن اختلف الاثنان، فلا يدفع أحد
// مبلغًا غير الذي رآه.
const PRICES = {
  programming: 199,
  ai: 149,
  networking: 149,
  interview: 149,
  cv: 99,
  "first-90-days": 129,
  salary: 129,
  bundle: 599,
};

const TITLES = {
  programming: "البرمجة من الصفر",
  ai: "الذكاء الاصطناعي بالعربية",
  networking: "أساسيات الشبكات بالعربية",
  interview: "مقابلة العمل",
  cv: "السيرة الذاتية التي تفتح المقابلة",
  "first-90-days": "أول تسعين يومًا",
  salary: "التفاوض على الراتب",
  bundle: "الحزمة الكاملة: سبعة كتب",
};

const WALLET = { number: "01027728597", name: "خالد عبد الحميد", rail: "فودافون كاش" };
const SITE = "https://bypen.vercel.app";
const TOKEN_DAYS = 30;
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

const secret = () => process.env.STORE_SECRET || "";

const sign = (payload) => {
  const key = secret();
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const mac = crypto.createHmac("sha256", key).update(body).digest("base64url");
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

// رسالة واتساب جاهزة: الكود والمبلغ والكتاب في نص واحد، حتى يصل الطلب كاملًا.
const waLink = (book, amount, code, name) => {
  const title = TITLES[book];
  const text = [
    `السلام عليكم، حوّلت ${amount} جنيهًا لكتاب «${title}».`,
    `كود الطلب: ${code}`,
    name ? `الاسم: ${name}` : "",
    "سأرسل صورة التحويل في هذه المحادثة.",
  ]
    .filter(Boolean)
    .join("\n");
  return `https://wa.me/20${WALLET.number.replace(/^0/, "")}?text=${encodeURIComponent(text)}`;
};

const createOrder = (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method" });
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
    res.status(400).json({ ok: false, error: "phone", message: "رقم الواتساب غير مكتمل. اكتبه بالكامل." });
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
  const code = orderCode();
  res.setHeader("cache-control", "no-store");
  res.status(200).json({
    ok: true,
    code,
    amount,
    currency: "EGP",
    book: { slug: book, title: TITLES[book] },
    wallet: WALLET,
    at: new Date().toISOString(),
    wa: waLink(book, amount, code, name),
  });
};

const createRelease = (req, res) => {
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
  const label = clean(body.label, 80);
  const expires = Math.floor(Date.now() / 1000) + TOKEN_DAYS * 24 * 3600;
  const token = sign({ b: book, l: label, e: expires });
  res.setHeader("cache-control", "no-store");
  res.status(200).json({
    ok: true,
    url: `${SITE}/s/${token}`,
    book: { slug: book, title: TITLES[book] },
    label,
    expiresAt: new Date(expires * 1000).toISOString(),
    days: TOKEN_DAYS,
  });
};

// من أين تُقرأ ملفات الكتب. لا تُحفظ الملفات في هذا المستودع لأنه عام، وأي ملف
// فيه يُصبح متاحًا للجميع، فيصير الدفع بلا معنى. BOOKS_DIR يشير إلى مجلد خاص
// (قرص أو حزمة دالة تُضمَّن من مستودع خاص)، وإن لم يكن مضبوطًا يبقى التسليم
// عبر واتساب كما تقول الصفحة، ولا يدّعي الموقع أنه سلّم شيئًا.
const bookDirs = () => {
  const dir = process.env.BOOKS_DIR || "";
  if (!dir) return [];
  return dir.split(",").map((item) => item.trim()).filter(Boolean);
};

const readBook = (slug) => {
  const file = `${slug}.epub`;
  for (const dir of bookDirs()) {
    try {
      const full = path.join(dir, file);
      if (fs.existsSync(full)) return fs.readFileSync(full);
    } catch (error) {
      /* مسار غير موجود: نجرّب التالي */
    }
  }
  return null;
};

// حزمة الكتب السبعة كملف ZIP واحد. تُبنى وقت الطلب من الملفات نفسها، بلا مكتبة
// خارجية: الترويسات والجدول المركزي فقط، والضغط deflate القياسي.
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
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(0, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(deflated.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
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

const sendFile = (req, res) => {
  const payload = verify(req.query && req.query.t);
  if (!payload) {
    res.status(403).json({
      ok: false,
      error: "token",
      message: "الرابط غير صالح أو انتهت مدته. اطلب رابطًا جديدًا برسالة على واتساب.",
    });
    return;
  }
  let buffer;
  let name;
  if (payload.b === "bundle") {
    const entries = Object.keys(TITLES)
      .filter((slug) => slug !== "bundle")
      .map((slug) => {
        const data = readBook(slug);
        return data ? { name: `${TITLES[slug].replace(/[\\/:*?"<>|]/g, "-")}.epub`, data } : null;
      })
      .filter(Boolean);
    if (entries.length !== 7) {
      res.status(503).json({ ok: false, error: "missing_files", message: "ملفات الحزمة غير متاحة على الخادم." });
      return;
    }
    buffer = makeZip(entries);
    name = "bypen-books.zip";
    res.setHeader("content-type", "application/zip");
  } else {
    buffer = readBook(payload.b);
    if (!buffer) {
      res.status(503).json({ ok: false, error: "missing_file", message: "ملف الكتاب غير متاح على الخادم. أرسله على واتساب." });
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
    if (action === "order") return createOrder(req, res);
    if (action === "release") return createRelease(req, res);
    if (action === "file") return sendFile(req, res);
    if (action === "state") {
      res.setHeader("cache-control", "no-store");
      return res.status(200).json({
        ok: true,
        delivery: Boolean(secret()),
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
