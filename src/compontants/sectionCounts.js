import { useEffect, useState } from "react";
import { SECTIONS } from "./categories.js";

// عدّاد المواد المنشورة لكل قسم، يأتي من ملف صغير يولّده البناء من content/.
// قسم بلا مادة واحدة لا يظهر في التنقل، ويعود للظهور تلقائيًا حين يُنشر فيه أول نص.
const CACHE_KEY = "bypen.sectionCounts";
let memory = null;

const readCounts = () => {
  if (memory) return memory;
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") memory = parsed;
    }
  } catch (error) {
    /* لا شيء: سنقرأ الملف */
  }
  return memory;
};

export const useSectionCounts = () => {
  const [counts, setCounts] = useState(readCounts);

  useEffect(() => {
    if (counts) return;
    let alive = true;
    fetch("/content/counts.json")
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!alive || !data || typeof data !== "object") return;
        memory = data;
        try {
          window.localStorage.setItem(CACHE_KEY, JSON.stringify(data));
        } catch (error) {
          /* التخزين ممتلئ أو محجوب: لا يهم */
        }
        setCounts(data);
      })
      .catch(() => {
        /* بلا عدّادات: نعرض الأقسام كما هي بدل أن نخفيها بالخطأ */
      });
    return () => {
      alive = false;
    };
  }, [counts]);

  return counts;
};

// ما يظهر في التنقل: الأقسام التي فيها مادة واحدة على الأقل.
// قبل وصول العدّادات لا نعرض شيئًا، حتى لا يظهر قسم فارغ ثم يختفي.
export const visibleSections = (counts) => {
  if (!counts) return [];
  return SECTIONS.filter((section) => Number(counts[section.key]) > 0);
};
