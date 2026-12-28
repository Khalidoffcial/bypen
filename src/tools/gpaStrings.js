// نصوص حاسبة المعدل التراكمي. مفصولة عن نصوص الموقع العامة، على عادة بقية الأدوات.
const GPA = {
  ar: {
    title: "حاسبة المعدل التراكمي",
    sub: "احسب معدلك التراكمي أو الفصلي من 4 أو من 5 أو من 100، بالساعات المعتمدة، واعرف ما يعادله في المقاييس الأخرى. الحساب في متصفحك.",
    eyebrow: "أداة مجانية",

    scaleLabel: "مقياس المعدل",
    scale4: "من 4",
    scale5: "من 5",
    scale100: "من 100",

    coursesTitle: "المواد",
    nameLabel: "اسم المادة (اختياري)",
    gradeLabel: "التقدير",
    creditsLabel: "الساعات",
    namePlaceholder: "مثال: تفاضل وتكامل",
    remove: "احذف",
    addCourse: "أضف مادة",
    clearAll: "امسح الكل",

    resultTitle: "المعدل",
    creditsTotal: "مجموع الساعات",
    coursesCount: "عدد المواد",
    equivalent: "ما يعادله تقريبًا",
    approximate: "التحويل بين المقاييس تقريبي، وكل جامعة تحتسبه بطريقتها.",

    empty: "أضف مادة وتقديرها وساعاتها ليظهر المعدل.",
    needCredits: "أدخل الساعات المعتمدة لمادة واحدة على الأقل.",

    howTitle: "كيف يُحسب المعدل",
    howBody: [
      "المعدل المرجّح بالساعات: كل مادة تُضرب في ساعاتها، ثم يُقسم المجموع على مجموع الساعات. مادة من ثلاث ساعات تُؤثر ثلاثة أضعاف مادة من ساعة واحدة، ولهذا لا يصح جمع التقديرات وقسمتها على عدد المواد.",
      "في المقياس من 100 تُدخل الدرجة كما هي (مثل 87)، وفي المقياس من 4 أو من 5 تختار التقدير بالحرف. التحويل بين المقاييس تقريبي لأن الجامعات تختلف في جدول التقديرات: بعضها يعطي A+ أربع نقاط كاملة وبعضها 4.3، وبعضها يحسب 90% مقابل 3.7 لا 4.0.",
    ],
    faqTitle: "أسئلة متكررة",
    faq: [
      {
        q: "كيف أحسب المعدل التراكمي من 100؟",
        a: "اختر مقياس «من 100»، ثم أدخل لكل مادة درجتها من 100 وساعاتها المعتمدة. النتيجة هي المتوسط المرجّح بالساعات، وهو نفسه المعدل التراكمي في معظم الجامعات المصرية والعربية.",
      },
      {
        q: "ما الفرق بين المعدل الفصلي والتراكمي؟",
        a: "الفصلي يجمع مواد فصل واحد، والتراكمي يجمع كل الفصول. هذه الحاسبة تحسب ما تدخله: أدخل مواد فصل واحد لتحصل على الفصلي، أو كل المواد لتحصل على التراكمي.",
      },
      {
        q: "كيف أحوّل معدلي من 4 إلى 100 أو العكس؟",
        a: "بعد ظهور النتيجة يظهر ما يعادلها في المقياسين الآخرين. التحويل تقريبي لأن كل جامعة لها جدول تقديرات مختلف، فاعتبره للاسترشاد لا للقبول الرسمي.",
      },
      {
        q: "هل تُحفظ موادي أو تُرسل إلى أحد؟",
        a: "لا. كل الحساب في متصفحك، والمواد تُحفظ على جهازك وحده لتعود فتجربها بسهولة، ويمكنك مسحها بمسح بيانات المتصفح.",
      },
    ],
    privacy: "موادك ودرجاتك تبقى على جهازك: لا تُرسل إلى خادم، ولا تحتاج حسابًا.",
    relatedTitle: "أدوات أخرى",
  },

  en: {
    title: "GPA calculator",
    sub: "Work out your GPA or term average on a 4, 5 or 100 scale with credit hours, and see the rough equivalent on the other scales. Everything runs in your browser.",
    eyebrow: "Free tool",

    scaleLabel: "Scale",
    scale4: "Out of 4",
    scale5: "Out of 5",
    scale100: "Out of 100",

    coursesTitle: "Courses",
    nameLabel: "Course name (optional)",
    gradeLabel: "Grade",
    creditsLabel: "Credits",
    namePlaceholder: "e.g. Calculus",
    remove: "Remove",
    addCourse: "Add course",
    clearAll: "Clear all",

    resultTitle: "GPA",
    creditsTotal: "Total credits",
    coursesCount: "Courses",
    equivalent: "Rough equivalent",
    approximate: "Conversion between scales is approximate; every university uses its own grade table.",

    empty: "Add a course with its grade and credits to see the GPA.",
    needCredits: "Enter credit hours for at least one course.",

    howTitle: "How the GPA is worked out",
    howBody: [
      "It is a credit-weighted average: each course's points are multiplied by its credit hours, and the total is divided by the total credits. A three-credit course counts three times as much as a one-credit course, which is why you cannot simply average the grades.",
      "On the 100 scale you enter the mark as it is (say 87); on the 4 or 5 scale you pick the letter grade. Conversion between scales is approximate because universities differ: some give A+ a full 4.0 and some 4.3, and some map 90% to 3.7 rather than 4.0.",
    ],
    faqTitle: "Common questions",
    faq: [
      {
        q: "How do I calculate a GPA out of 100?",
        a: "Pick the out-of-100 scale, then enter each course's mark and credit hours. The result is the credit-weighted average, which is how most Arab universities compute the cumulative average.",
      },
      {
        q: "Term GPA or cumulative GPA?",
        a: "The term GPA covers one semester; the cumulative covers every semester. This calculator adds whatever you enter: one term's courses for the term GPA, or all of them for the cumulative.",
      },
      {
        q: "How do I convert a 4.0 GPA to a percentage?",
        a: "Once a result appears, its rough equivalent on the other scales is shown under it. Treat it as guidance, not an official conversion.",
      },
      {
        q: "Is my data stored anywhere?",
        a: "No. The calculation runs in the page, and your courses are kept in your browser only.",
      },
    ],
    privacy: "Your courses and marks stay on your device: nothing is sent to a server and no account is needed.",
    relatedTitle: "Other tools",
  },
};

export default GPA;

// جدول النقاط في المقياس من 4، كما تستخدمه معظم الجامعات التي تعمل بنظام الساعات.
export const POINTS_4 = [
  ["A+", 4.0],
  ["A", 4.0],
  ["A-", 3.7],
  ["B+", 3.3],
  ["B", 3.0],
  ["B-", 2.7],
  ["C+", 2.3],
  ["C", 2.0],
  ["C-", 1.7],
  ["D+", 1.3],
  ["D", 1.0],
  ["F", 0],
];

// جدول النقاط في المقياس من 5، الشائع في جامعات السعودية والخليج.
export const POINTS_5 = [
  ["A+", 5.0],
  ["A", 4.75],
  ["B+", 4.5],
  ["B", 4.0],
  ["C+", 3.5],
  ["C", 3.0],
  ["D+", 2.5],
  ["D", 2.0],
  ["F", 1.0],
];

export const pointsFor = (scale, grade) => {
  const table = scale === "5" ? POINTS_5 : POINTS_4;
  const row = table.find(([letter]) => letter === grade);
  return row ? row[1] : null;
};
