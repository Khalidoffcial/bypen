// سجلّ المتجر: كل ما يخصّ كتابًا للبيع، في مكان واحد.
//
// كتاب جديد = كائن واحد هنا (ثم وضع ملف EPUB والغلاف في مكانهما). لا كود يتغيّر،
// ولا سعر يُكتب في ملف ثانٍ: الواجهة والخادم يقرآن هذا الملف نفسه، فلا يمكن أن
// يعرض الموقع سعرًا ويحاسب عليه آخر.
//
// الحقول: slug (المعرّف في الرابط)، shelf (career أو tech)، title، kicker (سطر
// صغير فوق العنوان)، subtitle، bullets (ما في الكتاب، ثلاثة إلى أربعة أسطر)،
// price بالجنيه، cover (مسار الغلاف في public)، file (اسم ملف EPUB عند التسليم).

// المحفظة التي يستقبل عليها المال. تظهر في كل صفحة دفع، وتُغيّر من هنا.
export const WALLET = {
  number: "01027728597",
  name: "خالد عبد الحميد",
  rail: "فودافون كاش",
};

// وسم أمازون للمسوّقين. اتركه فارغًا حتى يصدر الوسم؛ الروابط تعمل بدونه.
// بعد الحصول عليه من affiliate-program.amazon.eg ضعه هنا وحده، فتلتقطه كل صفحات
// الترشيحات. الشكل: "bypen-21".
export const AFFILIATE_TAG = "";

export const SHELVES = {
  career: { title: "المسار المهني", note: "أربعة كتب للوظيفة: من السيرة إلى أول تسعين يومًا إلى الراتب." },
  tech: { title: "التقنية والتعلّم", note: "ثلاثة كتب للمهارة نفسها: البرمجة، والذكاء الاصطناعي، والشبكات." },
};

export const CATALOG = [
  {
    slug: "programming",
    shelf: "tech",
    title: "البرمجة من الصفر",
    kicker: "من الصفر إلى أول مشروع",
    subtitle: "HTML وCSS وJavaScript وPython في كتاب واحد، مع تمارين وحلول",
    bullets: [
      "أربع لغات في كتاب واحد، بالترتيب الذي تتعلمها به",
      "مشروع كامل في كل مرحلة: صفحة، ثم قائمة مهام، ثم سكربت",
      "تمارين محلولة بعد كل فصل، لا أمثلة تُقرأ فقط",
      "خطة تسعين يومًا بعد الكتاب",
    ],
    price: 99,
    cover: "/books/programming.jpg",
    file: "programming.epub",
  },
  {
    slug: "ai",
    shelf: "tech",
    title: "الذكاء الاصطناعي بالعربية",
    kicker: "استخدمه في عملك ودراستك",
    subtitle: "دليل عملي لهندسة الطلبات، من أول طلب يعمل إلى مسار عمل كامل",
    bullets: [
      "القالب الخماسي: طلب واحد يعمل من أول مرة",
      "أي أداة لأي مهمة، ومتى لا تستخدم نموذجًا لغويًا",
      "الهلوسة والتحقق: كيف تكشف جوابًا مخترعًا",
      "ثلاثة وثلاثون طلبًا جاهزًا في الملحق",
    ],
    price: 79,
    cover: "/books/ai.jpg",
    file: "ai.epub",
  },
  {
    slug: "networking",
    shelf: "tech",
    title: "أساسيات الشبكات بالعربية",
    kicker: "من الصفر إلى العمل",
    subtitle: "عناوين IP والمنافذ وDNS والتوجيه والأمان، بتمارين عملية",
    bullets: [
      "كل مفهوم بمثال تراه على جهازك",
      "أدوات التشخيص: ping وtraceroute وnslookup",
      "ثلاثة أعطال حقيقية محلولة خطوة بخطوة",
      "مشروع: شبكة بيت نظيفة من الصفر",
    ],
    price: 79,
    cover: "/books/networking.jpg",
    file: "networking.epub",
  },
  {
    slug: "interview",
    shelf: "career",
    title: "مقابلة العمل",
    kicker: "مسار مهني",
    subtitle: "كيف تجيب عن الأسئلة الصعبة، وتبني قصصك، وتصل إلى العرض في مصر والخليج",
    bullets: [
      "ستون سؤالًا مع بنية الإجابة، لا إجابات تحفظها",
      "طريقة STAR بالعربية خطوة بخطوة",
      "أسئلة الخليج: الإقامة والبدلات وفترة الإشعار",
      "خطة تحضير لسبعة أيام",
    ],
    price: 79,
    cover: "/books/interview.jpg",
    file: "interview.epub",
  },
  {
    slug: "cv",
    shelf: "career",
    title: "السيرة الذاتية التي تفتح المقابلة",
    kicker: "مسار مهني",
    subtitle: "كيف تكتب سيرة تجتاز الفرز وتصل إلى المقابلة — لمصر والخليج",
    bullets: [
      "ما يراه المحاور في ست ثوان، وما يجعله يكمل",
      "صيغة كتابة الإنجاز بالأرقام من عمل بلا أرقام",
      "ثلاث سير محللة قبل وبعد",
      "رسالة التقديم ولينكدإن",
    ],
    price: 49,
    cover: "/books/cv.jpg",
    file: "cv.epub",
  },
  {
    slug: "first-90-days",
    shelf: "career",
    title: "أول تسعين يومًا",
    kicker: "مسار مهني",
    subtitle: "كيف تبني الثقة وتثبت قيمتك في أول ثلاثة أشهر",
    bullets: [
      "خطة 30 / 60 / 90 واضحة",
      "أول أسبوع: ما تفعله وما تتجنبه",
      "بناء الثقة مع مديرك في أول شهر",
      "الأخطاء السبعة التي تُنهي الوظيفة الجديدة",
    ],
    price: 69,
    cover: "/books/first-90-days.jpg",
    file: "first-90-days.epub",
  },
  {
    slug: "salary",
    shelf: "career",
    title: "التفاوض على الراتب",
    kicker: "مسار مهني",
    subtitle: "كيف تعرف قيمتك، وتجيب عن سؤال الراتب، وتحصل على عرض أفضل",
    bullets: [
      "ثلاث طرق لتقدير نطاقك قبل أن تسمع رقمهم",
      "صيغ جاهزة لسؤال الراتب في كل مرحلة",
      "البنود غير المالية التي تُحرّك العرض",
      "الحزمة الكاملة في الخليج: سكن وتذاكر وتأمين",
    ],
    price: 69,
    cover: "/books/salary.jpg",
    file: "salary.epub",
  },
];

// الحزمة: سعر واحد لكل الكتب، وأقل من مجموعها.
export const BUNDLE = { slug: "bundle", title: "الحزمة الكاملة: السبعة", price: 249 };

export const bySlug = (slug) => CATALOG.find((book) => book.slug === slug) || null;

export const shelfOf = (shelf) => CATALOG.filter((book) => book.shelf === shelf);

export const totalPrice = CATALOG.reduce((sum, book) => sum + book.price, 0);

export const BUNDLE_SAVING = totalPrice - BUNDLE.price;
