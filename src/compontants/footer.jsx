import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { sectionLabel } from "./categories.js";
import { useSectionCounts, visibleSections } from "./sectionCounts.js";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";
<<<<<<< HEAD
import { usePublishedSections } from "./sections.js";
=======
>>>>>>> origin/main

// رابط إنستاباي الشخصي: يُرسله صاحب الموقع من تطبيق إنستاباي بصيغة
// https://ipn.eg/S/<name>/instapay/...
// ضعه هنا بين علامتي التنصيص، فيتحول صف إنستاباي من رقم يُكشف ويُنسخ إلى زر
// يفتح الرابط. اتركه فارغًا ليبقى الرقم هو المعروض.
export const INSTAPAY_URL = "";

// أرقام الدعم: كل رقم محفوظ مجزأً في الحزمة ولا يُركب إلا بعد ضغط "إظهار الرقم".
// إنستاباي: ‎+201014647014 — فودافون كاش: 01027728597
const SUPPORT = [
  { key: "instapay", chunks: ["7014", "464", "101", "+20"], order: [3, 2, 1, 0], gap: "" },
  { key: "vodafone", chunks: ["8597", "772", "0102"], order: [2, 1, 0], gap: " " },
];

const assemble = (item) => item.order.map((index) => item.chunks[index]).join(item.gap);

const Footer = () => {
  const { lang } = usePrefs();
  const sectionCounts = useSectionCounts();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState("");
  const [revealed, setRevealed] = useState({});
  const hasSection = usePublishedSections();
  const openSections = SECTIONS.filter((section) => hasSection(section.key));

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(""), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const reveal = (item) => setRevealed((current) => ({ ...current, [item.key]: true }));

  const copy = async (item) => {
    try {
      await navigator.clipboard.writeText(assemble(item));
      setCopied(item.key);
    } catch (error) {
      setCopied("");
    }
  };

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <span className="brand__mark" aria-hidden="true" />
          <span className="brand__name">bypen</span>
        </div>

        <nav className="site-footer__links" aria-label={t(lang, "sections")}>
<<<<<<< HEAD
          {openSections.map((section) => (
=======
          {visibleSections(sectionCounts).map((section) => (
>>>>>>> origin/main
            <Link key={section.key} to={section.path}>
              {sectionLabel(section.key, lang)}
            </Link>
          ))}
          <Link to="/courses">{t(lang, "courses")}</Link>
          <Link to="/learn">{t(lang, "learn")}</Link>
          <Link to="/guides">{t(lang, "guidesTitle")}</Link>
          <Link to="/explain">{t(lang, "explainNav")}</Link>
          <Link to="/services">{t(lang, "servicesEyebrow")}</Link>
        </nav>

        <button type="button" className="site-footer__donate" onClick={() => setOpen(true)}>
          {t(lang, "donate")}
        </button>
      </div>

      {open ? (
        <div className="support" role="dialog" aria-modal="true" aria-label={t(lang, "donateTitle")}>
          <button
            type="button"
            className="support__backdrop"
            aria-label={t(lang, "close")}
            onClick={() => setOpen(false)}
          />
          <div className="support__panel">
            <div className="support__head">
              <h2 className="support__title">{t(lang, "donateTitle")}</h2>
              <button type="button" className="support__close" onClick={() => setOpen(false)} aria-label={t(lang, "close")}>
                ×
              </button>
            </div>
            <p className="support__note">{t(lang, "donateNote")}</p>

            <ul className="support__list">
              {SUPPORT.map((item) => {
                const opensInstapay = item.key === "instapay" && Boolean(INSTAPAY_URL);
                return (
                  <li key={item.key} className="support__row">
                    <div className="support__label">
                      <span>{t(lang, item.key)}</span>
                      {revealed[item.key] ? (
                        <span className="support__value" dir="ltr">{assemble(item)}</span>
                      ) : null}
                    </div>
                    {opensInstapay ? (
                      <a
                        className="support__copy support__link"
                        href={INSTAPAY_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t(lang, "openInstapay")}
                      </a>
                    ) : revealed[item.key] ? (
                      <button type="button" className="support__copy" onClick={() => copy(item)}>
                        {copied === item.key ? t(lang, "copied") : t(lang, "copy")}
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="support__copy"
                        onClick={() => reveal(item)}
                        aria-label={`${t(lang, "reveal")} ${t(lang, item.key)}`}
                      >
                        {t(lang, "reveal")}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      ) : null}
    </footer>
  );
};

export default Footer;
