// التصنيفات مشتقة من البيانات الموجودة فعلاً في Firebase:
// articles.category (مصفوفة أو كائن)، novels.category.Genres، posts.category.
// العدّاد يُحسب من الصفوف المحمّلة، والتصنيف الذي لا شيء خلفه لا يظهر أبداً.

export const SECTIONS = [
  { key: "articles", label: "المقالات", path: "/articles", hint: "مقالات تعليمية وتقنية" },
  { key: "novels", label: "الروايات", path: "/novels", hint: "قصص وروايات عربية" },
  { key: "posts", label: "المنشورات", path: "/posts", hint: "منشورات قصيرة" },
];

export const COLLECTION_SLUGS = {
  articles: { collection: "articles", heading: "المقالات" },
  article: { collection: "articles", heading: "المقالات" },
  novels: { collection: "novels", heading: "الروايات" },
  novel: { collection: "novels", heading: "الروايات" },
  stories: { collection: "novels", heading: "الروايات" },
  story: { collection: "novels", heading: "الروايات" },
  posts: { collection: "posts", heading: "المنشورات" },
  post: { collection: "posts", heading: "المنشورات" },
};

// المفاتيح هنا تطابق قيماً موجودة في البيانات، وليست تصنيفات مخترعة.
const TAXONOMY = {
  articles: [
    { key: "educational", label: "تعليمي", tokens: ["educational"] },
    { key: "technical", label: "تقني", tokens: ["technical"] },
    { key: "scientific", label: "علمي", tokens: ["scientific"] },
    { key: "religious", label: "ديني", tokens: ["religious"] },
  ],
  novels: [
    { key: "romance", label: "رومانسي", tokens: ["romance"] },
    { key: "scifi", label: "خيال علمي", tokens: ["science fiction"] },
    { key: "adventure", label: "مغامرة", tokens: ["adventure"] },
    { key: "fantasy", label: "فانتازيا", tokens: ["fantasy"] },
    { key: "thriller", label: "إثارة", tokens: ["thriller"] },
    { key: "mystery", label: "غموض", tokens: ["mystery"] },
  ],
  posts: [
    { key: "religious", label: "ديني", tokens: ["religious"] },
    { key: "social", label: "اجتماعي", tokens: ["social"] },
    { key: "technical", label: "تقني", tokens: ["technical"] },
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

export const labelFor = (collection, key) => {
  const definition = (TAXONOMY[collection] || []).find((entry) => entry.key === key);
  return definition ? definition.label : "";
};

// وصف قصير لكل تصنيف، يُستخدم في الترويسة
export const CATEGORY_BLURBS = {
  articles: "مقالات عربية في التعليم والتقنية والعلوم",
  novels: "روايات وقصص عربية كاملة",
  posts: "منشورات قصيرة وأفكار سريعة",
};
