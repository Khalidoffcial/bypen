import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Top from "./top.jsx";
import Footer from "./footer.jsx";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";
import { absolute } from "../seo.js";

// محتوى يتغيّر كل خمس ساعات، بلا ناشر ولا مهمة مجدولة:
// الفهرسة تُحسب من الساعة نفسها، فالعنصر يتبدّل وحده ويبقى نفسه لكل زائر في نفس النافذة.
export const SLOT_MS = 5 * 60 * 60 * 1000;
let memory = null;

export const slotOf = (now) => Math.floor(now / SLOT_MS);
export const nextSlotAt = (now) => (slotOf(now) + 1) * SLOT_MS;
export const itemAt = (bank, now) => (bank && bank.length ? bank[slotOf(now) % bank.length] : null);

export const useStreamBank = () => {
  const [bank, setBank] = useState(memory);

  useEffect(() => {
    if (bank) return;
    let alive = true;
    const accept = (items, version) => {
      if (!alive || !Array.isArray(items) || !items.length) return;
      memory = items;
      setBank(items);
      try {
        window.localStorage.setItem("bypen.stream.bank", JSON.stringify(items));
        if (version) window.localStorage.setItem("bypen.stream.version", version);
      } catch (error) {
        /* التخزين ممتلئ أو محجوب: لا يهم */
      }
    };

    let cached = null;
    try {
      const raw = window.localStorage.getItem("bypen.stream.bank");
      cached = raw ? JSON.parse(raw) : null;
    } catch (error) {
      cached = null;
    }

    // نقرأ الملف دائمًا: البنك القديم في التخزين لا يمنع تحديثه بعد إضافة عناصر.
    fetch("/content/stream.json")
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        const items = Array.isArray(data) ? data : data && data.items;
        const version = Array.isArray(data) ? "" : data && data.version;
        if (!Array.isArray(items) || !items.length) {
          if (cached) accept(cached, null);
          return;
        }
        accept(items, version);
      })
      .catch(() => {
        if (cached) accept(cached, null);
      });

    return () => {
      alive = false;
    };
  }, [bank]);

  return bank;
};

// مصدر الساعة: Date.now، ويمكن استبداله للاختبار بـ window.__bypenNow.
// وجود هذا المدخل هو ما يجعل تبدّل اللوحة قابلًا للتحقق بإزاحة الساعة لا بقراءة الكود.
export const clockNow = () =>
  typeof window !== "undefined" && typeof window.__bypenNow === "function"
    ? Number(window.__bypenNow())
    : Date.now();

// ساعة الحالة: تتحدّث عند حدّ النافذة التالي، أو عند حدث bypen:clock (اختبار أو تغيير يدوي).
const useNow = () => {
  const [now, setNow] = useState(() => clockNow());
  useEffect(() => {
    let timer;
    const arm = () => {
      const current = clockNow();
      const delay = Math.max(1000, nextSlotAt(current) - current + 500);
      timer = window.setTimeout(() => {
        setNow(clockNow());
        arm();
      }, Math.min(delay, 30 * 60 * 1000));
    };
    const refresh = () => {
      window.clearTimeout(timer);
      setNow(clockNow());
      arm();
    };
    arm();
    window.addEventListener("bypen:clock", refresh);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("bypen:clock", refresh);
    };
  }, []);
  return now;
};

const TYPE_LABEL = {
  term: { ar: "مصطلح", en: "Term" },
  exercise: { ar: "تمرين", en: "Exercise" },
  tip: { ar: "نصيحة", en: "Tip" },
  poetry: { ar: "بيت شعر", en: "Poetry line" },
  word: { ar: "كلمة إنجليزية", en: "English word" },
  wisdom: { ar: "حكمة", en: "Wisdom line" },
};

export const streamTypeLabel = (type, lang) => {
  const entry = TYPE_LABEL[type];
  return entry ? entry[lang] || entry.ar : type;
};

const remaining = (now, lang) => {
  const left = nextSlotAt(now) - now;
  const hours = Math.floor(left / 3600000);
  const minutes = Math.max(1, Math.round((left % 3600000) / 60000));
  return lang === "en"
    ? `${hours > 0 ? `${hours}h ` : ""}${minutes}m until the next item`
    : `يتغيّر بعد ${hours > 0 ? `${hours} ساعة و` : ""}${minutes} دقيقة`;
};

