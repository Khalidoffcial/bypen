// حسابات حاسبة العمر، مفصولة عن الواجهة حتى تُختبر وحدها.
// لا شيء هنا يتصل بالشبكة: كل الحساب داخل المتصفح.

export const DAY = 86400000;

const toUTC = (y, m, d) => Date.UTC(y, m - 1, d);

// "2026-12-21" ← رقم ميلي ثانية بتوقيت UTC، أو null إن كان التاريخ غير موجود
// (مثل 31 فبراير).
export const parseDate = (value) => {
  if (!value) return null;
  const bits = String(value).split("-").map(Number);
  if (bits.length !== 3 || bits.some((n) => !Number.isFinite(n))) return null;
  const [y, m, d] = bits;
  const ms = toUTC(y, m, d);
  const check = new Date(ms);
  if (
    check.getUTCFullYear() !== y ||
    check.getUTCMonth() !== m - 1 ||
    check.getUTCDate() !== d
  ) {
    return null;
  }
  return ms;
};

export const todayUTC = () => {
  const now = new Date();
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
};

export const isoToday = () => {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

// منسّقات التاريخ تتبع لغة الصفحة: عربية للموقع العربي، وإنجليزية بريطانية
// لصفحة الإنجليزية. الأرقام لاتينية في الحالتين كما في بقية الموقع، ولا يبقى
// اسم شهر عربي داخل واجهة إنجليزية.
const FORMATS = new Map();

const localeFor = (lang, hijri) => {
  const base = lang === "en" ? "en-GB" : "ar-EG";
  return hijri ? `${base}-u-ca-islamic-umalqura-nu-latn` : `${base}-u-nu-latn`;
};

const formatterFor = (lang, hijri, options) => {
  const key = `${lang}|${hijri ? "h" : "g"}|${Object.keys(options).join(",")}`;
  if (FORMATS.has(key)) return FORMATS.get(key);
  let format = null;
  try {
    format = new Intl.DateTimeFormat(localeFor(lang, hijri), { timeZone: "UTC", ...options });
  } catch (error) {
    format = null;
  }
  FORMATS.set(key, format);
  return format;
};

const formatWith = (ms, lang, hijri, options) => {
  const format = formatterFor(lang, hijri, options);
  if (!format) return "";
  try {
    return format.format(new Date(ms));
  } catch (error) {
    return "";
  }
};

export const gregorianLabel = (ms, lang = "ar") =>
  formatWith(ms, lang, false, { day: "numeric", month: "long", year: "numeric" });

export const hijriLabel = (ms, lang = "ar") =>
  formatWith(ms, lang, true, { day: "numeric", month: "long", year: "numeric" });

export const weekdayLabel = (ms, lang = "ar") => formatWith(ms, lang, false, { weekday: "long" });

// أجزاء التاريخ الهجري كأرقام: للحساب لا للعرض.
const hijriPartsFmt = (() => {
  try {
    return new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", {
      timeZone: "UTC",
      day: "numeric",
      month: "numeric",
      year: "numeric",
    });
  } catch (error) {
    return null;
  }
})();

export const hijriReady = Boolean(hijriPartsFmt);

export const hijriParts = (ms) => {
  if (!hijriPartsFmt) return null;
  try {
    const parts = hijriPartsFmt.formatToParts(new Date(ms));
    const pick = (type) => Number((parts.find((part) => part.type === type) || {}).value);
    const y = pick("year");
    const m = pick("month");
    const d = pick("day");
    if (!y || !m || !d) return null;
    return { y, m, d };
  } catch (error) {
    return null;
  }
};

// إضافة أشهر ميلادية إلى تاريخ، مع تثبيت اليوم على آخر يوم في الشهر القصير:
// 31 يناير + شهر = 28 أو 29 فبراير.
const addMonths = (ms, months) => {
  const a = new Date(ms);
  const index = a.getUTCMonth() + months;
  const y = a.getUTCFullYear() + Math.floor(index / 12);
  const m = ((index % 12) + 12) % 12;
  const lastDay = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return Date.UTC(y, m, Math.min(a.getUTCDate(), lastDay));
};

