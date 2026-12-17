import { ref, set, update, remove, get } from "firebase/database";
import { database } from "./firebase.js";

// مفاتيح Firebase في هذا المشروع تأتي بالشكل articles163429713 و novels1010 و posts...
// لذلك نطبّع المعرّف قبل بناء المسار.
const normalizeId = (id) => String(id == null ? "" : id).replace(/^articles?/i, "").trim();

const toArray = (value) => {
  if (!value) return [];
  if (Array.isArray(value)) return value.filter((item) => item && typeof item === "object");
  if (typeof value !== "object") return [];
  return Object.keys(value)
    .map((key) => {
      const item = value[key];
      if (!item || typeof item !== "object" || Array.isArray(item)) return null;
      if (item.id) return item;
      return { ...item, id: key.replace(/^[a-z]+/i, "") };
    })
    .filter(Boolean);
};

const newestFirst = (rows) =>
  [...rows].sort((a, b) => (Number(b.timestamp) || 0) - (Number(a.timestamp) || 0));

// المحتوى الآن يعيش في المستودع: البناء يجمع content/ إلى /content/<name>.json،
// والقراءة تبدأ من هناك. قاعدة البيانات تبقى شبكة أمان لما لا يوجد في الملفات.
const CONTENT_BASE = "/content";
const localCache = new Map();

const loadLocal = async (name) => {
  if (localCache.has(name)) return localCache.get(name);
  let value = null;
  try {
    const response = await fetch(`${CONTENT_BASE}/${name}.json`);
    if (response.ok) {
      const data = await response.json();
      if (data && typeof data === "object") value = data;
    }
  } catch (error) {
    console.error("ByPen: تعذر قراءة محتوى المستودع", name, error);
  }
  localCache.set(name, value);
  return value;
};

const bareId = (value) => String(value == null ? "" : value).replace(/^[a-z]+/i, "").trim();

class ArticleDAO {
  // كل عناصر مجموعة (articles / novels / posts) مرتبة من الأحدث للأقدم
  async getCollection(name) {
    const local = await loadLocal(name);
    // ملف المجموعة في المستودع هو المصدر: حتى الفارغ منه يعني "لا محتوى".
    if (local) return newestFirst(toArray(local));
    const snapshot = await get(ref(database, name));
    return newestFirst(toArray(snapshot.val()));
  }

  async getNovels() {
    return this.getCollection("novels");
  }

  async getPosts() {
    return this.getCollection("posts");
  }

  // مقال أو رواية واحدة بالمعرّف: ملفات المستودع أولًا، ثم قاعدة البيانات
  async getArticleById(id) {
    const clean = normalizeId(id);
    if (!clean) return null;

    for (const collection of ["articles", "novels"]) {
      const local = await loadLocal(collection);
      if (!local) continue;
      const rows = toArray(local);
      const match = rows.find((item) => bareId(item.id) === clean);
      if (match) return { ...match, id: bareId(match.id) || clean };
    }

    const directPaths = [
      `articles/articles${clean}`,
      `articles/article${clean}`,
      `novels/novels${clean}`,
      `novels/novel${clean}`,
    ];
    for (const path of directPaths) {
      try {
        const snapshot = await get(ref(database, path));
        const value = snapshot.val();
        if (value && typeof value === "object" && !Array.isArray(value)) {
          return { ...value, id: value.id || clean };
        }
      } catch (error) {
        console.error("ByPen: تعذر قراءة", path, error);
      }
    }

    for (const collection of ["articles", "novels"]) {
      try {
        const rows = await this.getCollection(collection);
        const match = rows.find((item) => String(item.id) === clean);
        if (match) return match;
      } catch (error) {
        console.error("ByPen: تعذر جلب قائمة", collection, error);
      }
    }

    return null;
  }

  // الحفاظ على الاسم القديم المستخدم في لوحة الإدارة
  async getArticleID(id) {
    return this.getArticleById(id);
  }

  async getArticle() {
    return this.getCollection("articles");
  }

  async saveArticle(article) {
    const clean = normalizeId(article && article.id);
    await set(ref(database, `articles/articles${clean}`), { ...article, id: clean });
  }

  async updateArticle(id, updates) {
    const clean = normalizeId(id);
    await update(ref(database, `articles/articles${clean}`), updates);
  }

  async deleteArticle(id) {
    const clean = normalizeId(id);
    const paths = [`articles/articles${clean}`, `articles/article${clean}`];
    for (const path of paths) {
      try {
        await remove(ref(database, path));
      } catch (error) {
        console.error("ByPen: تعذر حذف", path, error);
      }
    }
  }
}

export default ArticleDAO;
