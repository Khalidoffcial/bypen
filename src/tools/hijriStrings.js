// نصوص محول التاريخ الهجري. مفصولة عن نصوص الموقع العامة، على عادة بقية الأدوات.
const HIJRI = {
  ar: {
    title: "التاريخ الهجري اليوم",
    sub: "تاريخ اليوم بالهجري والميلادي، ومحول يحوّل أي تاريخ من الهجري إلى الميلادي أو العكس بتقويم أم القرى نفسه المستخدم في مصر والسعودية.",
    eyebrow: "أداة مجانية",

    todayEyebrow: "تاريخ اليوم",
    todayHijri: "بالهجري",
    todayGregorian: "بالميلادي",

    tabToHijri: "من ميلادي إلى هجري",
    tabToGregorian: "من هجري إلى ميلادي",

    gregLabel: "التاريخ الميلادي",
    dayLabel: "اليوم",
    monthLabel: "الشهر",
    yearLabel: "السنة",

    resultHijri: "التاريخ الهجري",
    resultGregorian: "التاريخ الميلادي",
    weekday: "اليوم",

    emptyGreg: "اختر تاريخًا ليظهر مقابله الهجري.",
    emptyHijri: "اختر اليوم والشهر والسنة الهجرية ليظهر مقابلها الميلادي.",
    invalidGreg: "تاريخ غير صحيح. تأكد من اليوم والشهر والسنة.",
    invalidHijri: "هذا التاريخ غير موجود في التقويم الهجري. الشهر الهجري 29 أو 30 يومًا، فراجع اليوم.",
    hijriUnsupported: "متصفحك لا يوفّر بيانات التقويم الهجري. جرّب متصفحًا حديثًا لرؤية التحويل.",

    months: [
      "محرم",
      "صفر",
      "ربيع الأول",
      "ربيع الآخر",
      "جمادى الأولى",
      "جمادى الآخرة",
      "رجب",
      "شعبان",
      "رمضان",
      "شوال",
      "ذو القعدة",
      "ذو الحجة",
    ],

    howTitle: "كيف يعمل التحويل",
    howBody: [
      "التقويم الهجري هنا هو تقويم أم القرى، وهو التقويم المعتمد رسميًا في السعودية ويستخدمه كثير من التقويمات في مصر والخليج. بياناته مدمجة في متصفحك، فلا يحتاج التحويل إلى إنترنت بعد فتح الصفحة، ولا إلى جدول يدوي نحدّثه كل شهر.",
      "السنة الهجرية 354 أو 355 يومًا، والشهر الهجري 29 أو 30 يومًا، ولهذا لا يمكن تحويل التاريخ بضرب أو قسمة: الصفحة تبحث عن اليوم الميلادي الذي يطابق التاريخ الهجري يومًا بيوم. التاريخ الهجري الذي لا وجود له، مثل اليوم 30 في شهر من 29 يومًا، يظهر كخطأ بدل أن يتحول إلى تاريخ قريب.",
    ],
    faqTitle: "أسئلة متكررة",
    faq: [
      {
        q: "ما التاريخ الهجري اليوم؟",
        a: "تظهر أعلى الصفحة تاريخ اليوم بالهجري والميلادي مع اسم اليوم، ويُحدَّث كلما فتحت الصفحة، بلا حاجة إلى كتابة أي شيء.",
      },
      {
        q: "كيف أحوّل تاريخ ميلادي إلى هجري؟",
        a: "اختر التاريخ الميلادي في خانة «من ميلادي إلى هجري»، فيظهر مقابله الهجري باليوم والشهر والسنة واسم اليوم. وللعمر بالتقويمين استخدم حاسبة العمر.",
      },
      {
        q: "هل التاريخ الهجري في مصر والسعودية واحد؟",
        a: "غالبًا نعم في تقويم أم القرى، لكن رؤية الهلال قد تختلف بين الدول يومًا، فتعتمد دار الإفتاء المصرية أحيانًا تاريخًا يسبق السعودية أو يتأخر يومًا. هذه الصفحة تعرض تقويم أم القرى.",
      },
      {
        q: "لماذا يختلف التحويل يومًا عن بعض المواقع؟",
        a: "لأن بعض المواقع تحسب التقويم الهجري حسابًا رياضيًا تقريبيًا، وهذه الصفحة تقرأ تقويم أم القرى نفسه من بيانات المتصفح، وهو أدق في التواريخ الحديثة.",
      },
    ],
    relatedTitle: "أدوات أخرى",
    privacy: "كل الحساب يجري في متصفحك، ولا يُرسل أي تاريخ إلى خادم.",
  },

  en: {
    title: "Hijri date today",
    sub: "Today's date in the Hijri and Gregorian calendars, and a converter that turns any date from one calendar to the other using Umm al-Qura.",
    eyebrow: "Free tool",

    todayEyebrow: "Today",
    todayHijri: "Hijri",
    todayGregorian: "Gregorian",

    tabToHijri: "Gregorian to Hijri",
    tabToGregorian: "Hijri to Gregorian",

    gregLabel: "Gregorian date",
    dayLabel: "Day",
    monthLabel: "Month",
    yearLabel: "Year",

    resultHijri: "Hijri date",
    resultGregorian: "Gregorian date",
    weekday: "Weekday",

    emptyGreg: "Pick a date and its Hijri equivalent appears here.",
    emptyHijri: "Pick the Hijri day, month and year and the Gregorian date appears here.",
    invalidGreg: "That date is not valid. Check the day, month and year.",
    invalidHijri: "That date does not exist in the Hijri calendar. A Hijri month is 29 or 30 days.",
    hijriUnsupported: "Your browser does not provide Hijri calendar data. A current browser will show the conversion.",

    months: [
      "Muharram",
      "Safar",
      "Rabi al-Awwal",
      "Rabi al-Thani",
      "Jumada al-Ula",
      "Jumada al-Akhirah",
      "Rajab",
      "Shaban",
      "Ramadan",
      "Shawwal",
      "Dhu al-Qadah",
      "Dhu al-Hijjah",
    ],

    howTitle: "How the conversion works",
    howBody: [
      "The Hijri calendar here is Umm al-Qura, the official calendar of Saudi Arabia and the one most Arabic calendars follow. Its data is built into your browser, so the conversion needs no network once the page is open and no hand-maintained table.",
      "A Hijri year is 354 or 355 days and a Hijri month is 29 or 30 days, so a date cannot be converted by multiplication: the page searches for the Gregorian day that matches the Hijri date exactly. A Hijri date that does not exist, such as day 30 of a 29-day month, is reported as an error instead of being shifted to a nearby date.",
    ],
    faqTitle: "Common questions",
    faq: [
      {
        q: "What is today's Hijri date?",
        a: "The top of the page shows today in both calendars with the weekday, refreshed every time you open it.",
      },
      {
        q: "How do I convert my birth date to Hijri?",
        a: "Pick the Gregorian date under Gregorian to Hijri and the Hijri day, month, year and weekday appear at once.",
      },
      {
        q: "Is the Hijri date the same in Egypt and Saudi Arabia?",
        a: "Usually with Umm al-Qura, but moon sighting can differ by a day between countries. This page shows Umm al-Qura.",
      },
      {
        q: "Why does another site show a different day?",
        a: "Some sites use an arithmetic approximation. This page reads the Umm al-Qura calendar itself from your browser's data, which is exact for modern dates.",
      },
    ],
    relatedTitle: "Other tools",
    privacy: "All the work happens in your browser; no date is sent to a server.",
  },
};

export default HIJRI;
