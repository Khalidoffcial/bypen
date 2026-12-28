import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Top from "./top.jsx";
import Footer from "./footer.jsx";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";
import { OG_IMAGE, absolute, breadcrumbList, faqLd, ld as ldJson } from "../seo.js";
import TAFQEET from "../tools/tafqeetStrings.js";
import { amountToWords, CURRENCIES } from "../tools/tafqeet.js";

// تفقيط: المبلغ بالأرقام ← بالحروف، بقواعد النحو، داخل المتصفح بلا خادم.
// المحرّك في src/tools/tafqeet.js ومُختبر على مرجع مستقل.

const ORDER = ["egp", "sar", "aed", "kwd", "none"];

const TafqeetTool = () => {
  const { lang } = usePrefs();
  const s = TAFQEET[lang] || TAFQEET.ar;
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("egp");
  const [mia, setMia] = useState(true);
  const [cheque, setCheque] = useState(true);
  const [copied, setCopied] = useState(false);

  const result = useMemo(
    () => (amount.trim() ? amountToWords(amount, { currency, mia, cheque }) : { empty: true }),
    [amount, currency, mia, cheque]
  );

  const copy = async () => {
    if (!result.text) return;
    try {
      await navigator.clipboard.writeText(result.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      setCopied(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>{`${s.title} | ByPen`}</title>
        <meta name="description" content={s.sub} />
        <link rel="canonical" href="https://bypen.vercel.app/tools/tafqeet" />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:url" content={absolute("/tools/tafqeet")} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {ldJson({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: s.title,
            description: s.sub,
            inLanguage: "ar",
            url: absolute("/tools/tafqeet"),
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Any",
            browserRequirements: "Requires JavaScript",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: 0, priceCurrency: "EGP" },
            publisher: { "@type": "Organization", name: "ByPen", url: absolute("/") },
          })}
        </script>
        <script type="application/ld+json">
          {ldJson(
            breadcrumbList([
              { name: "ByPen", path: "/" },
              { name: t(lang, "toolsTitle"), path: "/tools" },
              { name: s.title, path: "/tools/tafqeet" },
            ])
          )}
        </script>
        <script type="application/ld+json">{ldJson(faqLd(s.faq))}</script>
      </Helmet>

      <Top />
      <main className="learnwrap">
        <nav className="course-crumbs">
          <Link to="/tools">{t(lang, "toolsTitle")}</Link>
          <span aria-hidden="true">/</span>
          <span className="course-crumbs__current">{s.title}</span>
        </nav>

        <header className="feed__head">
          <div>
            <p className="feed__eyebrow">{s.eyebrow}</p>
            <h1 className="feed__title">{s.title}</h1>
            <p className="feed__sub">{s.sub}</p>
          </div>
        </header>

        <div className="age">
          <div className="age__panel">
            <div className="age__grid">
              <label className="age__field">
                <span className="age__label">{s.amountLabel}</span>
                <input
                  className="age__input"
                  type="text"
                  inputMode="decimal"
                  dir="ltr"
                  placeholder={s.amountPlaceholder}
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                />
              </label>

              <label className="age__field">
                <span className="age__label">{s.currencyLabel}</span>
                <select
                  className="age__input"
                  value={currency}
                  onChange={(event) => setCurrency(event.target.value)}
                >
                  {ORDER.map((code) => (
                    <option key={code} value={code}>
                      {(CURRENCIES[code].label[lang] || CURRENCIES[code].label.ar)}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="taf__toggles">
              <div className="taf__toggle">
                <span className="age__label">{s.miaLabel}</span>
                <div className="age__tabs">
                  <button
                    type="button"
                    className={`age__tab${mia ? " is-on" : ""}`}
                    aria-pressed={mia}
                    onClick={() => setMia(true)}
                  >
                    {s.miaA}
                  </button>
                  <button
                    type="button"
                    className={`age__tab${mia ? "" : " is-on"}`}
                    aria-pressed={!mia}
                    onClick={() => setMia(false)}
                  >
                    {s.miaB}
                  </button>
                </div>
              </div>

              <div className="taf__toggle">
                <span className="age__label">{s.chequeLabel}</span>
                <div className="age__tabs">
                  <button
                    type="button"
                    className={`age__tab${cheque ? " is-on" : ""}`}
                    aria-pressed={cheque}
                    onClick={() => setCheque(true)}
                  >
                    {s.chequeOn}
                  </button>
                  <button
                    type="button"
                    className={`age__tab${cheque ? "" : " is-on"}`}
                    aria-pressed={!cheque}
                    onClick={() => setCheque(false)}
                  >
                    {s.chequeOff}
                  </button>
                </div>
              </div>
            </div>

            {result.empty && <p className="age__hint">{s.empty}</p>}
            {result.error === "invalid" && <p className="age__error">{s.invalid}</p>}
            {result.error === "range" && <p className="age__error">{s.range}</p>}

            {result.text && (
              <div className="age__result">
                <p className="age__result-label">{s.resultTitle}</p>
                <p className="taf__result" dir="rtl">
                  {result.text}
                </p>
                <button type="button" className="taf__copy" onClick={copy}>
                  {copied ? s.copied : s.copy}
                </button>
              </div>
            )}
          </div>
        </div>

        <section className="age__help">
          <h2 className="age__help-title">{s.rulesTitle}</h2>
          {s.rules.map((paragraph) => (
            <p className="age__help-text" key={paragraph.slice(0, 24)}>
              {paragraph}
            </p>
          ))}

          <h2 className="age__help-title">{s.limitsTitle}</h2>
          {s.limits.map((paragraph) => (
            <p className="age__help-text" key={paragraph.slice(0, 24)}>
              {paragraph}
            </p>
          ))}

          <h2 className="age__help-title">{s.faqTitle}</h2>
          <dl className="age__faq">
            {s.faq.map((item) => (
              <div className="age__faq-item" key={item.q}>
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>

          <p className="age__related">
            <Link to="/tools/age">{lang === "ar" ? "حاسبة العمر" : "Age calculator"}</Link>
            <Link to="/tools/hijri">{lang === "ar" ? "التاريخ الهجري اليوم" : "Hijri date today"}</Link>
            <Link to="/tools">{s.relatedTitle}</Link>
          </p>
        </section>

        <p className="course-note">{s.privacy}</p>
      </main>
      <Footer />
    </>
  );
};

export default TafqeetTool;
