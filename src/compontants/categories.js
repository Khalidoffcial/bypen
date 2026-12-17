// التصنيفات مشتقة من البيانات الموجودة فعلاً في Firebase:
// articles.category (مصفوفة أو كائن)، novels.category.Genres، posts.category.
// العدّاد يُحسب من الصفوف المحمّلة، والتصنيف الذي لا شيء خلفه لا يظهر أبداً.

export const SECTIONS = [
  { key: "articles", path: "/articles" },
  { key: "novels", path: "/novels" },
  { key: "posts", path: "/posts" },
];

export const COLLECTION_SLUGS = {
  articles: { collection: "articles" },
  article: { collection: "articles" },
  novels: { collection: "novels" },
  novel: { collection: "novels" },
  stories: { collection: "novels" },
  story: { collection: "novels" },
  posts: { collection: "posts" },
  post: { collection: "posts" },
};

// المفاتيح هنا تطابق قيماً موجودة في البيانات، وليست تصنيفات مخترعة.
const TAXONOMY = {
  articles: [
    { key: "educational", label: { ar: "تعليمي", en: "Educational" }, tokens: ["educational"] },
    { key: "technical", label: { ar: "تقني", en: "Technical" }, tokens: ["technical"] },
    { key: "scientific", label: { ar: "علمي", en: "Scientific" }, tokens: ["scientific"] },
    { key: "religious", label: { ar: "ديني", en: "Religious" }, tokens: ["religious"] },
  ],
  novels: [
    { key: "romance", label: { ar: "رومانسي", en: "Romance" }, tokens: ["romance"] },
    { key: "scifi", label: { ar: "خيال علمي", en: "Science fiction" }, tokens: ["science fiction"] },
    { key: "adventure", label: { ar: "مغامرة", en: "Adventure" }, tokens: ["adventure"] },
    { key: "fantasy", label: { ar: "فانتازيا", en: "Fantasy" }, tokens: ["fantasy"] },
    { key: "thriller", label: { ar: "إثارة", en: "Thriller" }, tokens: ["thriller"] },
    { key: "mystery", label: { ar: "غموض", en: "Mystery" }, tokens: ["mystery"] },
  ],
  posts: [
    { key: "religious", label: { ar: "ديني", en: "Religious" }, tokens: ["religious"] },
    { key: "social", label: { ar: "اجتماعي", en: "Social" }, tokens: ["social"] },
    { key: "technical", label: { ar: "تقني", en: "Technical" }, tokens: ["technical"] },
  ],
};

// كل قيم التصنيف داخل عنصر واحد، بأحرف صغيرة
export const categoryValues = (category) => {
  const values = new Set();
  const add = (value) => {
    if (typeof value !== "string") return;
    const clean = value.trim().toLowerCase();
    if (clean) values.add(clean);
  };

  if (Array.isArray(category)) {
    category.forEach((entry) => {
      if (typeof entry === "string") add(entry);
      else if (entry && typeof entry === "object") {
        Object.entries(entry).forEach(([key, flag]) => {
          if (flag) add(key);
        });
      }
    });
  } else if (category && typeof category === "object") {
    Object.entries(category).forEach(([key, value]) => {
      if (key.toLowerCase() === "genres" && Array.isArray(value)) value.forEach(add);
      else if (value === true) add(key);
      else add(value);
    });
  }

  return [...values];
};

const matches = (item, tokens) =>
  categoryValues(item && item.category).some((value) =>
    tokens.some((token) => value === token || value.includes(token))
  );

// التصنيفات الموجودة فعلاً في هذه المجموعة، مع عدّادها الحقيقي
export const categoriesFor = (collection, items) => {
  const definitions = TAXONOMY[collection] || [];
  const rows = Array.isArray(items) ? items : [];

  return definitions
    .map((definition) => ({
      ...definition,
      count: rows.filter((item) => matches(item, definition.tokens)).length,
    }))
    .filter((definition) => definition.count > 0)
    .sort((a, b) => b.count - a.count);
};

export const filterByCategory = (items, collection, key) => {
  if (!key) return items;
  const definition = (TAXONOMY[collection] || []).find((entry) => entry.key === key);
  if (!definition) return items;
  return items.filter((item) => matches(item, definition.tokens));
};

export const labelFor = (collection, key, lang = "ar") => {
  const definition = (TAXONOMY[collection] || []).find((entry) => entry.key === key);
  if (!definition) return "";
  return definition.label[lang] || definition.label.ar;
};

export const sectionLabel = (section, lang = "ar") => {
  const labels = {
    articles: { ar: "المقالات", en: "Articles" },
    novels: { ar: "الروايات", en: "Novels" },
    posts: { ar: "المنشورات", en: "Posts" },
  };
  const entry = labels[section];
  return entry ? entry[lang] || entry.ar : section;
};

// وصف قصير لكل تصنيف، يُستخدم في الترويسة
export const CATEGORY_BLURBS = {
  articles: "مقالات عربية في التعليم والتقنية والعلوم",
  novels: "روايات وقصص عربية كاملة",
  posts: "منشورات قصيرة وأفكار سريعة",
};
