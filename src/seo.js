// ثوابت تحسين محركات البحث المشتركة بين الصفحات.
// كل صفحة تبني عنوانها ووصفها من هنا، حتى لا تتفرّق الصيغة في الملفات.
export const SITE_URL = "https://bypen.vercel.app";
export const SITE_NAME = "ByPen";
export const SITE_TITLE = "ByPen | تعلّم البرمجة بالعربية خطوة بخطوة";
export const SITE_DESCRIPTION =
  "دورات قصيرة بالعربية في أساسيات البرمجة وHTML، مع أمثلة تعمل وتمارين وحلول، وصفحة تشرح لك أي كود تلصقه. مجانًا وبلا تسجيل.";
export const OG_IMAGE = `${SITE_URL}/og.jpg`;
export const TWITTER_HANDLE = "";

export const absolute = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const publisher = {
  "@type": "Organization",
  name: SITE_NAME,
  url: absolute("/"),
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/cropped_image.png`,
    width: 512,
    height: 512,
  },
};

// قائمة المسار: تساعد جوجل على عرض مسار الصفحة بدل الرابط الخام.
export const breadcrumbList = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absolute(item.path),
  })),
});

export const articleLd = ({ title, description, path, image, minutes, updated }) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  inLanguage: "ar",
  mainEntityOfPage: { "@type": "WebPage", "@id": absolute(path) },
  image: image ? [image] : [OG_IMAGE],
  author: { "@type": "Organization", name: SITE_NAME, url: absolute("/") },
  publisher,
  datePublished: updated,
  dateModified: updated,
  timeRequired: `PT${minutes || 5}M`,
});

export const courseLd = ({ name, description, path, minutes, chapters }) => ({
  "@context": "https://schema.org",
  "@type": "Course",
  name,
  description,
  inLanguage: "ar",
  url: absolute(path),
  provider: publisher,
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: 0, priceCurrency: "EGP", category: "free" },
  timeRequired: `PT${minutes || 30}M`,
  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: "online",
    courseWorkload: `PT${minutes || 30}M`,
  },
  ...(chapters && chapters.length
    ? {
        syllabusSections: chapters.map((chapter) => ({
          "@type": "Syllabus",
          name: chapter.name,
          url: absolute(chapter.path),
        })),
      }
    : {}),
});

export const faqLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
});

export const learningResourceLd = ({ name, description, path, minutes, level }) => ({
  "@context": "https://schema.org",
  "@type": "LearningResource",
  name,
  description,
  inLanguage: "ar",
  url: absolute(path),
  learningResourceType: "course",
  educationalLevel: level || "beginner",
  isAccessibleForFree: true,
  timeRequired: `PT${minutes || 30}M`,
  provider: publisher,
});

// JSON.stringify مع تنظيف أقواس الإغلاق التي قد تكسر وسم السكربت.
export const ld = (data) => JSON.stringify(data).replace(/</g, "\\u003c");
