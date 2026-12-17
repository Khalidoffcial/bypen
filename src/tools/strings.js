// نصوص أدوات السيرة والمحفظة. مفصولة عن strings.js العام عن قصد: هذه الصفحات
// تُحرَّر وحدها، فلا تتشابك مع نصوص الدورات والمتجر عند التعديل.
const STRINGS = {
  cvTitle: { ar: "منشئ السيرة الذاتية", en: "CV builder" },
  cvSub: {
    ar: "املأ البيانات وترى السيرة أمامك تكتمل سطرًا بسطر، ثم نزّلها PDF أو أرسل رابطًا لمكان العمل. مجانًا وبلا تسجيل، ولا يُحفظ شيء إلا إذا أنشأت رابطًا.",
    en: "Fill in the fields and watch the CV build itself line by line, then download a PDF or send a link to the employer. Free, no sign-up, and nothing is stored unless you create a link.",
  },
  cvEyebrow: { ar: "أداة مجانية", en: "Free tool" },
  portfolioTitle: { ar: "منشئ المحفظة الشخصية", en: "Portfolio builder" },
  portfolioSub: {
    ar: "اجمع مشاريعك في صفحة واحدة بصورة وعنوان ورابط لكل مشروع، واحصل على رابط ترسله بدل ملف PDF لا يفتحه أحد.",
    en: "Put your projects on one page with a photo, a title and a link for each, and get a link you can send instead of a PDF nobody opens.",
  },

  form: { ar: "البيانات", en: "Details" },
  preview: { ar: "المعاينة", en: "Preview" },
  cvPreviewTab: { ar: "السيرة", en: "CV" },

  sectionBasics: { ar: "الأساسيات", en: "Basics" },
  sectionSummary: { ar: "نبذة", en: "Summary" },
  sectionExperience: { ar: "الخبرة", en: "Experience" },
  sectionEducation: { ar: "التعليم", en: "Education" },
  sectionSkills: { ar: "المهارات", en: "Skills" },
  sectionLanguages: { ar: "اللغات", en: "Languages" },
  sectionLook: { ar: "الشكل", en: "Look" },

  name: { ar: "الاسم", en: "Name" },
  jobTitle: { ar: "المسمى الوظيفي", en: "Job title" },
  phone: { ar: "الهاتف", en: "Phone" },
  email: { ar: "البريد", en: "Email" },
  city: { ar: "المدينة", en: "City" },
  link: { ar: "رابط (لينكدإن أو موقع)", en: "Link (LinkedIn or site)" },
  summary: { ar: "نبذة قصيرة", en: "Short summary" },
  role: { ar: "المسمى", en: "Role" },
  org: { ar: "جهة العمل", en: "Company" },
  from: { ar: "من", en: "From" },
  to: { ar: "إلى", en: "To" },
  bullets: { ar: "ما فعلته، سطر لكل نقطة", en: "What you did, one line each" },
  degree: { ar: "الشهادة", en: "Degree" },
  school: { ar: "الجهة", en: "School" },
  note: { ar: "تفصيل قصير", en: "Short note" },
  skillsHint: {
    ar: "افصل بين المهارات بفاصلة، أو سطر لكل مهارة",
    en: "Separate skills with a comma, or one per line",
  },
  languageName: { ar: "اللغة", en: "Language" },
  languageLevel: { ar: "المستوى", en: "Level" },
  accent: { ar: "لون التمييز", en: "Accent colour" },
  layout: { ar: "التخطيط", en: "Layout" },
  layoutClassic: { ar: "كلاسيكي", en: "Classic" },
  layoutSidebar: { ar: "بعمود جانبي", en: "Sidebar" },
  layoutCompact: { ar: "مختصر", en: "Compact" },
  photo: { ar: "الصورة", en: "Photo" },
  uploadPhoto: { ar: "اختر صورة", en: "Choose a photo" },
  removePhoto: { ar: "احذف الصورة", en: "Remove photo" },
  add: { ar: "أضف", en: "Add" },
  remove: { ar: "احذف", en: "Remove" },
  project: { ar: "مشروع", en: "Project" },
  projectTitle: { ar: "اسم المشروع", en: "Project name" },
  projectDesc: { ar: "وصف قصير", en: "Short description" },
  projectLink: { ar: "الرابط", en: "Link" },
  projectImage: { ar: "صورة المشروع", en: "Project image" },
  headline: { ar: "العنوان تحت اسمك", en: "Headline" },
  bio: { ar: "نبذة عنك", en: "About you" },
  contactLinks: { ar: "روابط التواصل", en: "Contact links" },
  label: { ar: "الاسم الظاهر", en: "Label" },
  url: { ar: "الرابط", en: "URL" },

  downloadPdf: { ar: "تنزيل PDF", en: "Download PDF" },
  downloadPdfHint: {
    ar: "يفتح نافذة الطباعة: اختر «حفظ كملف PDF». النص يخرج عربيًا موصول الحروف.",
    en: "This opens the print dialog: choose “Save as PDF”. Arabic comes out with its letters joined.",
  },
  getLink: { ar: "أنشئ رابطًا", en: "Create a link" },
  creating: { ar: "جارٍ إنشاء الرابط…", en: "Creating the link…" },
  linkReady: { ar: "الرابط جاهز", en: "Your link is ready" },
  copy: { ar: "انسخ", en: "Copy" },
  copied: { ar: "نُسخ", en: "Copied" },
  openPage: { ar: "افتح الصفحة", en: "Open the page" },
  deleteLink: { ar: "احذف الرابط", en: "Delete the link" },
  deleteConfirm: {
    ar: "سيُحذف الرابط وصورُه نهائيًا ولا يعمل بعدها. أتؤكد؟",
    en: "The link and its images are deleted for good and stop working. Are you sure?",
  },
  deleted: { ar: "حُذف الرابط.", en: "The link was deleted." },
  linkNote: {
    ar: "الرابط غير مُدرج في أي مكان، ولا يظهر في محركات البحث، ولا يعمل إلا لمن يملكه. يبقى ١٨٠ يومًا ثم يُحذف تلقائيًا.",
    en: "The link is not listed anywhere, it is kept out of search engines, and it only works for whoever holds it. It stays for 180 days, then it is deleted.",
  },
  deleteKeyNote: {
    ar: "احتفظ بمفتاح الحذف في هذا المتصفح: هو وحده الذي يحذف الرابط من أي جهاز آخر.",
    en: "The delete key is kept in this browser: it is the only thing that can delete the link from another device.",
  },
  yourLinks: { ar: "روابطك", en: "Your links" },
  storageOff: {
    ar: "إنشاء الروابط غير متاح الآن. يمكنك تنزيل السيرة PDF وطباعتها، وهذا يعمل كاملًا.",
    en: "Creating links is unavailable right now. You can still download the CV as a PDF and print it, and that works fully.",
  },
  storageError: { ar: "تعذّر إنشاء الرابط. أعد المحاولة.", en: "The link could not be created. Try again." },
  emptyPreview: {
    ar: "اكتب اسمك أولًا، وسترى السيرة تتكوّن هنا.",
    en: "Start with your name and the CV will take shape here.",
  },
  notFound: { ar: "هذا الرابط غير موجود أو انتهت مدته.", en: "This link does not exist or has expired." },
  expired: { ar: "انتهت مدة هذا الرابط.", en: "This link has expired." },
  backToTool: { ar: "أنشئ سيرتك", en: "Build your CV" },
  backToPortfolio: { ar: "أنشئ محفظتك", en: "Build your portfolio" },
  builtWith: { ar: "أُنشئت بـ ByPen", en: "Made with ByPen" },
  photoNote: {
    ar: "الصورة تبقى في متصفحك حتى تنشئ الرابط. اضغط صورة تختارها من جهازك، وتُصغَّر قبل الرفع.",
    en: "The photo stays in your browser until you create the link. Pick one from your device; it is resized before upload.",
  },
  projectsEmpty: {
    ar: "أضف مشروعًا واحدًا على الأقل ليظهر في الصفحة.",
    en: "Add at least one project for it to show on the page.",
  },
  savingLocal: { ar: "يُحفظ تلقائيًا في هذا المتصفح", en: "Saved automatically in this browser" },
  clearDraft: { ar: "امسح المسودة", en: "Clear the draft" },
  loadingPage: { ar: "جارٍ فتح الصفحة…", en: "Opening the page…" },
  maxImages: { ar: "أقصى عدد للصور", en: "Maximum images" },
  fileTooBig: { ar: "الصورة كبيرة. جرّب صورة أصغر.", en: "That image is too large. Try a smaller one." },
  badFile: { ar: "هذا الملف ليس صورة يمكن للمتصفح قراءتها.", en: "That file is not an image the browser can read." },
  printTip: {
    ar: "في نافذة الطباعة: الوجهة «حفظ كملف PDF»، والهوامش «افتراضي»، وموسّع الخلفيات مفعّل.",
    en: "In the print dialog: destination “Save as PDF”, margins “Default”, background graphics on.",
  },
  present: { ar: "حتى الآن", en: "Present" },
  works: { ar: "أعمال مختارة", en: "Selected work" },
  contact: { ar: "تواصل", en: "Contact" },
  noLinkYet: { ar: "لا روابط بعد.", en: "No links yet." },
  previewScaleNote: {
    ar: "المعاينة بمقاس A4؛ ما تراه هو ما يُطبع.",
    en: "The preview is A4; what you see is what prints.",
  },
  needName: { ar: "اكتب الاسم أولًا.", en: "Add a name first." },
};

export const t = (lang, key) => {
  const entry = STRINGS[key];
  if (!entry) return key;
  return lang === "en" ? entry.en : entry.ar;
};

export default t;
