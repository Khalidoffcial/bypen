// تفقيط: تحويل الأرقام إلى كلمات عربية بقواعد النحو المعتمدة في الشيكات والفواتير.
// الحساب هنا مجرّد من الواجهة حتى يُختبر وحده، ويُقارن بمرجع مستقل.

const ONES = ["", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة"];
// الأعداد 3-10 تخالف المعدود في التذكير والتأنيث: ثلاثة جنيهات، ثلاث هللات.
const ONES_FEM = ["", "إحدى", "اثنتان", "ثلاث", "أربع", "خمس", "ست", "سبع", "ثمان", "تسع"];

const TEENS = [
  "عشرة",
  "أحد عشر",
  "اثنا عشر",
  "ثلاثة عشر",
  "أربعة عشر",
  "خمسة عشر",
  "ستة عشر",
  "سبعة عشر",
  "ثمانية عشر",
  "تسعة عشر",
];
const TEENS_FEM = [
  "عشر",
  "إحدى عشرة",
  "اثنتا عشرة",
  "ثلاث عشرة",
  "أربع عشرة",
  "خمس عشرة",
  "ست عشرة",
  "سبع عشرة",
  "ثماني عشرة",
  "تسع عشرة",
];

const TENS = ["", "عشرة", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"];

// المئة ومضاعفاتها. وفي الإضافة قبل اسم تبقى «مائة» و«مائتا» فقط هي المتغيرة.
const HUNDREDS = [
  "",
  "مائة",
  "مائتان",
  "ثلاثمائة",
  "أربعمائة",
  "خمسمائة",
  "ستمائة",
  "سبعمائة",
  "ثمانمائة",
  "تسعمائة",
];

const SCALES = [
  null,
  { one: "ألف", two: "ألفان", twoJoin: "ألفا", few: "آلاف", many: "ألفًا" },
  { one: "مليون", two: "مليونان", twoJoin: "مليونا", few: "ملايين", many: "مليونًا" },
  { one: "مليار", two: "ملياران", twoJoin: "مليارا", few: "مليارات", many: "مليارًا" },
];

// واو العطف تُلصق بالكلمة التي بعدها بلا مسافة، كما تكتبها البنوك.
const join = (parts) => parts.filter(Boolean).join(" و");

// مئة/مئة: بعض الجهات تكتب «مائة» وأخرى «مئة»، والاختيار للمستخدم.
// كتابة «مئة» لا تُبنى بالجمع: خمس+مئة = خمسمئة بلا تاء، ولها صيغها المحفوظة.
const HUNDREDS_MIA = [
  "",
  "مئة",
  "مئتان",
  "ثلاثمئة",
  "أربعمئة",
  "خمسمئة",
  "ستمئة",
  "سبعمئة",
  "ثمانمئة",
  "تسعمئة",
];

const hundredsWord = (index, mia) => (mia ? HUNDREDS[index] : HUNDREDS_MIA[index]);

const hundredsJoin = (index, mia) => {
  // الصيغة المجرورة تتبع الاختيار نفسه: مائتا جنيه أو مئتا جنيه.
  if (index === 2) return mia ? "مائتا" : "مئتا";
  return hundredsWord(index, mia);
};

// مجموعة من ثلاث خانات (1-999) بكلماتها، مع ضبط حالتها إن جاء بعدها اسم.
const groupWords = (value, { feminine = false, joinState = false, mia = true } = {}) => {
  const parts = [];
  const hundreds = Math.floor(value / 100);
  const rest = value % 100;

  if (hundreds) {
    // «مائتا» بالإضافة لا تكون إلا حين تنتهي المجموعة عند المئة نفسها.
    const bare = rest === 0;
    parts.push(joinState && bare ? hundredsJoin(hundreds, mia) : hundredsWord(hundreds, mia));
  }

  if (rest >= 11 && rest <= 19) {
    parts.push(feminine ? TEENS_FEM[rest - 10] : TEENS[rest - 10]);
  } else if (rest >= 1 && rest <= 9) {
    parts.push(feminine ? ONES_FEM[rest] : ONES[rest]);
  } else if (rest >= 10) {
    const tens = Math.floor(rest / 10);
    const ones = rest % 10;
    if (ones) {
      const oneWord = feminine ? ONES_FEM[ones] : ONES[ones];
      parts.push(`${oneWord} و${TENS[tens]}`);
    } else {
      parts.push(TENS[tens]);
    }
  }

  return join(parts);
};

// الرقم كاملًا بكلمات عربية. feminine تعني أن الاسم المعدود في آخر الرقم مؤنث.
export const numberToWords = (value, { feminine = false, mia = true, joinState = false } = {}) => {
  const n = Math.floor(Math.abs(Number(value) || 0));
  if (n === 0) return "صفر";

  const groups = [];
  let rest = n;
  for (let scale = 0; rest > 0 && scale <= 3; scale += 1) {
    groups.push({ value: rest % 1000, scale });
    rest = Math.floor(rest / 1000);
  }
  if (rest > 0) return ""; // أكبر من المليارات: خارج نطاق الأداة

  const lastIndex = groups.findIndex((group) => group.value > 0);
  const parts = [];
  for (let i = groups.length - 1; i >= 0; i -= 1) {
    const { value: groupValue, scale } = groups[i];
    if (!groupValue) continue;

    if (scale === 0) {
      // المجموعة الأخيرة تلحقها العملة، فتُضاف بحالة الإضافة: مائتا جنيه لا مائتان.
      parts.push(groupWords(groupValue, { feminine, joinState, mia }));
      continue;
    }

    const scaleWords = SCALES[scale];
    const isLast = i === lastIndex;

    if (groupValue === 1) {
      parts.push(scaleWords.one);
    } else if (groupValue === 2) {
      // ألفان في الوقف، وألفا حين يتبعها الاسم المعدود.
      // المثنى يبقى مرفوعًا إن جاءت بعده مجموعة أخرى، وينصب بالإضافة إن لحقه الاسم.
      parts.push(isLast && joinState ? scaleWords.twoJoin : scaleWords.two);
    } else if (groupValue <= 10) {
      parts.push(`${groupWords(groupValue, { mia })} ${scaleWords.few}`);
    } else if (groupValue <= 99) {
      parts.push(`${groupWords(groupValue, { mia })} ${scaleWords.many}`);
    } else {
      parts.push(`${groupWords(groupValue, { joinState: true, mia })} ${scaleWords.one}`);
    }
  }

  return join(parts);
};

// صيغ العملة: مفرد ومثنى وجمع وتمييز منصوب، وجنس الاسم لأن الأعداد تخالفه.
export const CURRENCIES = {
  none: { code: "none", label: { ar: "بدون عملة", en: "No currency" } },
  egp: {
    code: "egp",
    label: { ar: "جنيه مصري", en: "Egyptian pound" },
    unit: { one: "جنيه", two: "جنيهان", few: "جنيهات", many: "جنيهًا", feminine: false },
    sub: { one: "قرش", two: "قرشان", few: "قروش", many: "قرشًا", feminine: false, label: { ar: "قرش", en: "piastre" } },
  },
  sar: {
    code: "sar",
    label: { ar: "ريال سعودي", en: "Saudi riyal" },
    unit: { one: "ريال", two: "ريالان", few: "ريالات", many: "ريالًا", feminine: false },
    sub: { one: "هللة", two: "هللتان", few: "هللات", many: "هللة", feminine: true, label: { ar: "هللة", en: "halala" } },
  },
  aed: {
    code: "aed",
    label: { ar: "درهم إماراتي", en: "UAE dirham" },
    unit: { one: "درهم", two: "درهمان", few: "دراهم", many: "درهمًا", feminine: false },
    sub: { one: "فلس", two: "فلسان", few: "فلوس", many: "فلسًا", feminine: false, label: { ar: "فلس", en: "fils" } },
  },
  kwd: {
    code: "kwd",
    label: { ar: "دينار كويتي", en: "Kuwaiti dinar" },
    unit: { one: "دينار", two: "ديناران", few: "دنانير", many: "دينارًا", feminine: false },
    sub: { one: "فلس", two: "فلسان", few: "فلوس", many: "فلسًا", feminine: false, label: { ar: "فلس", en: "fils" } },
  },
};

// صيغة الاسم المعدود بحسب آخر عدد قبله: مفرد بعد المئة والألف، ومثنى للاثنين،
// وجمع للمعدود بـ3-10، وتمييز منصوب لـ11-99.
const countedForm = (count, forms) => {
  const mod = count % 100;
  if (count === 1) return { word: forms.one, withOne: true };
  if (count === 2) return { word: forms.two, withOne: false, alone: true };
  if (mod >= 3 && mod <= 10) return { word: forms.few, withOne: false };
  if (mod >= 11 && mod <= 99) return { word: forms.many, withOne: false };
  return { word: forms.one, withOne: false };
};

// المبلغ كاملًا: الصحيح ثم الكسر، مع صيغة الشيك إن طُلبت.
export const amountToWords = (
  amount,
  { currency = "egp", mia = true, cheque = false, lang = "ar" } = {}
) => {
  const raw = String(amount ?? "").trim();
  if (!raw || !/^\d+(\.\d{0,3})?$/.test(raw)) return { error: "invalid" };

  const [wholeText, fracTextRaw = ""] = raw.split(".");
  const whole = Number(wholeText);
  if (!Number.isFinite(whole) || whole > 999999999999) return { error: "range" };

  const fracDigits = (fracTextRaw + "00").slice(0, 2);
  const frac = Number(fracDigits);

  const currencyDef = CURRENCIES[currency] || CURRENCIES.none;
  const isNone = currencyDef.code === "none";

  const parts = [];

  if (!isNone) {
    if (whole > 0 || frac === 0) {
      const wholeWords = numberToWords(whole, { feminine: currencyDef.unit.feminine, mia, joinState: true });
      const form = countedForm(whole, currencyDef.unit);
      if (form.withOne) {
        parts.push(
          `${form.word} ${currencyDef.unit.feminine ? "واحدة" : "واحد"}`
        );
      } else if (form.alone) {
        parts.push(form.word);
      } else if (whole === 0) {
        parts.push(`${wholeWords} ${form.word}`);
      } else {
        parts.push(`${wholeWords} ${form.word}`);
      }
    }

    if (frac > 0) {
      const fracWords = numberToWords(frac, { feminine: currencyDef.sub.feminine, mia, joinState: true });
      const form = countedForm(frac, currencyDef.sub);
      if (form.withOne) {
        parts.push(`${form.word} ${currencyDef.sub.feminine ? "واحدة" : "واحد"}`);
      } else if (form.alone) {
        parts.push(form.word);
      } else {
        parts.push(`${fracWords} ${form.word}`);
      }
    }
  } else {
    const wholeWords = numberToWords(whole, { mia });
    parts.push(wholeWords);
    if (frac > 0) {
      const fracWords = numberToWords(frac, { mia });
      parts.push(`${fracWords} من مئة`);
    }
  }

  const body = join(parts);
  const text = cheque ? `فقط ${body} لا غير` : body;
  return { text, body, whole, frac, currency: currencyDef.code };
};
