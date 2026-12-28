import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Top from "./top.jsx";
import Footer from "./footer.jsx";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";
import { OG_IMAGE, absolute, breadcrumbList, faqLd, ld as ldJson } from "../seo.js";
import HIJRI from "../tools/hijriStrings.js";
import {
  parseDate,
  todayUTC,
  isoToday,
  gregorianLabel,
  hijriLabel,
  hijriParts,
  hijriToGregorianDate,
  weekdayLabel,
  hijriReady,
} from "../tools/ageMath.js";

// محول التاريخ الهجري: تاريخ اليوم بالتقويمين، وتحويل في الاتجاهين.
// كل الحساب في المتصفح، وتقويم أم القرى من بيانات المتصفح لا من جدول نقدّره.

const HijriDate = () => {
  const { lang } = usePrefs();
  const s = HIJRI[lang] || HIJRI.ar;
  const [mode, setMode] = useState("toHijri");
  const [greg, setGreg] = useState(() => isoToday());

  const todayMs = useMemo(() => todayUTC(), []);
  const todayHijri = useMemo(() => hijriParts(todayMs), [todayMs]);

  const [day, setDay] = useState(() => (todayHijri ? String(todayHijri.d) : "1"));
  const [month, setMonth] = useState(() => (todayHijri ? String(todayHijri.m) : "1"));
  const [year, setYear] = useState(() => (todayHijri ? String(todayHijri.y) : "1448"));

  const toHijriView = useMemo(() => {
    if (!greg) return { state: "empty" };
    const ms = parseDate(greg);
    if (ms === null) return { state: "invalid" };
    const parts = hijriParts(ms);
    if (!parts) return { state: "unsupported" };
    return {
      state: "ready",
      hijri: hijriLabel(ms, lang),
      weekday: weekdayLabel(ms, lang),
      gregorian: gregorianLabel(ms, lang),
    };
  }, [greg, lang]);

  const toGregorianView = useMemo(() => {
    const d = Number(day);
    const m = Number(month);
    const y = Number(year);
    if (!d || !m || !y) return { state: "empty" };
    if (d < 1 || d > 30 || m < 1 || m > 12 || y < 1 || y > 1600) return { state: "invalid" };
    const ms = hijriToGregorianDate({ y, m, d });
    if (ms === null) return { state: "invalid" };
    return {
      state: "ready",
      gregorian: gregorianLabel(ms, lang),
      weekday: weekdayLabel(ms, lang),
      hijri: hijriLabel(ms, lang),
    };
  }, [day, month, year, lang]);

  const todayHijriLabel = useMemo(() => hijriLabel(todayMs, lang), [todayMs, lang]);
  const todayGregorianLabel = useMemo(() => gregorianLabel(todayMs, lang), [todayMs, lang]);
  const todayWeekday = useMemo(() => weekdayLabel(todayMs, lang), [todayMs, lang]);

  return (
    <>
      <Helmet>
        <title>{`${s.title} | ByPen`}</title>
        <meta name="description" content={s.sub} />
        <link rel="canonical" href="https://bypen.vercel.app/tools/hijri" />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:url" content={absolute("/tools/hijri")} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {ldJson({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: s.title,
            description: s.sub,
            inLanguage: "ar",
            url: absolute("/tools/hijri"),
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
              { name: s.title, path: "/tools/hijri" },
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
          <section className="age__panel age__today">
            <p className="age__result-label">{s.todayEyebrow}</p>
            {hijriReady && todayHijriLabel ? (
              <>
                <p className="age__big">{todayHijriLabel}</p>
                <p className="age__parts">{`${todayWeekday} · ${todayGregorianLabel}`}</p>
              </>
            ) : (
              <>
                <p className="age__big">{todayGregorianLabel}</p>
                <p className="age__parts">{todayWeekday}</p>
              </>
            )}
          </section>

          <div className="age__tabs" role="tablist" aria-label={s.title}>
            {[
              ["toHijri", s.tabToHijri],
              ["toGregorian", s.tabToGregorian],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={mode === key}
                className={`age__tab${mode === key ? " is-on" : ""}`}
                onClick={() => setMode(key)}
              >
                {label}
              </button>
            ))}
          </div>

          {mode === "toHijri" && (
            <div className="age__panel">
              <label className="age__field">
                <span className="age__label">{s.gregLabel}</span>
                <input
                  className="age__input"
                  type="date"
                  value={greg}
                  onChange={(event) => setGreg(event.target.value)}
                />
              </label>

              {toHijriView.state === "empty" && <p className="age__hint">{s.emptyGreg}</p>}
              {toHijriView.state === "invalid" && <p className="age__error">{s.invalidGreg}</p>}

              {toHijriView.state === "ready" && (
                <div className="age__result">
                  <p className="age__result-label">{s.resultHijri}</p>
                  <p className="age__big">{toHijriView.hijri}</p>
                  <div className="age__rows">
                    <div className="age__row">
                      <span className="age__row-k">{s.weekday}</span>
                      <span className="age__row-v">{toHijriView.weekday}</span>
                    </div>
                    <div className="age__row">
                      <span className="age__row-k">{s.resultGregorian}</span>
                      <span className="age__row-v">{toHijriView.gregorian}</span>
                    </div>
                  </div>
                </div>
              )}

              {!hijriReady && <p className="age__hint">{s.hijriUnsupported}</p>}
            </div>
          )}

          {mode === "toGregorian" && (
            <div className="age__panel">
              <div className="age__grid">
                <label className="age__field">
                  <span className="age__label">{s.dayLabel}</span>
                  <input
                    className="age__input"
                    type="number"
                    inputMode="numeric"
                    min="1"
                    max="30"
                    value={day}
                    onChange={(event) => setDay(event.target.value)}
                  />
                </label>
                <label className="age__field">
                  <span className="age__label">{s.monthLabel}</span>
                  <select
                    className="age__input"
                    value={month}
                    onChange={(event) => setMonth(event.target.value)}
                  >
                    {s.months.map((name, index) => (
                      <option key={name} value={String(index + 1)}>
                        {`${index + 1} · ${name}`}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="age__field">
                  <span className="age__label">{s.yearLabel}</span>
                  <input
                    className="age__input"
                    type="number"
                    inputMode="numeric"
                    min="1"
                    max="1600"
                    value={year}
                    onChange={(event) => setYear(event.target.value)}
                  />
                </label>
              </div>

              {toGregorianView.state === "empty" && <p className="age__hint">{s.emptyHijri}</p>}
              {toGregorianView.state === "invalid" && <p className="age__error">{s.invalidHijri}</p>}

              {toGregorianView.state === "ready" && (
                <div className="age__result">
                  <p className="age__result-label">{s.resultGregorian}</p>
                  <p className="age__big">{toGregorianView.gregorian}</p>
                  <div className="age__rows">
                    <div className="age__row">
                      <span className="age__row-k">{s.weekday}</span>
                      <span className="age__row-v">{toGregorianView.weekday}</span>
                    </div>
                    <div className="age__row">
                      <span className="age__row-k">{s.resultHijri}</span>
                      <span className="age__row-v">{toGregorianView.hijri}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <section className="age__help">
          <h2 className="age__help-title">{s.howTitle}</h2>
          {s.howBody.map((paragraph) => (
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
            <Link to="/tools">{s.relatedTitle}</Link>
            <Link to="/learn">{t(lang, "learn")}</Link>
          </p>
        </section>

        <p className="course-note">{s.privacy}</p>
      </main>
      <Footer />
    </>
  );
};

export default HijriDate;
