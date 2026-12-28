import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Top from "./top.jsx";
import Footer from "./footer.jsx";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";
import { OG_IMAGE, absolute, breadcrumbList, faqLd, ld as ldJson } from "../seo.js";
import GPA, { POINTS_4, POINTS_5, pointsFor } from "../tools/gpaStrings.js";

// حاسبة المعدل التراكمي: متوسط مرجّح بالساعات المعتمدة، في المتصفح بلا خادم.
// الحساب نفسه لا يعرف اللغة، والنصوص وحدها تتبع لغة الصفحة.

const STORE_KEY = "bypen.gpa.v1";

const newRow = () => ({ id: `r${Date.now()}${Math.random().toString(36).slice(2, 6)}`, name: "", grade: "", credits: "" });

const readSaved = () => {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed && Array.isArray(parsed.rows) && parsed.rows.length) {
      return {
        scale: ["4", "5", "100"].includes(parsed.scale) ? parsed.scale : "4",
        rows: parsed.rows.map((row) => ({
          id: String(row.id || newRow().id),
          name: String(row.name || ""),
          grade: String(row.grade ?? ""),
          credits: String(row.credits ?? ""),
        })),
      };
    }
  } catch (error) {
    /* التخزين قد يكون معطلاً */
  }
  return { scale: "4", rows: [newRow(), newRow(), newRow()] };
};

