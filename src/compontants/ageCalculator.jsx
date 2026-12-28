import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Top from "./top.jsx";
import Footer from "./footer.jsx";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";
import { OG_IMAGE, absolute, breadcrumbList, faqLd, ld as ldJson } from "../seo.js";
import AGE, { span, weeks } from "../tools/ageStrings.js";
import {
  DAY,
  parseDate,
  todayUTC,
  isoToday,
  gregorianLabel,
  hijriLabel,
  hijriAge,
  diffYMD,
  nextBirthday,
  hijriReady,
} from "../tools/ageMath.js";

// حاسبة العمر: كل الحساب في المتصفح، وتاريخ الميلاد لا يخرج من الجهاز.
// التقويم الهجري من بيانات التقويم المدمجة في المتصفح (أم القرى)، لا من جدول نقدّره.

const STORE_KEY = "bypen.age.birth";

const readSaved = () => {
  try {
    return window.localStorage.getItem(STORE_KEY) || "";
  } catch (error) {
    return "";
  }
};

const number = (value) => new Intl.NumberFormat("en-US").format(value);

const Parts = ({ parts, lang, big }) => (
  <p className={big ? "age__big" : "age__parts"}>{span(parts, lang)}</p>
);

const Row = ({ label, children }) => (
  <div className="age__row">
    <span className="age__row-k">{label}</span>
    <span className="age__row-v">{children}</span>
  </div>
);