// الفرق بين تاريخين بالسنوات والأشهر والأيام كما يفعل التقويم: من 31 يناير إلى
// 1 مارس شهر ويوم واحد، لا شهر وثلاثة أيام.
export const diffYMD = (fromMs, toMs) => {
  const a = new Date(fromMs);
  const b = new Date(toMs);
  let months = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + (b.getUTCMonth() - a.getUTCMonth());
  if (b.getUTCDate() < a.getUTCDate()) months -= 1;
  if (months < 0) months = 0;
  let anchor = addMonths(fromMs, months);
  let days = Math.round((toMs - anchor) / DAY);
  if (days < 0 && months > 0) {
    months -= 1;
    anchor = addMonths(fromMs, months);
    days = Math.round((toMs - anchor) / DAY);
  }
  return {
    y: Math.floor(months / 12),
    m: months % 12,
    d: Math.max(0, days),
  };
};

// يوم ميلادي مطابق لتاريخ هجري: بحث ثنائي داخل نافذة آمنة، لأن التاريخ الهجري
// يتقدم يومًا مع كل يوم ميلادي، فالترتيب محفوظ والبحث صحيح.
export const hijriToGregorian = (target, aroundMs) => {
  if (!hijriPartsFmt) return null;
  const cmp = (ms) => {
    const parts = hijriParts(ms);
    if (!parts) return 0;
    if (parts.y !== target.y) return parts.y - target.y;
    if (parts.m !== target.m) return parts.m - target.m;
    return parts.d - target.d;
  };
  let lo = aroundMs - 400 * DAY;
  let hi = aroundMs + 400 * DAY;
  if (cmp(lo) > 0 || cmp(hi) < 0) return null;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2 / DAY) * DAY;
    const order = cmp(mid);
    if (order === 0) return mid;
    if (order < 0) lo = mid + DAY;
    else hi = mid - DAY;
  }
  return null;
};

// العمر بالهجري: أشهر هجرية كاملة ثم أيام الشهر الجاري.
// التقويم من بيانات المتصفح (أم القرى)، والبحث حول التاريخ الأخير لأن ذكرى
// الميلاد الهجرية تقع قبله بأقل من شهر.
export const hijriAge = (birthMs, nowMs) => {
  const hb = hijriParts(birthMs);
  const hn = hijriParts(nowMs);
  if (!hb || !hn) return null;

  let months = (hn.y - hb.y) * 12 + (hn.m - hb.m);
  if (hn.d < hb.d) months -= 1;
  if (months < 0) {
    return { y: 0, m: 0, d: Math.max(0, Math.round((nowMs - birthMs) / DAY)) };
  }

  const index = hb.m - 1 + months;
  const y = hb.y + Math.floor(index / 12);
  const m = (index % 12) + 1;

  const firstOfMonth = hijriToGregorian({ y, m, d: 1 }, nowMs);
  const nextY = m === 12 ? y + 1 : y;
  const nextM = m === 12 ? 1 : m + 1;
  const firstOfNext = hijriToGregorian({ y: nextY, m: nextM, d: 1 }, nowMs);
  if (firstOfMonth === null || firstOfNext === null) return null;

  const monthLength = Math.round((firstOfNext - firstOfMonth) / DAY);
  const day = Math.min(hb.d, monthLength);
  const anniversary = hijriToGregorian({ y, m, d: day }, nowMs);
  if (anniversary === null) return null;

  return {
    y: Math.floor(months / 12),
    m: months % 12,
    d: Math.max(0, Math.round((nowMs - anniversary) / DAY)),
  };
};

export const nextBirthday = (birthMs, nowMs) => {
  const birth = new Date(birthMs);
  const today = new Date(nowMs);
  let candidate = Date.UTC(today.getUTCFullYear(), birth.getUTCMonth(), birth.getUTCDate());
  if (candidate < nowMs) {
    candidate = Date.UTC(today.getUTCFullYear() + 1, birth.getUTCMonth(), birth.getUTCDate());
  }
  return candidate;
};


// تقدير أولي لمكان التاريخ الهجري في التقويم الميلادي (بداية التقويم 16 يوليو
// 622م)، ثم يضبطه البحث الثنائي في hijriToGregorian على اليوم المطابق بالضبط.
export const hijriEstimate = ({ y, m, d }) =>
  Date.UTC(622, 6, 16) + Math.round(((y - 1) * 354.367 + (m - 1) * 29.5306 + (d - 1)) * DAY);

export const hijriToGregorianDate = (parts) => hijriToGregorian(parts, hijriEstimate(parts));
