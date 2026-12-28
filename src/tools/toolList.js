// سجل واحد لكل أداة على الموقع: المسار والعنوان والوصف بلغتين.
// منه يُبنى مركز الأدوات /tools، ومنه تُبنى قائمة «أدوات أخرى» في كل صفحة أداة،
// فأي أداة جديدة تُضاف هنا تظهر في كل الصفحات ولا تبقى الصفحات أيتامًا.
// لا يستورد هذا الملف شيئًا، حتى يقرأه سكربت البناء (scripts/prerender.js) كما هو.
export const TOOL_LIST = [
  {
    path: "/tools/age",
    ar: { title: "حاسبة العمر", text: "العمر بالميلادي والهجري بالسنوات والأشهر والأيام، وتاريخ الميلاد الهجري." },
    en: { title: "Age calculator", text: "Your age in years, months and days in both calendars, plus your Hijri birth date." },
  },
  {
    path: "/tools/hijri",
    ar: { title: "التاريخ الهجري اليوم", text: "تاريخ اليوم بالتقويمين، وتحويل أي تاريخ بين الهجري والميلادي." },
    en: { title: "Hijri date today", text: "Today in both calendars, and a converter between the Hijri and Gregorian dates." },
  },
  {
    path: "/tools/gpa",
    ar: { title: "حاسبة المعدل التراكمي", text: "معدل تراكمي أو فصلي بالساعات المعتمدة، من 4 ومن 5 ومن 100." },
    en: { title: "GPA calculator", text: "Credit-weighted GPA or term average on the 4, 5 and 100 scales." },
  },
  {
    path: "/tools/tafqeet",
    ar: { title: "تفقيط الأرقام", text: "المبلغ بالأرقام إلى حروف عربية بصيغة الشيك، بأربع عملات وكسورها." },
    en: { title: "Arabic number to words", text: "An amount in digits to Arabic words in cheque phrasing, in four currencies." },
  },
  {
    path: "/tools/cv",
    ar: { title: "منشئ السيرة الذاتية", text: "سيرة تُملأ في الحقول وتُنزّل PDF أو تُشارك برابط." },
    en: { title: "CV builder", text: "Fill in the fields, then download a PDF or share a link." },
  },
  {
    path: "/tools/portfolio",
    ar: { title: "منشئ المحفظة الشخصية", text: "صفحة مشاريع برابط يُرسل بدل ملف." },
    en: { title: "Portfolio builder", text: "One page for your projects with a link you can send." },
  },
  {
    path: "/tools/playground",
    ar: { title: "مشغّل الكود", text: "HTML وCSS وJavaScript مع معاينة حيّة، والكود يُحفظ على جهازك." },
    en: { title: "Code playground", text: "HTML, CSS and JavaScript with a live preview, saved on your device." },
  },
  {
    path: "/cheatsheets",
    ar: { title: "الأوراق المرجعية", text: "كل مسار في صفحة واحدة قابلة للطباعة والتحميل PDF." },
    en: { title: "Cheat sheets", text: "Each track on one page, printable and downloadable as PDF." },
  },
  {
    path: "/explain",
    ar: { title: "اشرح لي هذا الكود", text: "الصق كودًا فتحصل على شرح بالعربية لما يفعله." },
    en: { title: "Explain this code", text: "Paste code and get an explanation of what it does." },
  },
  {
    path: "/search",
    ar: { title: "البحث في الموقع", text: "بحث واحد في الفصول والأوراق المرجعية والأدلة والدورات." },
    en: { title: "Site search", text: "One search across chapters, cheat sheets, guides and courses." },
  },
];

const pick = (tool, lang) => tool[lang] || tool.ar;

// قائمة الأدوات بلغة الصفحة، لمركز الأدوات.
export const toolListFor = (lang) =>
  TOOL_LIST.map((tool) => ({
    to: tool.path,
    title: pick(tool, lang).title,
    text: pick(tool, lang).text,
  }));

// كل الأدوات إلا الصفحة الحالية: قائمة «أدوات أخرى».
export const relatedFor = (current, lang) =>
  toolListFor(lang).filter((tool) => tool.to !== current);