const ItemBody = ({ item, lang, big = false }) => (
  <>
    {item.type === "term" ? (
      <>
        <p className={`stream__name${big ? " stream__name--big" : ""}`} dir="ltr">
          {item.name || item.text}
        </p>
        <p className={`stream__text${big ? " stream__text--big" : ""}`}>{item.line || item.note}</p>
        {item.snippet ? (
          <code className="stream__code" dir="ltr">
            {item.snippet}
          </code>
        ) : null}
      </>
    ) : (
      <p className={`stream__text${big ? " stream__text--big" : ""}`}>{item.text}</p>
    )}
    {item.type !== "term" && item.note ? <p className="stream__note">{item.note}</p> : null}
    {item.answer ? (
      <details className="stream__answer">
        <summary>{t(lang, "showAnswer")}</summary>
        <pre className="stream__answer-body" dir="ltr">
          {item.answer}
        </pre>
      </details>
    ) : null}
  </>
);

export const StreamCard = ({ className = "" }) => {
  const { lang } = usePrefs();
  const bank = useStreamBank();
  const now = useNow();
  const item = useMemo(() => itemAt(bank, now), [bank, now]);

  if (!item) return null;

  return (
    <section className={`stream ${className}`.trim()} aria-label={t(lang, "streamTitle")}>
      <div className="stream__head">
        <p className="panel__eyebrow">{t(lang, "streamEyebrow")}</p>
        <span className="stream__type">{streamTypeLabel(item.type, lang)}</span>
      </div>
      <ItemBody item={item} lang={lang} />
      <p className="stream__meta">
        <span>{item.source}</span>
        <span aria-hidden="true">·</span>
        <span>{remaining(now, lang)}</span>
      </p>
      <div className="stream__actions">
        {item.href ? (
          <Link className="learn-cta learn-cta--ghost learn-cta--small" to={item.href}>
            {t(lang, "streamOpenSource")}
          </Link>
        ) : null}
        <Link className="stream__more" to="/stream">
          {t(lang, "streamPageLink")}
        </Link>
      </div>
    </section>
  );
};

export const StreamPage = () => {
  const { lang } = usePrefs();
  const bank = useStreamBank();
  const now = useNow();
  const item = useMemo(() => itemAt(bank, now), [bank, now]);
  const previous = useMemo(() => {
    if (!bank || !bank.length) return [];
    const index = slotOf(now) % bank.length;
    return [1, 2, 3].map((step) => bank[(index - step + bank.length * 2) % bank.length]);
  }, [bank, now]);

  const title = t(lang, "streamTitle");

  return (
    <>
      <Helmet>
        <title>{`${title} | ByPen`}</title>
        <meta name="description" content={t(lang, "streamSub")} />
        <link rel="canonical" href={absolute("/stream")} />
      </Helmet>
      <Top />
      <main className="learnwrap">
        <header className="feed__head">
          <div>
            <p className="feed__eyebrow">{t(lang, "streamEyebrow")}</p>
            <h1 className="feed__title">{title}</h1>
            <p className="feed__sub">{t(lang, "streamSub")}</p>
          </div>
        </header>

        {item ? (
          <section className="stream stream--page">
            <div className="stream__head">
              <span className="stream__type">{streamTypeLabel(item.type, lang)}</span>
              <span className="stream__clock">{remaining(now, lang)}</span>
            </div>
            <ItemBody item={item} lang={lang} big />
            <p className="stream__meta">
              <span>{item.source}</span>
            </p>
            {item.href ? (
              <Link className="learn-cta learn-cta--ghost learn-cta--small" to={item.href}>
                {t(lang, "streamOpenSource")}
              </Link>
            ) : null}
          </section>
        ) : null}

        {previous.length ? (
          <section className="stream-past">
            <h2 className="lesson-list__title">{t(lang, "streamPast")}</h2>
            <ul className="stream-past__list">
              {previous.map((entry, index) => (
                <li className="stream-past__item" key={`${entry.type}-${entry.text}-${index}`}>
                  <span className="stream__type">{streamTypeLabel(entry.type, lang)}</span>
                  {entry.type === "term" ? (
                    <span className="stream-past__text">
                      <code className="stream-past__name" dir="ltr">
                        {entry.name || entry.text}
                      </code>{" "}
                      {entry.line || ""}
                    </span>
                  ) : (
                    <span className="stream-past__text">{entry.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <p className="course-note">
          {lang === "en"
            ? `The bank is ${bank ? bank.length : 0} real items taken from the library chapters. Which one you see is computed from the clock, not from a database.`
            : `البنك ${bank ? bank.length : 0} عنصرًا، كلها مواد حقيقية من فصول المكتبة. الاختيار يُحسب من الساعة لا من قاعدة بيانات.`}
        </p>
      </main>
      <Footer />
    </>
  );
};