const AgeCalculator = () => {
  const { lang } = usePrefs();
  const s = AGE[lang] || AGE.ar;
  const [mode, setMode] = useState("age");
  const [birth, setBirth] = useState(readSaved);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [personA, setPersonA] = useState("");
  const [personB, setPersonB] = useState("");

  const nowMs = useMemo(() => todayUTC(), []);
  const today = useMemo(() => isoToday(), []);

  // التاريخ يُحفظ على الجهاز وحده، حتى يجده الزائر عند عودته.
  useEffect(() => {
    try {
      if (birth) window.localStorage.setItem(STORE_KEY, birth);
      else window.localStorage.removeItem(STORE_KEY);
    } catch (error) {
      /* التخزين قد يكون معطلاً، والحساب يعمل بلا حفظ */
    }
  }, [birth]);

  const ageView = useMemo(() => {
    if (!birth) return { state: "empty" };
    const birthMs = parseDate(birth);
    if (birthMs === null) return { state: "invalid" };
    if (birthMs > nowMs) return { state: "future" };
    const totalDays = Math.round((nowMs - birthMs) / DAY);
    return {
      state: "ready",
      gregorian: diffYMD(birthMs, nowMs),
      hijri: hijriAge(birthMs, nowMs),
      totalDays,
      totalHours: totalDays * 24,
      totalMinutes: totalDays * 24 * 60,
      hijriBirth: hijriLabel(birthMs, lang),
      next: nextBirthday(birthMs, nowMs),
    };
  }, [birth, nowMs, lang]);

  const betweenView = useMemo(() => {
    if (!from || !to) return { state: "empty" };
    let fromMs = parseDate(from);
    let toMs = parseDate(to);
    if (fromMs === null || toMs === null) return { state: "invalid" };
    let swapped = false;
    if (toMs < fromMs) {
      const hold = fromMs;
      fromMs = toMs;
      toMs = hold;
      swapped = true;
    }
    const totalDays = Math.round((toMs - fromMs) / DAY);
    return {
      state: "ready",
      swapped,
      gregorian: diffYMD(fromMs, toMs),
      hijri: hijriAge(fromMs, toMs),
      totalDays,
      totalHours: totalDays * 24,
    };
  }, [from, to]);

  const twoView = useMemo(() => {
    if (!personA || !personB) return { state: "empty" };
    const aMs = parseDate(personA);
    const bMs = parseDate(personB);
    if (aMs === null || bMs === null) return { state: "invalid" };
    return {
      state: "ready",
      olderIsFirst: aMs < bMs,
      same: aMs === bMs,
      gap: diffYMD(Math.min(aMs, bMs), Math.max(aMs, bMs)),
      totalDays: Math.round(Math.abs(aMs - bMs) / DAY),
      ageFirst: diffYMD(aMs, nowMs),
      ageSecond: diffYMD(bMs, nowMs),
    };
  }, [personA, personB, nowMs]);

  return (
    <>
      <Helmet>
        <title>{`${s.title} | ByPen`}</title>
        <meta name="description" content={s.sub} />
        <link rel="canonical" href="https://bypen.vercel.app/tools/age" />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:url" content={absolute("/tools/age")} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {ldJson({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: s.title,
            description: s.sub,
            inLanguage: "ar",
            url: absolute("/tools/age"),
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
              { name: s.title, path: "/tools/age" },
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
          <div className="age__tabs" role="tablist" aria-label={s.title}>
            {[
              ["age", s.tabAge],
              ["between", s.tabBetween],
              ["two", s.tabTwo],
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

          {mode === "age" && (
            <div className="age__panel">
              <label className="age__field">
                <span className="age__label">{s.birthLabel}</span>
                <input
                  className="age__input"
                  type="date"
                  value={birth}
                  max={today}
                  onChange={(event) => setBirth(event.target.value)}
                />
              </label>

              {ageView.state === "empty" && <p className="age__hint">{s.empty}</p>}
              {ageView.state === "invalid" && <p className="age__error">{s.invalidError}</p>}
              {ageView.state === "future" && <p className="age__error">{s.futureError}</p>}

              {ageView.state === "ready" && (
                <div className="age__result">
                  <p className="age__result-label">{s.resultTitle}</p>
                  <Parts parts={ageView.gregorian} lang={lang} big />

                  {ageView.hijri && (
                    <div className="age__hijri">
                      <p className="age__result-label">{s.hijriResult}</p>
                      <Parts parts={ageView.hijri} lang={lang} />
                    </div>
                  )}

                  <div className="age__rows">
                    {ageView.hijriBirth && <Row label={s.hijriBirth}>{ageView.hijriBirth}</Row>}
                    <Row label={s.totalDays}>{`${number(ageView.totalDays)} ${s.unitDays}`}</Row>
                    <Row label={s.totalWeeks}>{weeks(ageView.totalDays, lang)}</Row>
                    <Row label={s.totalHours}>{number(ageView.totalHours)}</Row>
                    <Row label={s.totalMinutes}>{number(ageView.totalMinutes)}</Row>
                    <Row label={s.nextBirthday}>
                      {ageView.next === nowMs
                        ? s.todayBirthday
                        : `${gregorianLabel(ageView.next, lang)} · ${s.inDays(
                            Math.round((ageView.next - nowMs) / DAY)
                          )}`}
                    </Row>
                  </div>
                </div>
              )}

              {!hijriReady && <p className="age__hint">{s.hijriUnsupported}</p>}
            </div>
          )}

          {mode === "between" && (
            <div className="age__panel">
              <div className="age__grid">
                <label className="age__field">
                  <span className="age__label">{s.fromLabel}</span>
                  <input
                    className="age__input"
                    type="date"
                    value={from}
                    onChange={(event) => setFrom(event.target.value)}
                  />
                </label>
                <label className="age__field">
                  <span className="age__label">{s.toLabel}</span>
                  <input
                    className="age__input"
                    type="date"
                    value={to}
                    onChange={(event) => setTo(event.target.value)}
                  />
                  <span className="age__label age__label--hint">{s.toHint}</span>
                </label>
              </div>

              {betweenView.state === "empty" && <p className="age__hint">{s.emptyBetween}</p>}
              {betweenView.state === "invalid" && <p className="age__error">{s.invalidError}</p>}

              {betweenView.state === "ready" && (
                <div className="age__result">
                  <p className="age__result-label">{s.durationTitle}</p>
                  <Parts parts={betweenView.gregorian} lang={lang} big />
                  {betweenView.swapped && <p className="age__hint">{s.swapped}</p>}

                  <div className="age__rows">
                    <Row label={s.totalDays}>{`${number(betweenView.totalDays)} ${s.unitDays}`}</Row>
                    <Row label={s.totalWeeks}>{weeks(betweenView.totalDays, lang)}</Row>
                    <Row label={s.totalHours}>{number(betweenView.totalHours)}</Row>
                    {betweenView.hijri && (
                      <Row label={s.hijriResult}>{span(betweenView.hijri, lang)}</Row>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {mode === "two" && (
            <div className="age__panel">
              <div className="age__grid">
                <label className="age__field">
                  <span className="age__label">{s.personALabel}</span>
                  <input
                    className="age__input"
                    type="date"
                    value={personA}
                    max={today}
                    onChange={(event) => setPersonA(event.target.value)}
                  />
                </label>
                <label className="age__field">
                  <span className="age__label">{s.personBLabel}</span>
                  <input
                    className="age__input"
                    type="date"
                    value={personB}
                    max={today}
                    onChange={(event) => setPersonB(event.target.value)}
                  />
                </label>
              </div>

              {twoView.state === "empty" && <p className="age__hint">{s.emptyTwo}</p>}
              {twoView.state === "invalid" && <p className="age__error">{s.invalidError}</p>}

              {twoView.state === "ready" && (
                <div className="age__result">
                  <p className="age__result-label">{s.gapTitle}</p>
                  {twoView.same ? (
                    <p className="age__big">{s.sameAge}</p>
                  ) : (
                    <Parts parts={twoView.gap} lang={lang} big />
                  )}

                  <div className="age__rows">
                    {!twoView.same && (
                      <Row label={s.olderLabel}>
                        {twoView.olderIsFirst ? s.firstPerson : s.secondPerson}
                      </Row>
                    )}
                    <Row label={s.totalDays}>{`${number(twoView.totalDays)} ${s.unitDays}`}</Row>
                    <Row label={s.firstPerson}>{span(twoView.ageFirst, lang)}</Row>
                    <Row label={s.secondPerson}>{span(twoView.ageSecond, lang)}</Row>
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
            <Link to="/tools/hijri">{lang === "ar" ? "التاريخ الهجري اليوم" : "Hijri date today"}</Link>
            <Link to="/tools">{s.relatedTitle}</Link>
            <Link to="/tools/playground">{t(lang, "playgroundTitle")}</Link>
            <Link to="/cheatsheets">{t(lang, "allCheatsheets")}</Link>
          </p>
        </section>

        <p className="course-note">{s.privacy}</p>
      </main>
      <Footer />
    </>
  );
};

export default AgeCalculator;
