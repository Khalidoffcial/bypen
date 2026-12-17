import { useEffect, useState } from "react";

// أقسام الأرشيف تظهر في القوائم فقط إذا كان فيها محتوى منشور، وتختفي إذا فرغت.
// الأعداد يكتبها scripts/build-nav-state.js وقت البناء، فالملف صغير ولا يلمس
// قاعدة البيانات عند فتح الصفحة.
const KEY = "bypen.sections";

const readCache = () => {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch (error) {
    return null;
  }
};

export const usePublishedSections = () => {
  const [counts, setCounts] = useState(readCache);

  useEffect(() => {
    let alive = true;
    fetch("/content/state.json", { cache: "no-cache" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!alive || !data) return;
        const next = {
          articles: Number(data.articles) || 0,
          novels: Number(data.novels) || 0,
          posts: Number(data.posts) || 0,
        };
        setCounts(next);
        try {
          window.sessionStorage.setItem(KEY, JSON.stringify(next));
        } catch (error) {
          /* التخزين قد يكون معطلاً */
        }
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  return (section) => Boolean(counts && counts[section] > 0);
};
