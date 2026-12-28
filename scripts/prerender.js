// يكتب لكل صفحة مهمة ملف HTML ثابتًا: عنوانها ووصفها وبياناتها المنظمة ونصها.
// بلا هذا، تصل كل الصفحات إلى محرك البحث بنفس الملف الفارغ، لأن الموقع React
// يعمل في المتصفح فقط. النص المكتوب هنا هو نفسه ما تعرضه الواجهة، ويزيله
// React بعد أول رسم (src/index.js)، فلا يوجد محتوى مزدوج للزائر.
const fs = require("fs");
const path = require("path");
const { loadModule } = require("./load-data");

const root = path.join(__dirname, "..");
const build = path.join(root, "build");
const BASE = "https://bypen.vercel.app";

if (!fs.existsSync(path.join(build, "index.html"))) {
  console.warn("prerender: build/index.html غير موجود، تخطّي الخطوة");
  process.exit(0);
}

const template = fs.readFileSync(path.join(build, "index.html"), "utf8");

const esc = (value) =>
  String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const label = (value, lang = "ar") => (value && (value[lang] || value.ar)) || "";

const blocksText = (blocks = []) =>
  blocks
    .filter((block) => block.kind === "p")
    .map((block) => block.text)
    .slice(0, 2)
    .join(" ");

const load = (relative, key) => {
  try {
    const module = loadModule(path.join(root, relative));
    return key ? module[key] : module;
  } catch (error) {
    console.warn(`prerender: skipped ${relative}: ${error.message}`);
    return null;
  }
};

const courses = load("src/compontants/courseData.js", "COURSES") || [];
const guides = load("src/compontants/guides.js", "GUIDES") || [];
// كل المسارات: كل ملف في src/learn ما عدا index.js، إن كان له فصول.
const fsLearn = fs.readdirSync(path.join(root, "src/learn"));
const tracks = fsLearn
  .filter((file) => file.endsWith(".js") && file !== "index.js")
  .map((file) => {
    try {
      const track = loadModule(path.join(root, "src/learn", file)).default;
      return track && Array.isArray(track.chapters) ? track : null;
    } catch (error) {
      console.warn(`prerender: track ${file} skipped: ${error.message}`);
      return null;
    }
  })
  .filter(Boolean);

const pages = [];

const add = (page) => pages.push(page);

add({
  path: "/",
  title: "ByPen | تعلّم البرمجة بالعربية خطوة بخطوة",
  description:
    "دورات قصيرة بالعربية في أساسيات البرمجة وHTML، مع أمثلة تعمل وتمارين وحلول، وصفحة تشرح لك أي كود تلصقه. مجانًا وبلا تسجيل.",
  h1: "تعلّم البرمجة من الصفر، بدروس قصيرة تعمل على هاتفك",
  intro:
    "دورات بالعربية في أساسيات البرمجة وHTML: كل درس يُقرأ في دقائق، بمثال يعمل وتمرين وحل. تقدّمك محفوظ في متصفحك بلا تسجيل.",
  links: [
    { href: "/courses/programming-basics-ar", text: "دورة أساسيات البرمجة" },
    { href: "/learn/html", text: "مسار HTML" },
    { href: "/guides", text: "أدلة عملية للمبتدئين" },
    { href: "/explain", text: "اشرح لي هذا الكود" },
  ],
  ld: [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "ByPen",
      url: `${BASE}/`,
      inLanguage: "ar",
    },
  ],
});

add({
  path: "/courses",
  title: "الدورات | ByPen",
  description:
    "دورات عربية قصيرة في أساسيات البرمجة واللغة الإنجليزية للمبتدئين: دروس متتابعة، أمثلة، وتمارين مع حلول.",
  h1: "دورات قصيرة",
  intro: "دروس متتابعة تُقرأ في دقائق، مع حفظ تقدمك في متصفحك بلا حساب.",
  links: courses.map((course) => ({
    href: `/courses/${course.id}`,
    text: label(course.title),
  })),
});