const number = (value, digits = 2) =>
  new Intl.NumberFormat("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);

const GpaCalculator = () => {
  const { lang } = usePrefs();
  const s = GPA[lang] || GPA.ar;
  const saved = useMemo(readSaved, []);
  const [scale, setScale] = useState(saved.scale);
  const [rows, setRows] = useState(saved.rows);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify({ scale, rows }));
    } catch (error) {
      /* التخزين قد يكون معطلاً، والحساب يعمل بلا حفظ */
    }
  }, [scale, rows]);

  const letters = scale === "5" ? POINTS_5 : POINTS_4;

  const changeScale = (next) => {
    setScale(next);
    // الحروف تختلف بين المقياسين، فنُبقي ما هو موجود في الجدول الجديد فقط.
    if (next !== "100") {
      const allowed = (next === "5" ? POINTS_5 : POINTS_4).map(([letter]) => letter);
      setRows((current) =>
        current.map((row) => (allowed.includes(row.grade) ? row : { ...row, grade: "" }))
      );
    } else {
      setRows((current) => current.map((row) => ({ ...row, grade: "" })));
    }
  };

  const update = (id, key, value) =>
    setRows((current) => current.map((row) => (row.id === id ? { ...row, [key]: value } : row)));

  const addRow = () => setRows((current) => [...current, newRow()]);
  const removeRow = (id) => setRows((current) => (current.length > 1 ? current.filter((row) => row.id !== id) : current));
  const clearAll = () => setRows([newRow(), newRow(), newRow()]);

  const view = useMemo(() => {
    let credits = 0;
    let weighted = 0;
    let counted = 0;

    rows.forEach((row) => {
      const hours = Number(row.credits);
      if (!hours || hours <= 0) return;
      if (scale === "100") {
        const mark = Number(row.grade);
        if (!Number.isFinite(mark) || row.grade === "" || mark < 0 || mark > 100) return;
        credits += hours;
        weighted += mark * hours;
        counted += 1;
        return;
      }
      const points = pointsFor(scale, row.grade);
      if (points === null) return;
      credits += hours;
      weighted += points * hours;
      counted += 1;
    });

    if (!counted) return { state: "empty" };
    const value = weighted / credits;

    if (scale === "100") {
      return {
        state: "ready",
        value,
        credits,
        counted,
        gpa4: value / 25,
        gpa5: value / 20,
      };
    }

    return {
      state: "ready",
      value,
      credits,
      counted,
      percent: scale === "4" ? value * 25 : value * 20,
      other: scale === "4" ? value * 1.25 : value * 0.8,
    };
  }, [rows, scale]);

  return (
    <>
      <Helmet>
        <title>{`${s.title} | ByPen`}</title>
        <meta name="description" content={s.sub} />
        <link rel="canonical" href="https://bypen.vercel.app/tools/gpa" />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:url" content={absolute("/tools/gpa")} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {ldJson({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: s.title,
            description: s.sub,
            inLanguage: "ar",
            url: absolute("/tools/gpa"),
            applicationCategory: "EducationalApplication",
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
              { name: s.title, path: "/tools/gpa" },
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
          <div className="age__tabs" role="tablist" aria-label={s.scaleLabel}>
            {[
              ["4", s.scale4],
              ["5", s.scale5],
              ["100", s.scale100],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={scale === key}
                className={`age__tab${scale === key ? " is-on" : ""}`}
                onClick={() => changeScale(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="age__panel">
            <div className="gpa__head">
              <span className="age__label">{s.coursesTitle}</span>
              <div className="gpa__actions">
                <button type="button" className="gpa__add" onClick={addRow}>
                  {s.addCourse}
                </button>
                <button type="button" className="gpa__clear" onClick={clearAll}>
                  {s.clearAll}
                </button>
              </div>
            </div>

            <div className="gpa__rows">
              {rows.map((row, index) => (
                <div className="gpa__row" key={row.id}>
                  <label className="gpa__cell gpa__cell--name">
                    <span className="age__label">{`${s.nameLabel}`}</span>
                    <input
                      className="age__input"
                      type="text"
                      value={row.name}
                      placeholder={s.namePlaceholder}
                      onChange={(event) => update(row.id, "name", event.target.value)}
                    />
                  </label>

                  <label className="gpa__cell">
                    <span className="age__label">{s.gradeLabel}</span>
                    {scale === "100" ? (
                      <input
                        className="age__input"
                        type="number"
                        inputMode="decimal"
                        min="0"
                        max="100"
                        value={row.grade}
                        onChange={(event) => update(row.id, "grade", event.target.value)}
                      />
                    ) : (
                      <select
                        className="age__input"
                        value={row.grade}
                        aria-label={`${s.gradeLabel} ${index + 1}`}
                        onChange={(event) => update(row.id, "grade", event.target.value)}
                      >
                        <option value="">—</option>
                        {letters.map(([letter, points]) => (
                          <option key={letter} value={letter}>
                            {`${letter} · ${points}`}
                          </option>
                        ))}
                      </select>
                    )}
                  </label>

                  <label className="gpa__cell gpa__cell--credits">
                    <span className="age__label">{s.creditsLabel}</span>
                    <input
                      className="age__input"
                      type="number"
                      inputMode="numeric"
                      min="0"
                      max="30"
                      value={row.credits}
                      onChange={(event) => update(row.id, "credits", event.target.value)}
                    />
                  </label>

                  <button
                    type="button"
                    className="gpa__remove"
                    aria-label={s.remove}
                    title={s.remove}
                    onClick={() => removeRow(row.id)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            {view.state === "empty" ? (
              <p className="age__hint">{s.empty}</p>
            ) : (
              <div className="age__result">
                <p className="age__result-label">{s.resultTitle}</p>
                <p className="age__big">
                  {scale === "100" ? `${number(view.value, 1)}%` : number(view.value)}
                </p>
                <div className="age__rows">
                  <div className="age__row">
                    <span className="age__row-k">{s.creditsTotal}</span>
                    <span className="age__row-v">{number(view.credits, 0)}</span>
                  </div>
                  <div className="age__row">
                    <span className="age__row-k">{s.coursesCount}</span>
                    <span className="age__row-v">{view.counted}</span>
                  </div>
                  <div className="age__row">
                    <span className="age__row-k">{s.equivalent}</span>
                    <span className="age__row-v">
                      {scale === "100"
                        ? `${number(view.gpa4)} / 4 · ${number(view.gpa5)} / 5`
                        : scale === "4"
                        ? `${number(view.percent, 1)}% · ${number(view.other)} / 5`
                        : `${number(view.percent, 1)}% · ${number(view.other)} / 4`}
                    </span>
                  </div>
                </div>
                <p className="age__hint">{s.approximate}</p>
              </div>
            )}
          </div>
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
            <Link to="/courses">{lang === "ar" ? "الدورات" : "Courses"}</Link>
            <Link to="/tools/age">{lang === "ar" ? "حاسبة العمر" : "Age calculator"}</Link>
            <Link to="/tools">{s.relatedTitle}</Link>
          </p>
        </section>

        <p className="course-note">{s.privacy}</p>
      </main>
      <Footer />
    </>
  );
};

export default GpaCalculator;
