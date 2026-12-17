// أدوات عرض صغيرة: نصوص، صور، تواريخ، وتنقية المقالات التجريبية.
// لا تغيّر هذه الملفات أي بيانات في Firebase، كلها عرض فقط.

export const plainText = (value) =>
  String(value || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const imageOf = (item) => {
  if (!item || !item.img) return "";
  if (Array.isArray(item.img)) return item.img[0] || "";
  if (typeof item.img === "string") return item.img;
  return "";
};

// اتجاه النص حسب لغته: العربية RTL والإنجليزية LTR
export const isArabic = (value) => /[\u0600-\u06FF]/.test(String(value || ""));

// أسماء الشهور العربية
const MONTHS = {
  ar: {
    jan: "يناير", feb: "فبراير", mar: "مارس", apr: "أبريل",
    may: "مايو", jun: "يونيو", jul: "يوليو", aug: "أغسطس",
    sep: "سبتمبر", oct: "أكتوبر", nov: "نوفمبر", dec: "ديسمبر",
  },
  en: {
    jan: "January", feb: "February", mar: "March", apr: "April",
    may: "May", jun: "June", jul: "July", aug: "August",
    sep: "September", oct: "October", nov: "November", dec: "December",
  },
};
const AR_MONTHS = MONTHS.ar;

const pad = (n) => String(n).padStart(2, "0");

// يحوّل "02 Nov 2026" أو "2026-11-02" إلى { day, month, year }
const parseDate = (raw) => {
  const value = String(raw || "").trim();
  if (!value) return null;

  let match = value.match(/^(\d{1,2})\s+([A-Za-z]{3,})\.?\s+(\d{4})$/);
  if (match) {
    const month = AR_MONTHS[match[2].slice(0, 3).toLowerCase()];
    if (!month) return null;
    return { day: Number(match[1]), month, year: Number(match[3]) };
  }

  match = value.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (match) {
    const month = AR_MONTHS[
      ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"][Number(match[2]) - 1]
    ];
    if (!month) return null;
    return { day: Number(match[3]), month, year: Number(match[1]) };
  }

  return null;
};

// تاريخ مقروء بالعربية، مع الحفاظ على النص الأصلي لو لم نتعرف على الصيغة
export const formatDate = (raw, lang = "ar") => {
  const parsed = parseDate(raw);
  if (!parsed) return String(raw || "").trim();
  if (lang === "en") {
    const key = Object.keys(MONTHS.ar).find((code) => MONTHS.ar[code] === parsed.month);
    return `${parsed.day} ${MONTHS.en[key] || parsed.month} ${parsed.year}`;
  }
  return `${parsed.day} ${parsed.month} ${parsed.year}`;
};

// "17:03:43" -> "17:03"
export const formatTime = (raw) => {
  const match = String(raw || "").trim().match(/^(\d{1,2}):(\d{2})/);
  if (!match) return String(raw || "").trim();
  return `${pad(Number(match[1]))}:${match[2]}`;
};

export const dateTimeAttr = (raw) => {
  const parsed = parseDate(raw);
  if (!parsed) return undefined;
  const months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  const index = months.indexOf(Object.keys(AR_MONTHS).find((k) => AR_MONTHS[k] === parsed.month));
  return `${parsed.year}-${pad(index + 1)}-${pad(parsed.day)}`;
};

// سجلات تجريبية رفعها صاحب الموقع أثناء التجربة: تُخفى من القوائم فقط
const TEST_IDS = new Set(["9999", "163429713", "693404086"]);
const TEST_TITLE = /^(عنو+ان|a\s*article|b\s*novel)$/i;

export const isTestRecord = (item) => {
  if (!item) return false;
  if (TEST_IDS.has(String(item.id || "").trim())) return true;
  return TEST_TITLE.test(String(item.title || "").trim());
};

export const withoutTestRecords = (rows) => rows.filter((item) => !isTestRecord(item));

// بعض المقالات تبدأ نصها بعنوانها نفسه ("Title: ..." أو عنوان مكرر كأول سطر).
// نزيل التكرار من العرض فقط، والمحتوى في Firebase يبقى كما هو.
const escapeRegExp = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const stripTitlePrefix = (text, title) => {
  const raw = String(text || "");
  const cleanTitle = String(title || "").trim();
  if (!raw || !cleanTitle) return raw;

  const bare = cleanTitle.replace(/[«»"'“”]/g, "").trim();
  const words = bare.split(/\s+/).filter(Boolean).map(escapeRegExp).join("\\s+");
  if (!words) return raw;
  const pattern = new RegExp(
    `^\\s*(title\\s*[:：]\\s*)?[«"“']?${words}[»"”']?\\s*[:：]?\\s*`,
    "i"
  );

  const match = raw.match(pattern);
  if (!match) return raw;
  return raw.slice(match[0].length);
};

export const stripLeadingTitle = (html, title) => {
  const raw = String(html || "");
  if (!raw || !String(title || "").trim()) return raw;

  if (!raw.includes("<") || typeof DOMParser === "undefined") {
    return stripTitlePrefix(raw, title);
  }

  const doc = new DOMParser().parseFromString(`<div id="bypen-body">${raw}</div>`, "text/html");
  const root = doc.getElementById("bypen-body");
  if (!root) return raw;

  let first = root.firstElementChild;
  while (first && !first.textContent.trim()) {
    const next = first.nextElementSibling;
    first.remove();
    first = next;
  }

  if (!first) {
    const text = stripTitlePrefix(root.textContent, title);
    return text === root.textContent ? raw : text;
  }

  const before = first.textContent;
  const after = stripTitlePrefix(before, title);

  if (after !== before) {
    if (after.trim()) first.textContent = after;
    else first.remove();
  }

  return root.innerHTML;
};

export const excerpt = (value, max = 180) => {
  const text = plainText(value);
  if (text.length <= max) return text;
  return `${text.slice(0, max).trimEnd()}…`;
};
