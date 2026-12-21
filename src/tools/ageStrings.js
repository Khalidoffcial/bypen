// نصوص حاسبة العمر. مفصولة عن strings.js العام لأنها تُحرَّر وحدها، على نفس
// عادة tools/strings.js: أداة تُعدَّل بلا أن تمس نصوص الدورات والمتجر.
const AGE = {
  ar: {
    title: "حاسبة العمر",
    sub: "اعرف عمرك بالسنوات والأشهر والأيام، بالميلادي والهجري، وتاريخ ميلادك الهجري، وكم بقي لعيد ميلادك. الحساب كله يجري في متصفحك.",
    eyebrow: "أداة مجانية",
    tabAge: "عمري الآن",
    tabBetween: "بين تاريخين",
    tabTwo: "بين شخصين",

    birthLabel: "تاريخ الميلاد (ميلادي)",
    fromLabel: "من تاريخ",
    toLabel: "إلى تاريخ",
    toHint: "اتركه فارغًا ليُحسب إلى اليوم",
    personALabel: "تاريخ ميلاد الشخص الأول",
    personBLabel: "تاريخ ميلاد الشخص الثاني",

    empty: "اكتب تاريخ ميلادك، فتظهر نتيجتك هنا في الحال.",
    emptyBetween: "اختر التاريخين، فتظهر المدة بينهما هنا.",
    emptyTwo: "اختر تاريخَي الميلاد، فيظهر الفرق بينهما هنا.",
    futureError: "التاريخ لا يمكن أن يكون في المستقبل.",
    invalidError: "تاريخ غير صحيح. تأكد من اليوم والشهر والسنة.",
    swapped: "بدّلت التاريخين لأن الثاني كان قبل الأول.",

    resultTitle: "عمرك",
    hijriResult: "بالهجري",
    hijriBirth: "تاريخ ميلادك الهجري",
    nextBirthday: "عيد ميلادك القادم",
    todayBirthday: "اليوم عيد ميلادك!",
    inDays: (n) => (n === 1 ? "بعد يوم واحد" : n === 2 ? "بعد يومين" : `بعد ${n} يومًا`),
    totalDays: "مجموع الأيام",
    totalWeeks: "بالأسابيع",
    totalHours: "بالساعات",
    totalMinutes: "بالدقائق",
    durationTitle: "المدة بين التاريخين",
    gapTitle: "الفرق بين العمرين",
    olderLabel: "الأكبر",
    older: (who) => `${who} أكبر`,
    firstPerson: "الشخص الأول",
    secondPerson: "الشخص الثاني",
    sameAge: "العمران متساويان تمامًا.",
    unitDays: "يومًا",

    privacy:
      "تاريخ ميلادك لا يُرسل إلى أي خادم: الحساب يجري في متصفحك، ويُحفظ التاريخ على جهازك وحده حتى تجده عند عودتك.",
    hijriUnsupported:
      "متصفحك لا يوفّر بيانات التقويم الهجري، فيظهر العمر بالميلادي وحده. جرّب متصفحًا حديثًا لرؤية العمر بالهجري.",

    howTitle: "كيف تُحسب النتيجة",
    howBody: [
      "العمر هنا ليس طرحًا بسيطًا للسنتين: السنة تُحسب كاملة فقط بعد أن يمرّ يوم ميلادك، ثم تُحسب الأشهر الميلادية كما هي في التقويم (28 إلى 31 يومًا)، وما يتبقى يظهر بالأيام. لهذا يظهر لمن وُلد في 31 من الشهر نتيجة مختلفة عن الذي وُلد في 1 من الشهر نفسه، وهذا هو الصحيح.",
      "مجموع الأيام محسوب على التقويم الميلادي نفسه، فيدخل 29 فبراير في كل سنة كبيسة. أما العمر بالهجري فيُحسب بتقويم أم القرى الموجود داخل متصفحك، لا بتقدير: السنة الهجرية أقصر من الميلادية بنحو 11 يومًا، فلهذا يزيد العمر الهجري على الميلادي كلما تقدمت في العمر، ويبلغ الفرق سنة كاملة عند سن الثالثة والثلاثين تقريبًا.",
    ],
    faqTitle: "أسئلة متكررة",
    faq: [
      {
        q: "كيف أعرف عمري بالهجري؟",
        a: "اكتب تاريخ ميلادك الميلادي في الحاسبة، فيظهر عمرك بالهجري أسفل العمر الميلادي، مع تاريخ ميلادك بالتقويم الهجري نفسه. لا تحتاج إلى تحويل التاريخ يدويًا.",
      },
      {
        q: "لماذا عمري بالهجري أكبر من عمري بالميلادي؟",
        a: "السنة الهجرية 354 أو 355 يومًا، أي أقصر من السنة الميلادية بنحو 11 يومًا. تتراكم هذه الأيام، فيزيد العمر الهجري بنحو سنة كل 33 سنة ميلادية.",
      },
      {
        q: "هل تُحفظ بياناتي أو تُرسل إلى أحد؟",
        a: "لا. الحساب كله داخل صفحة المتصفح، ولا يُرسل تاريخ ميلادك إلى خادم. يُحفظ التاريخ في متصفحك وحده لتعود فتجده، ويمكنك مسحه بمسح بيانات المتصفح.",
      },
      {
        q: "هل تصلح الحاسبة لتاريخين في المستقبل؟",
        a: "نعم في وضع «بين تاريخين»: تختار تاريخين وتحصل على المدة بينهما بالأيام والأسابيع والأشهر، مثل مدة دراسة أو عقد أو حمل.",
      },
    ],
    relatedTitle: "أدوات أخرى",
  },

  en: {
    title: "Age calculator",
    sub: "Find your age in years, months and days in both the Gregorian and Hijri calendars, your Hijri birth date, and how long until your next birthday. Everything runs in your browser.",
    eyebrow: "Free tool",
    tabAge: "My age",
    tabBetween: "Between two dates",
    tabTwo: "Between two people",

    birthLabel: "Date of birth (Gregorian)",
    fromLabel: "From",
    toLabel: "To",
    toHint: "Leave empty to count up to today",
    personALabel: "First person's date of birth",
    personBLabel: "Second person's date of birth",

    empty: "Enter your date of birth and the result appears here at once.",
    emptyBetween: "Pick the two dates and the span appears here.",
    emptyTwo: "Pick both dates of birth and the gap appears here.",
    futureError: "The date cannot be in the future.",
    invalidError: "That date is not valid. Check the day, month and year.",
    swapped: "Swapped the dates because the second was earlier than the first.",

    resultTitle: "Your age",
    hijriResult: "In the Hijri calendar",
    hijriBirth: "Your Hijri birth date",
    nextBirthday: "Next birthday",
    todayBirthday: "Today is your birthday!",
    inDays: (n) => (n === 1 ? "in 1 day" : `in ${n} days`),
    totalDays: "Total days",
    totalWeeks: "In weeks",
    totalHours: "In hours",
    totalMinutes: "In minutes",
    durationTitle: "Span between the two dates",
    gapTitle: "Gap between the two ages",
    olderLabel: "Older",
    older: (who) => `${who} is older`,
    firstPerson: "First person",
    secondPerson: "Second person",
    sameAge: "Both are exactly the same age.",
    unitDays: "days",

    privacy:
      "Your date of birth is never sent to a server: the calculation runs in your browser, and the date is saved on your device only.",
    hijriUnsupported:
      "Your browser does not provide Hijri calendar data, so only the Gregorian age is shown. A current browser will show the Hijri age too.",

    howTitle: "How the result is worked out",
    howBody: [
      "This is not a plain subtraction of two years. A year counts only once your birthday has passed, months are counted as the calendar counts them (28 to 31 days), and the remainder shows as days. That is why someone born on the 31st gets a different result from someone born on the 1st of the same month, and it is the correct one.",
      "Total days follow the Gregorian calendar, so 29 February counts in every leap year. The Hijri age uses the Umm al-Qura calendar built into your browser rather than an estimate. A Hijri year is about 11 days shorter, which is why the Hijri age pulls ahead over a lifetime, by about a full year at age 33.",
    ],
    faqTitle: "Common questions",
    faq: [
      {
        q: "How do I find my age in the Hijri calendar?",
        a: "Enter your Gregorian date of birth; the Hijri age appears under the Gregorian one, with your Hijri birth date. No manual conversion needed.",
      },
      {
        q: "Why is my Hijri age higher than my Gregorian age?",
        a: "A Hijri year is 354 or 355 days, about 11 days shorter than a Gregorian year. The difference adds up to roughly one extra year every 33 Gregorian years.",
      },
      {
        q: "Is my data stored or sent anywhere?",
        a: "No. The calculation runs inside the page and your date of birth is never sent to a server. It is kept in your browser only.",
      },
      {
        q: "Can it measure two future dates?",
        a: "Yes, in the between-two-dates mode: pick any two dates to get the span in days, weeks and months.",
      },
    ],
    relatedTitle: "Other tools",
  },
};

