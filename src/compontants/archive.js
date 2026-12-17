// حالة الأرشيف: المقالات والروايات والمنشورات القديمة مسحوبة من الموقع.
// لا تُحذف من Firebase، ولا تُفتح الكتابة عليه.
//
// الطريقة: تاريخ فاصل. كل ما نُشر قبل ARCHIVE_CUTOFF يبقى مخفيًا من القوائم
// والبحث والروابط الداخلية وخريطة الموقع، وكل ما يُنشر بعد الفاصل يظهر
// تلقائيًا بلا أي تعديل في الكود. أو اضبط curated: true على سجل بعينه ليظهر.
export const ARCHIVE_CUTOFF = "2026-12-17T00:00:00Z";
const CUTOFF_MS = Date.parse(ARCHIVE_CUTOFF);

export const ARCHIVE_COLLECTIONS = ["articles", "novels", "posts"];

const stampOf = (item) => {
  const raw = item && (item.timestamp || item.date);
  if (!raw) return 0;
  const numeric = Number(raw);
  if (Number.isFinite(numeric) && numeric > 0) {
    // أرقام الميلي ثانية أطول من 12 رقمًا؛ ما هو أقصر قد يكون سنة فقط.
    return numeric > 1e11 ? numeric : 0;
  }
  const parsed = Date.parse(String(raw));
  return Number.isFinite(parsed) ? parsed : 0;
};

// سجل يظهر على الموقع: منشور بعد التاريخ الفاصل، أو موسوم يدويًا.
export const isPublished = (item) => {
  if (!item) return false;
  if (item.curated === true) return true;
  const stamp = stampOf(item);
  return stamp > 0 && stamp >= CUTOFF_MS;
};

export const publishedOnly = (rows) => (Array.isArray(rows) ? rows.filter(isPublished) : []);

// مفتاح إظهار الأقسام في القوائم. يبقى false حتى يوجد محتوى حقيقي منشور.
export const ARCHIVE_OPEN = false;
