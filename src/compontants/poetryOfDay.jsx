import React, { useEffect, useState } from "react";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";

// بيت اليوم: بيت واحد كما هو مكتوب من واجهة قافية المجانية (٦٠ طلبًا في الساعة
// بلا مفتاح)، مع اسم الشاعر ورابط القصيدة على qafiyah.com.
// النتيجة تُحفظ في المتصفح لليوم كله فلا يُطلب البيت عند كل عرض.
// النص لا يُعدّل ولا يُشرح: إذا فشلت الواجهة لا نعرض شيئًا بدلًا منه.
const API = "https://api.qafiyah.com/v1";
const SITE = "https://qafiyah.com/poems/";
const CACHE_KEY = "bypen.poetry.day";

const todayKey = () => {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
};

const readCache = () => {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    const saved = raw ? JSON.parse(raw) : null;
    return saved && saved.day === todayKey() && saved.poem ? saved.poem : null;
  } catch (error) {
    return null;
  }
};

const writeCache = (poem) => {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify({ day: todayKey(), poem }));
  } catch (error) {
    /* التخزين قد يكون معطلاً، يكفي ما في الجلسة */
  }
};

const pickPoem = async (signal) => {
  const slugResponse = await fetch(`${API}/poems/random`, { signal });
  if (!slugResponse.ok) throw new Error(`HTTP ${slugResponse.status}`);
  const slug = (await slugResponse.text()).trim();
  if (!/^[a-zA-Z]{4}$/.test(slug)) throw new Error("unexpected slug");

  const poemResponse = await fetch(`${API}/poems/${slug}`, { signal });
  if (!poemResponse.ok) throw new Error(`HTTP ${poemResponse.status}`);
  const json = await poemResponse.json();
  const data = json && json.data;
  const verses = Array.isArray(data && data.verses) ? data.verses : [];
  const first = verses.find((verse) => Array.isArray(verse) && verse[0] && String(verse[0]).trim());
  if (!data || !first) throw new Error("no verse");

  return {
    slug: data.slug || slug,
    title: data.title || "",
    poet: (data.poet && data.poet.name) || "",
    sadr: first[0],
    ajuz: first[1] || "",
  };
};

const PoetryOfDay = () => {
  const { lang } = usePrefs();
  const [poem, setPoem] = useState(() => readCache());

  useEffect(() => {
    if (poem) return undefined;

    const controller = new AbortController();

    pickPoem(controller.signal)
      .then((next) => {
        writeCache(next);
        setPoem(next);
      })
      .catch((error) => {
        if (error && error.name === "AbortError") return;
        console.error("ByPen: تعذر تحميل بيت اليوم", error);
      });

    return () => controller.abort();
  }, [poem]);

  if (!poem) return null;

  return (
    <section className="panel panel--poetry" aria-labelledby="poetry-title">
      <div className="panel__head">
        <div>
          <p className="panel__eyebrow">{t(lang, "poetryEyebrow")}</p>
          <h2 className="panel__title" id="poetry-title">
            {t(lang, "poetryTitle")}
          </h2>
        </div>
        {poem.poet ? <p className="panel__ref">{poem.poet}</p> : null}
      </div>

      <p className="poetry__verse" dir="rtl" lang="ar">
        <span className="poetry__hemistich">{poem.sadr}</span>
        {poem.ajuz ? <span className="poetry__hemistich">{poem.ajuz}</span> : null}
      </p>

      {poem.title ? (
        <p className="poetry__title" dir="rtl" lang="ar">
          {poem.title}
        </p>
      ) : null}

      <p className="panel__credit">
        {t(lang, "poetryCredit")}{" "}
        <a href={`${SITE}${poem.slug}`} target="_blank" rel="noopener noreferrer">
          {t(lang, "poetryLink")}
        </a>
      </p>
    </section>
  );
};

export default PoetryOfDay;