courses.forEach((course) => {
  add({
    path: `/courses/${course.id}`,
    title: `${label(course.title)} | ByPen`,
    description: label(course.summary),
    h1: label(course.title),
    intro: label(course.summary),
    links: course.lessons.map((lesson) => ({
      href: `/courses/${course.id}/${lesson.id}`,
      text: label(lesson.title),
    })),
    ld: [
      {
        "@context": "https://schema.org",
        "@type": "Course",
        name: label(course.title),
        description: label(course.summary),
        inLanguage: "ar",
        url: `${BASE}/courses/${course.id}`,
        isAccessibleForFree: true,
        provider: { "@type": "Organization", name: "ByPen", url: `${BASE}/` },
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "online" },
      },
    ],
  });
});

add({
  path: "/learn",
  title: "المسارات | ByPen",
  description: "مسارات تعلّم مرتبة بالعربية: فصول قصيرة، مثال يعمل في كل فصل، وتمرين بحل مخفي.",
  h1: "مسارات التعلّم",
  intro: "فصول قصيرة تبدأ من أول وسم وتنتهي بصفحة كاملة تعمل.",
  links: tracks.map((track) => ({ href: `/learn/${track.id}`, text: label(track.title) })),
});

tracks.forEach((track) => {
  add({
    path: `/learn/${track.id}`,
    title: `${label(track.title)} · مسارات التعلّم | ByPen`,
    description: label(track.summary),
    h1: label(track.title),
    intro: label(track.summary),
    links: track.chapters.map((chapter) => ({
      href: `/learn/${track.id}/${chapter.id}`,
      text: label(chapter.title),
    })),
    ld: [
      {
        "@context": "https://schema.org",
        "@type": "Course",
        name: label(track.title),
        description: label(track.summary),
        inLanguage: "ar",
        url: `${BASE}/learn/${track.id}`,
        isAccessibleForFree: true,
        provider: { "@type": "Organization", name: "ByPen", url: `${BASE}/` },
      },
    ],
  });

  track.chapters.forEach((chapter) => {
    add({
      path: `/learn/${track.id}/${chapter.id}`,
      title: `${label(chapter.title)} · ${label(track.title)} | ByPen`,
      description: blocksText(chapter.blocks).slice(0, 155) || label(chapter.title),
      h1: label(chapter.title),
      intro: blocksText(chapter.blocks).slice(0, 320),
      links: [
        { href: `/learn/${track.id}`, text: `كل فصول ${label(track.title)}` },
        { href: "/courses/programming-basics-ar", text: "دورة أساسيات البرمجة" },
      ],
      ld: [
        {
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: label(chapter.title),
          description: blocksText(chapter.blocks).slice(0, 200),
          inLanguage: "ar",
          learningResourceType: "lesson",
          educationalLevel: "beginner",
          isAccessibleForFree: true,
          url: `${BASE}/learn/${track.id}/${chapter.id}`,
        },
      ],
    });
  });

  add({
    path: `/learn/${track.id}/cheatsheet`,
    title: `ورقة ${label(track.title)} المرجعية | ByPen`,
    description: `كل أوامر ${label(track.title)} في صفحة واحدة، للمراجعة أو الطباعة أو التحميل كملف PDF.`,
    h1: `ورقة ${label(track.title)} المرجعية`,
    intro: "المسار كله في صفحة واحدة، للمراجعة أو الطباعة أو التحميل كملف PDF.",
    links: [{ href: `/learn/${track.id}`, text: `مسار ${label(track.title)}` }],
  });
});

add({
  path: "/cheatsheets",
  title: "الأوراق المرجعية | ByPen",
  description: "أوراق مرجعية عربية للأوامر التي تُنسى: تُقرأ في دقيقة، وتُطبع، وتُحمّل كملف PDF.",
  h1: "الأوراق المرجعية",
  intro: "الأوامر التي تحتاجها كثيرًا، في صفحة واحدة قابلة للطباعة.",
  links: [
    ...tracks.map((track) => ({
      href: `/learn/${track.id}/cheatsheet`,
      text: `ورقة ${label(track.title)}`,
    })),
    { href: "/learn", text: "كل المسارات" },
  ],
});