export default AGE;

// صيغة العدد مع الاسم في العربية تختلف عن الإنجليزية: مفرد ومثنى وجمع.
export const unit = (n, forms) => {
  const v = Math.abs(n);
  if (v === 1) return forms.one;
  if (v === 2) return forms.two;
  if (v >= 3 && v <= 10) return forms.few;
  return forms.many;
};

const AR_UNITS = {
  y: { one: "سنة", two: "سنتان", few: "سنوات", many: "سنة" },
  m: { one: "شهر", two: "شهران", few: "أشهر", many: "شهرًا" },
  d: { one: "يوم", two: "يومان", few: "أيام", many: "يومًا" },
  w: { one: "أسبوع", two: "أسبوعان", few: "أسابيع", many: "أسبوعًا" },
};

// "25 سنة و3 أشهر و12 يومًا" — الأجزاء الصفرية لا تُذكر إلا إذا كان الكل صفرًا.
export const span = (parts, lang = "ar") => {
  const list = [
    ["y", parts.y],
    ["m", parts.m],
    ["d", parts.d],
  ].filter(([, value]) => value > 0);

  if (!list.length) return lang === "ar" ? "أقل من يوم" : "less than a day";

  if (lang !== "ar") {
    const names = { y: "year", m: "month", d: "day" };
    return list
      .map(([key, value]) => `${value} ${names[key]}${value === 1 ? "" : "s"}`)
      .join(", ");
  }

  return list
    .map(([key, value]) => `${value} ${unit(value, AR_UNITS[key])}`)
    .join(" و");
};

export const weeks = (totalDays, lang = "ar") => {
  const w = Math.floor(totalDays / 7);
  const rest = totalDays % 7;
  if (lang !== "ar") {
    return rest ? `${w} weeks and ${rest} days` : `${w} weeks`;
  }
  const left = `${w} ${unit(w, AR_UNITS.w)}`;
  return rest ? `${left} و${rest} ${unit(rest, AR_UNITS.d)}` : left;
};
