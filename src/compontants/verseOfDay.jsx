import React, { useEffect, useState } from "react";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";

// آية اليوم: تُقرأ من واجهة برمجية مجانية بلا مفتاح وتعمل من المتصفح مباشرة،
// فالنص يتغير كل يوم دون إعادة بناء الموقع. النص العربي يُعرض كما يصل، بلا أي تعديل.
const TOTAL_AYAHS = 6236;
const API = "https://api.alquran.cloud/v1/ayah";

// رقم آية اليوم: ثابت خلال اليوم نفسه لكل الزوار، ويتغير مع التاريخ.
const ayahNumberForToday = () => {
  const now = new Date();
  const days = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  const mixed = Math.imul(days, 2654435761) >>> 0;
  return (mixed % TOTAL_AYAHS) + 1;
};

const pickEdition = (editions, identifier) =>
  editions.find((entry) => entry && entry.edition && entry.edition.identifier === identifier) || null;

const VerseOfDay = () => {
  const { lang } = usePrefs();
  const [status, setStatus] = useState("loading");
  const [verse, setVerse] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");

    fetch(`${API}/${ayahNumberForToday()}/editions/quran-uthmani,en.sahih,ar.muyassar`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((json) => {
        const editions = Array.isArray(json && json.data) ? json.data : [];
        const arabic = pickEdition(editions, "quran-uthmani");
        if (!arabic || !arabic.text) throw new Error("no arabic text");
        setVerse({
          arabic,
          english: pickEdition(editions, "en.sahih"),
          arabicMeaning: pickEdition(editions, "ar.muyassar"),
        });
        setStatus("ready");
      })
      .catch((error) => {
        if (error && error.name === "AbortError") return;
        console.error("ByPen: تعذر تحميل آية اليوم", error);
        setStatus("error");
      });

    return () => controller.abort();
  }, [attempt]);

  const surah = verse && verse.arabic ? verse.arabic.surah : null;
  const meaning = verse ? (lang === "ar" ? verse.arabicMeaning : verse.english) : null;
  const reference =
    surah && verse.arabic
      ? lang === "ar"
        ? `${surah.name} · الآية ${verse.arabic.numberInSurah}`
        : `${surah.englishName} · ayah ${verse.arabic.numberInSurah}`
      : "";

  return (
    <section className="panel panel--verse" aria-labelledby="verse-title">
      <div className="panel__head">
        <div>
          <p className="panel__eyebrow">{t(lang, "verseEyebrow")}</p>
          <h2 className="panel__title" id="verse-title">
            {t(lang, "verseTitle")}
          </h2>
        </div>
        {reference ? <p className="panel__ref">{reference}</p> : null}
      </div>

      {status === "loading" ? (
        <div className="panel__loading" aria-busy="true">
          <span className="skeleton skeleton--line" />
          <span className="skeleton skeleton--line skeleton--short" />
        </div>
      ) : null}

      {status === "error" ? (
        <div className="panel__error">
          <p>{t(lang, "verseError")}</p>
          <button type="button" className="panel__retry" onClick={() => setAttempt((value) => value + 1)}>
            {t(lang, "retry")}
          </button>
        </div>
      ) : null}

      {status === "ready" && verse ? (
        <>
          <p className="verse__arabic" dir="rtl" lang="ar">
            {verse.arabic.text}
          </p>
          {meaning && meaning.text ? (
            <div className="verse__meaning" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
              <p className="verse__label">{t(lang, "verseMeaningLabel")}</p>
              <p className="verse__text">{meaning.text}</p>
              <p className="verse__edition">{t(lang, "verseMeaningSource")}</p>
            </div>
          ) : null}
          <p className="panel__credit">
            {t(lang, "verseCredit")}{" "}
            <a href="https://alquran.cloud/" target="_blank" rel="noopener noreferrer">
              alquran.cloud
            </a>
          </p>
        </>
      ) : null}
    </section>
  );
};

export default VerseOfDay;