add({
  path: "/guides",
  title: "أدلة عملية للمبتدئين | ByPen",
  description:
    "أدلة مكتوبة بالعربية تجيب سؤالًا واحدًا في كل مرة: من أين تبدأ، وكيف تستمر، وكيف تفرّق بين الأساسيات.",
  h1: "أدلة عملية للمبتدئين",
  intro: "أدلة قصيرة تجيب سؤال البداية، وتربطك بالدورة التي تمشي معك خطوة بخطوة.",
  links: guides.map((guide) => ({ href: `/guides/${guide.slug}`, text: label(guide.title) })),
});

guides.forEach((guide) => {
  add({
    path: `/guides/${guide.slug}`,
    title: `${label(guide.title)} | ByPen`,
    description: label(guide.description),
    h1: label(guide.title),
    intro: label(guide.description),
    sections: guide.sections.map((section) => ({ h: section.h, p: (section.p || [])[0] || "" })),
    links: [
      { href: "/courses/programming-basics-ar", text: "دورة أساسيات البرمجة" },
      { href: "/guides", text: "كل الأدلة" },
    ],
    ld: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: label(guide.title),
        description: label(guide.description),
        inLanguage: "ar",
        mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE}/guides/${guide.slug}` },
        datePublished: guide.updated,
        dateModified: guide.updated,
        author: { "@type": "Organization", name: "ByPen", url: `${BASE}/` },
        publisher: { "@type": "Organization", name: "ByPen", url: `${BASE}/` },
      },
      ...(guide.faq && guide.faq.length
        ? [
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: guide.faq.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            },
          ]
        : []),
    ],
  });
});

add({
  path: "/explain",
  title: "اشرح لي هذا الكود | ByPen",
  description:
    "الصق أي كود من تمارينك، واحصل على شرح بالعربية لما يفعله. أداة مجانية لمن يعمل الكود عنده ولا يعرف لماذا.",
  h1: "اشرح لي هذا الكود",
  intro:
    "الصق أي كود من تمارينك، واحصل على شرح بالعربية لما يفعله. مفيد حين يعمل الكود ولا تعرف لماذا.",
  links: [
    { href: "/courses/programming-basics-ar", text: "دورة أساسيات البرمجة" },
    { href: "/guides/html-css-javascript", text: "الفرق بين HTML وCSS وJavaScript" },
  ],
});

["/articles", "/novels", "/posts"].forEach((section) => {
  add({
    path: section,
    title: "هذا القسم متوقف | ByPen",
    description:
      "سحبنا المقالات والروايات المولّدة آليًا من الموقع. ما تجده هنا الآن هو ما نكتبه بأنفسنا: دورات وأدلة وأدوات.",
    h1: "هذا القسم متوقف",
    intro:
      "سحبنا المقالات والروايات المولّدة آليًا من الموقع. ما تجده هنا الآن هو ما نكتبه بأنفسنا: دورات وأدلة وأدوات.",
    noindex: true,
    links: [
      { href: "/courses", text: "الدورات" },
      { href: "/learn", text: "مسارات التعلّم" },
      { href: "/guides", text: "الأدلة" },
    ],
  });
});

add({
  path: "/tools",
  title: "أدوات | ByPen",
  description:
    "أدوات تعمل في المتصفح: حاسبة عمر بالميلادي والهجري، ومحول التاريخ الهجري، وحاسبة معدل تراكمي، ومشغّل كود تكتب فيه HTML وCSS وJavaScript وترى النتيجة في الحال، وبحث شامل في الموقع، وأوراق مرجعية، وشرح لأي كود تلصقه.",
  h1: "أدوات",
  intro: "أدوات تعمل بلا حساب: حاسبة عمر بالميلادي والهجري، محول التاريخ الهجري، حاسبة معدل تراكمي، مشغّل كود، بحث شامل، أوراق مرجعية، وشرح لأي كود تلصقه.",
  links: [
    { href: "/tools/age", text: "حاسبة العمر" },
    { href: "/tools/hijri", text: "التاريخ الهجري اليوم" },
    { href: "/tools/gpa", text: "حاسبة المعدل التراكمي" },
    { href: "/tools/tafqeet", text: "تفقيط الأرقام" },
    { href: "/tools/playground", text: "مشغّل الكود" },
    { href: "/search", text: "البحث في الموقع" },
    { href: "/cheatsheets", text: "كل الأوراق المرجعية" },
    { href: "/explain", text: "اشرح لي هذا الكود" },
  ],
});

add({
  path: "/tools/playground",
  title: "مشغّل الكود | ByPen",
  description:
    "اكتب HTML وCSS وJavaScript وشاهد النتيجة في الحال داخل المتصفح، بلا تثبيت ولا حساب، والكود يبقى على جهازك.",
  h1: "مشغّل الكود",
  intro: "اكتب HTML وCSS وJavaScript وشاهد النتيجة في الحال، بلا تثبيت ولا حساب.",
  links: [
    { href: "/learn/html", text: "مسار HTML" },
    { href: "/learn/javascript", text: "مسار JavaScript" },
  ],
});

add({
  path: "/tools/tafqeet",
  title: "تفقيط الأرقام: تحويل الأرقام إلى كلمات عربية | ByPen",
  description:
    "حوّل أي مبلغ من الأرقام إلى الحروف كما يُكتب في الشيك: فقط ... لا غير، بالجنيه والريال والدرهم والدينار وكسورها. مجانًا وبلا تسجيل.",
  h1: "تفقيط الأرقام: من الأرقام إلى الحروف",
  intro:
    "اكتب المبلغ بالأرقام فيظهر بالحروف بصيغة الشيك، بعملتك وبكسرها. التحويل يجري في متصفحك، ويتبع قواعد النحو في المثنى والأعداد من 3 إلى 10 والتمييز المنصوب.",
  sections: [
    {
      h: "المثنى: ألفان أم ألفا",
      p: "2000 تُكتب «ألفان» وحدها، و«ألفا جنيه» حين يتبعها المعدود. وكذلك «مائتان» و«مائتا جنيه». الأداة تفصل بين الحالتين، وهو أشهر موضع تخطئ فيه الأدوات الأخرى.",
    },
    {
      h: "الأعداد من 3 إلى 10 تخالف المعدود",
      p: "«ثلاثة جنيهات» لأن الجنيه مذكر، و«ثلاث هللات» لأن الهللة مؤنثة. والأعداد من 11 إلى 99 تأخذ المعدود مفردًا منصوبًا: «أحد عشر جنيهًا»، «خمس وسبعون هللة».",
    },
    {
      h: "بعد المئة والألف يعود المعدود مفردًا",
      p: "«مائة جنيه»، «ألف دينار»، «مليون ريال»، والقاعدة تتبع آخر عدد في الجملة: «مائتان وخمسون جنيهًا».",
    },
    {
      h: "ما العملات المدعومة؟",
      p: "الجنيه المصري بالقرش، والريال السعودي بالهللة، والدرهم الإماراتي بالفلس، والدينار الكويتي بالفلس. لا نضيف عملة لم نتحقق من اسم كسرها وصيغتها الرسمية.",
    },
    {
      h: "هل النتيجة صالحة للشيك؟",
      p: "نعم بصيغة «فقط ... لا غير»، وهي الصيغة التي تكتبها البنوك. ومع ذلك يبقى الشيك مسؤولية كاتبه: راجع المبلغ مرة ثانية قبل التوقيع.",
    },
  ],
  links: [
    { href: "/tools", text: "كل الأدوات" },
    { href: "/tools/age", text: "حاسبة العمر بالميلادي والهجري" },
    { href: "/tools/hijri", text: "التاريخ الهجري اليوم" },
  ],
  ld: [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "تفقيط الأرقام",
      description:
        "تحويل المبالغ من الأرقام إلى كلمات عربية بصيغة الشيك، بالجنيه والريال والدرهم والدينار وكسورها.",
      inLanguage: "ar",
      url: `${BASE}/tools/tafqeet`,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: "EGP" },
      publisher: { "@type": "Organization", name: "ByPen", url: `${BASE}/` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "كيف أكتب مبلغ الشيك بالحروف؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "اكتب المبلغ بالأرقام، واختر العملة، فيظهر بصيغة: فقط ألفا جنيه وخمسون قرشًا لا غير.",
          },
        },
        {
          "@type": "Question",
          name: "لماذا تُكتب 2000 ألفا جنيه لا ألفان جنيه؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "لأن المثنى يُنصب بالإضافة: ألفان في الوقف، وألفا حين يتبعه المعدود، وكذلك مائتان تصير مائتا جنيه.",
          },
        },
      ],
    },
  ],
});

add({
  path: "/tools/gpa",
  title: "حاسبة المعدل التراكمي من 4 ومن 100 | ByPen",
  description:
    "احسب معدلك التراكمي أو الفصلي بالساعات المعتمدة: من 4 أو من 5 أو من 100، مع ما يعادله في المقاييس الأخرى. مجانًا وبلا تسجيل.",
  h1: "حاسبة المعدل التراكمي",
  intro:
    "أضف موادك وتقديراتها وساعاتها المعتمدة، فيظهر معدلك التراكمي أو الفصلي في الحال، مع ما يعادله تقريبًا في المقياسين الآخرين.",
  sections: [
    {
      h: "كيف يُحسب المعدل",
      p: "المعدل متوسط مرجّح بالساعات: كل مادة تُضرب نقاطها في ساعاتها، ويُقسم المجموع على مجموع الساعات. مادة من ثلاث ساعات تؤثر ثلاثة أضعاف مادة من ساعة، ولهذا لا يصح جمع التقديرات وقسمتها على عدد المواد.",
    },
    {
      h: "من 4 أو من 5 أو من 100",
      p: "اختر مقياس جامعتك: من 4 للحروف A وB وC، ومن 5 للجامعات التي تستخدم خمس نقاط، ومن 100 لإدخال الدرجة كما هي. التحويل بين المقاييس يظهر تحت النتيجة وهو تقريبي لأن جدول التقديرات يختلف من جامعة لأخرى.",
    },
    {
      h: "كيف أحسب المعدل التراكمي من 100؟",
      p: "اختر مقياس «من 100»، وأدخل لكل مادة درجتها من 100 وساعاتها المعتمدة. النتيجة هي المتوسط المرجّح بالساعات، وهو نفسه المعدل التراكمي في معظم الجامعات المصرية والعربية.",
    },
    {
      h: "ما الفرق بين المعدل الفصلي والتراكمي؟",
      p: "الفصلي يجمع مواد فصل واحد، والتراكمي يجمع كل الفصول. الحاسبة تحسب ما تدخله: مواد فصل واحد للفصلي، أو كل المواد للتراكمي.",
    },
  ],
  links: [
    { href: "/tools", text: "كل الأدوات" },
    { href: "/tools/age", text: "حاسبة العمر بالميلادي والهجري" },
    { href: "/courses", text: "الدورات" },
    { href: "/learn", text: "مسارات التعلّم" },
  ],
  ld: [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "حاسبة المعدل التراكمي",
      description:
        "حاسبة معدل تراكمي وفصلي بالساعات المعتمدة: من 4 ومن 5 ومن 100، مع التحويل التقريبي بين المقاييس.",
      inLanguage: "ar",
      url: `${BASE}/tools/gpa`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: "EGP" },
      publisher: { "@type": "Organization", name: "ByPen", url: `${BASE}/` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "كيف أحسب المعدل التراكمي من 100؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "اختر مقياس «من 100»، وأدخل لكل مادة درجتها من 100 وساعاتها المعتمدة. النتيجة هي المتوسط المرجّح بالساعات.",
          },
        },
        {
          "@type": "Question",
          name: "ما الفرق بين المعدل الفصلي والتراكمي؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "الفصلي يجمع مواد فصل واحد، والتراكمي يجمع كل الفصول. الحاسبة تحسب ما تدخله من مواد.",
          },
        },
        {
          "@type": "Question",
          name: "كيف أحوّل معدلي من 4 إلى 100 أو العكس؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "بعد ظهور النتيجة يظهر ما يعادلها في المقياسين الآخرين، وهو تحويل تقريبي لأن جدول التقديرات يختلف من جامعة لأخرى.",
          },
        },
      ],
    },
  ],
});

add({
  path: "/tools/hijri",
  title: "التاريخ الهجري اليوم ومحول التاريخ الهجري والميلادي | ByPen",
  description:
    "تاريخ اليوم بالهجري والميلادي مع اسم اليوم، ومحول يحوّل أي تاريخ من الهجري إلى الميلادي أو العكس بتقويم أم القرى. مجانًا وبلا تسجيل.",
  h1: "التاريخ الهجري اليوم",
  intro:
    "تفتح الصفحة فتجد تاريخ اليوم بالهجري والميلادي مع اسم اليوم، وتحتها محول يحوّل أي تاريخ بين التقويمين. كل الحساب في متصفحك.",
  sections: [
    {
      h: "من ميلادي إلى هجري",
      p: "اختر التاريخ الميلادي، فيظهر مقابله الهجري باليوم والشهر والسنة مع اسم اليوم، جاهزًا للنسخ في ورقة أو طلب أو عقد.",
    },
    {
      h: "من هجري إلى ميلادي",
      p: "اختر اليوم والشهر والسنة الهجرية، فيظهر التاريخ الميلادي المقابل. والتاريخ الهجري الذي لا وجود له، مثل اليوم 30 في شهر من 29 يومًا، يظهر كخطأ بدل أن يتحول إلى تاريخ قريب.",
    },
    {
      h: "أي تقويم هجري تستخدم الصفحة؟",
      p: "تقويم أم القرى، وهو التقويم الرسمي في السعودية والمستخدم في كثير من تقاويم مصر والخليج. بياناته مدمجة في المتصفح، فلا حاجة إلى إنترنت بعد فتح الصفحة ولا إلى جدول يدوي.",
    },
    {
      h: "هل التاريخ الهجري في مصر والسعودية واحد؟",
      p: "غالبًا نعم في تقويم أم القرى، لكن رؤية الهلال قد تختلف بين الدول يومًا، فتعتمد دار الإفتاء المصرية أحيانًا تاريخًا يسبق السعودية أو يتأخر يومًا.",
    },
  ],
  links: [
    { href: "/tools/age", text: "حاسبة العمر بالميلادي والهجري" },
    { href: "/tools", text: "كل الأدوات" },
    { href: "/learn", text: "مسارات التعلّم" },
  ],
  ld: [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "التاريخ الهجري اليوم",
      description:
        "تاريخ اليوم بالهجري والميلادي، ومحول تاريخ بين التقويم الهجري (أم القرى) والميلادي في الاتجاهين.",
      inLanguage: "ar",
      url: `${BASE}/tools/hijri`,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: "EGP" },
      publisher: { "@type": "Organization", name: "ByPen", url: `${BASE}/` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "كيف أحوّل تاريخ ميلادي إلى هجري؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "اختر التاريخ الميلادي في خانة «من ميلادي إلى هجري»، فيظهر مقابله الهجري باليوم والشهر والسنة واسم اليوم.",
          },
        },
        {
          "@type": "Question",
          name: "هل التاريخ الهجري في مصر والسعودية واحد؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "غالبًا نعم في تقويم أم القرى، لكن رؤية الهلال قد تختلف بين الدول يومًا، فتعتمد دار الإفتاء المصرية أحيانًا تاريخًا يسبق السعودية أو يتأخر يومًا.",
          },
        },
        {
          "@type": "Question",
          name: "لماذا يختلف التحويل يومًا عن بعض المواقع؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "لأن بعض المواقع تحسب التقويم الهجري حسابًا رياضيًا تقريبيًا، وهذه الصفحة تقرأ تقويم أم القرى نفسه من بيانات المتصفح.",
          },
        },
      ],
    },
  ],
});

add({
  path: "/tools/age",
  title: "حاسبة العمر بالميلادي والهجري | ByPen",
  description:
    "احسب عمرك بالسنوات والأشهر والأيام بالميلادي والهجري، واعرف تاريخ ميلادك الهجري وكم بقي لعيد ميلادك، والفرق بين تاريخين أو بين شخصين. مجانًا وبلا تسجيل.",
  h1: "حاسبة العمر",
  intro:
    "اكتب تاريخ ميلادك لتعرف عمرك بالميلادي والهجري، وكم يومًا عشت، وكم بقي لعيد ميلادك. الحساب كله في متصفحك، ولا يُرسل تاريخ ميلادك إلى خادم.",
  sections: [
    {
      h: "كيف تُحسب النتيجة",
      p: "السنة تُحسب كاملة بعد أن يمرّ يوم ميلادك، ثم تُحسب الأشهر الميلادية كما هي في التقويم، وما يتبقى يظهر بالأيام. لهذا تختلف نتيجة من وُلد في 31 من الشهر عن من وُلد في 1 من الشهر نفسه، وهذا هو الحساب الصحيح.",
    },
    {
      h: "لماذا يختلف العمر بالهجري",
      p: "السنة الهجرية 354 أو 355 يومًا، أي أقصر من الميلادية بنحو 11 يومًا، فيزيد العمر الهجري بنحو سنة كل 33 سنة ميلادية. الحساب يستخدم تقويم أم القرى المدمج في المتصفح، لا تقديرًا تقريبيًا.",
    },
    {
      h: "كيف أعرف عمري بالهجري؟",
      p: "اكتب تاريخ ميلادك الميلادي، فيظهر عمرك بالهجري أسفل العمر الميلادي مع تاريخ ميلادك الهجري نفسه، بلا تحويل يدوي.",
    },
    {
      h: "لماذا عمري بالهجري أكبر من عمري بالميلادي؟",
      p: "لأن السنة الهجرية أقصر بنحو 11 يومًا، وتتراكم هذه الأيام عبر السنين، فيزيد العمر الهجري بنحو سنة كل 33 سنة ميلادية.",
    },
    {
      h: "هل تُحفظ بياناتي أو تُرسل إلى أحد؟",
      p: "لا. الحساب كله داخل صفحة المتصفح، ولا يُرسل تاريخ ميلادك إلى خادم. يُحفظ التاريخ في متصفحك وحده لتجده عند عودتك، ويمكنك مسحه بمسح بيانات المتصفح.",
    },
  ],
  links: [
    { href: "/tools", text: "كل الأدوات" },
    { href: "/tools/playground", text: "مشغّل الكود" },
    { href: "/cheatsheets", text: "كل الأوراق المرجعية" },
    { href: "/courses/programming-basics-ar", text: "دورة أساسيات البرمجة" },
  ],
  ld: [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "حاسبة العمر",
      description:
        "حاسبة عمر بالميلادي والهجري: العمر بالسنوات والأشهر والأيام، وتاريخ الميلاد الهجري، والفرق بين تاريخين أو بين شخصين.",
      inLanguage: "ar",
      url: `${BASE}/tools/age`,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: "EGP" },
      publisher: { "@type": "Organization", name: "ByPen", url: `${BASE}/` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "كيف أعرف عمري بالهجري؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "اكتب تاريخ ميلادك الميلادي، فيظهر عمرك بالهجري أسفل العمر الميلادي مع تاريخ ميلادك الهجري نفسه، بلا تحويل يدوي.",
          },
        },
        {
          "@type": "Question",
          name: "لماذا عمري بالهجري أكبر من عمري بالميلادي؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "لأن السنة الهجرية أقصر بنحو 11 يومًا، وتتراكم هذه الأيام عبر السنين، فيزيد العمر الهجري بنحو سنة كل 33 سنة ميلادية.",
          },
        },
        {
          "@type": "Question",
          name: "هل تُحفظ بياناتي أو تُرسل إلى أحد؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "لا. الحساب كله داخل صفحة المتصفح، ولا يُرسل تاريخ ميلادك إلى خادم.",
          },
        },
      ],
    },
  ],
});

add({
  path: "/search",
  title: "البحث | ByPen",
  description: "بحث واحد في كل فصول المكتبة وأوراقها المرجعية وأدلتها ودوراتها.",
  h1: "البحث",
  intro: "ابحث في كل الفصول والأوراق المرجعية والأدلة والدورات من مكان واحد.",
  noindex: true,
  links: tracks.map((track) => ({ href: `/learn/${track.id}`, text: label(track.title) })),
});

add({
  path: "/services",
  title: "خدمات: صفحة ويب لمشروعك | ByPen",
  description:
    "صفحة واحدة واضحة تعمل على الهاتف، أو إصلاح صفحة لديك، أو مراجعة كودك الأول. السعر يُتفق عليه قبل البدء، والدفع بإنستاباي أو فودافون كاش.",
  h1: "خدمات: صفحة ويب لمشروعك",
  intro:
    "أبني صفحة واحدة واضحة تعمل على الهاتف، أو أصلح صفحة لديك، أو أراجع كودك الأول. السعر يُتفق عليه قبل البدء.",
  links: [{ href: "/guides", text: "أدلة للمبتدئين" }],
  ld: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "خدمات صفحات الويب",
      description: "بناء صفحة ويب واحدة، إصلاح صفحة قائمة، ومراجعة كود مبتدئ.",
      areaServed: "EG",
      provider: { "@type": "Organization", name: "ByPen", url: `${BASE}/` },
    },
  ],
});

const headFor = (page) => {
  const url = `${BASE}${page.path === "/" ? "/" : page.path}`;
  const ld = (page.ld || [])
    .map((item) => `    <script type="application/ld+json">${JSON.stringify(item).replace(/</g, "\\u003c")}</script>`)
    .join("\n");
  return [
    `    <title>${esc(page.title)}</title>`,
    `    <meta name="description" content="${esc(page.description)}" />`,
    `    <link rel="canonical" href="${esc(url)}" />`,
    `    <meta property="og:site_name" content="ByPen" />`,
    `    <meta property="og:title" content="${esc(page.title)}" />`,
    `    <meta property="og:description" content="${esc(page.description)}" />`,
    `    <meta property="og:url" content="${esc(url)}" />`,
    `    <meta property="og:image" content="${BASE}/og.jpg" />`,
    `    <meta property="og:image:width" content="1200" />`,
    `    <meta property="og:image:height" content="630" />`,
    `    <meta property="og:locale" content="ar_EG" />`,
    `    <meta property="og:type" content="website" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    page.noindex ? `    <meta name="robots" content="noindex,follow" />` : "",
    ld,
  ]
    .filter(Boolean)
    .join("\n");
};

const bodyFor = (page) => {
  const links = (page.links || [])
    .map((link) => `        <li><a href="${esc(link.href)}">${esc(link.text)}</a></li>`)
    .join("\n");
  const sections = (page.sections || [])
    .map(
      (section) =>
        `      <section>\n        <h2>${esc(section.h)}</h2>\n        ${section.p ? `<p>${esc(section.p)}</p>` : ""}\n      </section>`
    )
    .join("\n");
  return [
    '  <div id="prerender" dir="rtl" lang="ar">',
    `    <header>\n      <h1>${esc(page.h1)}</h1>\n      ${page.intro ? `<p>${esc(page.intro)}</p>` : ""}\n    </header>`,
    sections ? `    <div>\n${sections}\n    </div>` : "",
    links ? `    <nav>\n      <ul>\n${links}\n      </ul>\n    </nav>` : "",
    "  </div>",
  ]
    .filter(Boolean)
    .join("\n");
};

// بناء CRA يحذف تعليقات HTML، لذلك نستبدل الوسوم نفسها بدل الاعتماد على علامات.
const render = (page) => {
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/gi, "")
    .replace(/<meta name="description"[^>]*>/gi, "")
    .replace(/<meta property="og:[^>]*>/gi, "")
    .replace(/<meta name="twitter:[^>]*>/gi, "")
    .replace(/<link rel="canonical"[^>]*>/gi, "")
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, "");

  html = html.replace("</head>", `${headFor(page)}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root"></div>\n${bodyFor(page)}`);
  return html;
};

let written = 0;
pages.forEach((page) => {
  const html = render(page);
  if (page.path === "/") {
    fs.writeFileSync(path.join(build, "index.html"), html);
    written += 1;
    return;
  }
  const dir = path.join(build, page.path.replace(/^\//, ""));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  written += 1;
});

// ملف احتياطي لمسار Vercel: بعض الإعدادات تفضّل name.html على name/index.html
pages
  .filter((page) => page.path !== "/" && page.path.split("/").filter(Boolean).length === 1)
  .forEach((page) => {
    fs.writeFileSync(path.join(build, `${page.path.replace(/^\//, "")}.html`), render(page));
  });

console.log(`prerender: ${written} pages written`);
