import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Top from "./top.jsx";
import Footer from "./footer.jsx";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";
import { SITE_NAME, OG_IMAGE, absolute, breadcrumbList, faqLd, ld } from "../seo.js";

const MAX_CODE = 4000;

// شرح الكود يعمل عبر دالة على السيرفر (/api/explain) تحمل المفتاح.
// إن لم يكن المفتاح مضبوطًا في Vercel، تعود الدالة بـ503 وتظهر هنا رسالة
// هادئة تقول إن الميزة غير مفعّلة، وتبقى بقية الصفحة تعمل كالمعتاد.
const ExplainPage = () => {
  const { lang } = usePrefs();
  const [code, setCode] = useState("");
  const [question, setQuestion] = useState("");
  const [state, setState] = useState("idle");
  const [answer, setAnswer] = useState("");
  const [notice, setNotice] = useState("");

  const tooLong = code.length > MAX_CODE;
  const canSend = code.trim().length > 3 && !tooLong && state !== "working";

  const send = async (event) => {
    event.preventDefault();
    if (!canSend) return;
    setState("working");
    setAnswer("");
    setNotice("");

    try {
      const response = await fetch("/api/explain", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code: code.slice(0, MAX_CODE), question: question.slice(0, 300) }),
      });

      if (response.status === 503) {
        setState("off");
        setNotice(t(lang, "explainOff"));
        return;
      }
      if (response.status === 429) {
        setState("busy");
        setNotice(t(lang, "explainBusy"));
        return;
      }
      if (!response.ok) {
        setState("error");
        setNotice(t(lang, "explainError"));
        return;
      }

      const data = await response.json();
      if (!data || !data.explanation) {
        setState("error");
        setNotice(t(lang, "explainError"));
        return;
      }
      setAnswer(String(data.explanation));
      setState("done");
    } catch (error) {
      setState("error");
      setNotice(t(lang, "explainError"));
    }
  };

  const faq = [
    { q: t(lang, "explainFaq1Q"), a: t(lang, "explainFaq1A") },
    { q: t(lang, "explainFaq2Q"), a: t(lang, "explainFaq2A") },
    { q: t(lang, "explainFaq3Q"), a: t(lang, "explainFaq3A") },
  ];

  return (
    <>
      <Helmet>
        <title>{`${t(lang, "explainTitle")} | ${SITE_NAME}`}</title>
        <meta name="description" content={t(lang, "explainSub")} />
        <link rel="canonical" href={absolute("/explain")} />
        <meta property="og:title" content={`${t(lang, "explainTitle")} | ${SITE_NAME}`} />
        <meta property="og:description" content={t(lang, "explainSub")} />
        <meta property="og:url" content={absolute("/explain")} />
        <meta property="og:image" content={OG_IMAGE} />
        <script type="application/ld+json">
          {ld({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: t(lang, "explainTitle"),
            url: absolute("/explain"),
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Web",
            inLanguage: "ar",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: 0, priceCurrency: "EGP" },
            description: t(lang, "explainSub"),
          })}
        </script>
        <script type="application/ld+json">
          {ld(
            breadcrumbList([
              { name: "ByPen", path: "/" },
              { name: t(lang, "explainTitle"), path: "/explain" },
            ])
          )}
        </script>
        <script type="application/ld+json">{ld(faqLd(faq))}</script>
      </Helmet>
      <Top />
      <main className="learnwrap">
        <nav className="course-crumbs">
          <Link to="/">{SITE_NAME}</Link>
          <span aria-hidden="true">/</span>
          <span className="course-crumbs__current">{t(lang, "explainTitle")}</span>
        </nav>

        <header className="feed__head">
          <div>
            <p className="feed__eyebrow">{t(lang, "explainEyebrow")}</p>
            <h1 className="feed__title">{t(lang, "explainTitle")}</h1>
            <p className="feed__sub">{t(lang, "explainSub")}</p>
          </div>
        </header>

        <form className="explain" onSubmit={send}>
          <label className="explain__label" htmlFor="explain-code">
            {t(lang, "explainCodeLabel")}
          </label>
          <textarea
            id="explain-code"
            className="explain__code"
            dir="ltr"
            spellCheck="false"
            rows={10}
            placeholder={'console.log("مرحبًا");'}
            value={code}
            onChange={(event) => setCode(event.target.value)}
          />
          <div className="explain__row">
            <input
              className="explain__input"
              type="text"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder={t(lang, "explainQuestionPlaceholder")}
              aria-label={t(lang, "explainQuestionPlaceholder")}
            />
            <button className="learn-cta" type="submit" disabled={!canSend}>
              {state === "working" ? t(lang, "explainWorking") : t(lang, "explainButton")}
            </button>
          </div>
          <p className={`explain__hint${tooLong ? " is-bad" : ""}`}>
            {tooLong ? t(lang, "explainTooLong") : t(lang, "explainHint")}
          </p>
        </form>

        {notice ? (
          <p className="explain__notice" role="status">
            {notice}
          </p>
        ) : null}

        {answer ? (
          <section className="explain__answer" aria-live="polite">
            <h2 className="guide__h">{t(lang, "explainAnswerTitle")}</h2>
            {answer.split(/\n{2,}/).map((block) => (
              <p className="guide__p" key={block.slice(0, 40)}>
                {block}
              </p>
            ))}
          </section>
        ) : null}

        <section className="guide__section">
          <h2 className="guide__h">{t(lang, "explainFaqTitle")}</h2>
          <dl className="guide__faq">
            {faq.map((item) => (
              <div className="guide__faq-item" key={item.q}>
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="guide-cta">
          <h2 className="guide-cta__title">{t(lang, "guideCtaTitle")}</h2>
          <p className="guide-cta__text">{t(lang, "guideCtaText")}</p>
          <Link className="learn-cta" to="/courses/programming-basics-ar">
            {t(lang, "guideCtaButton")}
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ExplainPage;
