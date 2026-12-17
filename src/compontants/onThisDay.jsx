import React, { useEffect, useMemo, useState } from "react";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";

// في مثل هذا اليوم: تغذية ويكيميديا المفتوحة، بلا مفتاح وتعمل من المتصفح.
// المصدر والإسناد مطلوبان، ولذلك يظهر اسم ويكيبيديا ورابطها في كل مرة.
const FEED = "https://api.wikimedia.org/feed/v1/wikipedia";

const MONTHS = {
  ar: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
};

const pad = (value) => String(value).padStart(2, "0");

const dayPageUrl = (lang, date) =>
  lang === "ar"
    ? `https://ar.wikipedia.org/wiki/${date.getDate()}_${MONTHS.ar[date.getMonth()]}`
    : `https://en.wikipedia.org/wiki/${MONTHS.en[date.getMonth()]}_${date.getDate()}`;

const articleUrl = (event) => {
  const pages = Array.isArray(event.pages) ? event.pages : [];
  const page = pages.find((entry) => entry && entry.content_urls && entry.content_urls.desktop);
  return page ? page.content_urls.desktop.page : "";
};

// نختار خمسة أحداث موزعة على القائمة حتى لا تكون كلها من القرن نفسه.
const spread = (events, count) => {
  const usable = events.filter((event) => event && event.text && articleUrl(event));
  if (usable.length <= count) return usable;
  const step = usable.length / count;
  return Array.from({ length: count }, (_, index) => usable[Math.floor(index * step)]);
};

const OnThisDay = () => {
  const { lang } = usePrefs();
  const [status, setStatus] = useState("loading");
  const [events, setEvents] = useState([]);
  const [attempt, setAttempt] = useState(0);

  const today = useMemo(() => new Date(), []);
  const source = dayPageUrl(lang, today);

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");

    const url = `${FEED}/${lang}/onthisday/all/${pad(today.getMonth() + 1)}/${pad(today.getDate())}`;

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((json) => {
        const pool = Array.isArray(json && json.events) ? json.events : [];
        setEvents(spread(pool, 5));
        setStatus("ready");
      })
      .catch((error) => {
        if (error && error.name === "AbortError") return;
        console.error("ByPen: تعذر تحميل أحداث اليوم", error);
        setEvents([]);
        setStatus("error");
      });

    return () => controller.abort();
  }, [lang, today, attempt]);

  return (
    <section className="panel panel--otd" aria-labelledby="otd-title">
      <div className="panel__head">
        <div>
          <p className="panel__eyebrow">{t(lang, "otdEyebrow")}</p>
          <h2 className="panel__title" id="otd-title">
            {t(lang, "otdTitle")}
          </h2>
        </div>
        <p className="panel__ref">
          {today.getDate()} {MONTHS[lang][today.getMonth()]}
        </p>
      </div>

      {status === "loading" ? (
        <div className="panel__loading" aria-busy="true">
          <span className="skeleton skeleton--line" />
          <span className="skeleton skeleton--line skeleton--short" />
          <span className="skeleton skeleton--line" />
        </div>
      ) : null}

      {status === "error" ? (
        <div className="panel__error">
          <p>{t(lang, "otdError")}</p>
          <button type="button" className="panel__retry" onClick={() => setAttempt((value) => value + 1)}>
            {t(lang, "retry")}
          </button>
        </div>
      ) : null}

      {status === "ready" && events.length ? (
        <ul className="otd__list">
          {events.map((event) => (
            <li className="otd__item" key={`${event.year}-${event.text.slice(0, 24)}`}>
              <span className="otd__year">{event.year}</span>
              <a
                className="otd__text"
                href={articleUrl(event)}
                target="_blank"
                rel="noopener noreferrer"
                dir={lang === "ar" ? "rtl" : "ltr"}
                lang={lang}
              >
                {event.text}
              </a>
            </li>
          ))}
        </ul>
      ) : null}

      {status === "ready" && !events.length ? <p className="panel__empty">{t(lang, "otdEmpty")}</p> : null}

      <p className="panel__credit">
        {t(lang, "otdCredit")}{" "}
        <a href={source} target="_blank" rel="noopener noreferrer">
          {t(lang, "otdSource")}
        </a>
      </p>
    </section>
  );
};

export default OnThisDay;
