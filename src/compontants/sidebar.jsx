import React from "react";
import { Link, useLocation } from "react-router-dom";
import { sectionLabel } from "./categories.js";
import { useSectionCounts, visibleSections } from "./sectionCounts.js";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";

// لوحة التنقل: أقسام الموقع ثم تصنيفات القسم الحالي بعدّاداتها الحقيقية.
// على الجوال تتحول إلى صفوف أفقية قابلة للتمرير بدل قائمة جانبية.
const Sidebar = ({ collection, categories = [], activeCategory = "", total = 0 }) => {
  const location = useLocation();
  const { lang } = usePrefs();
  const pathname = location.pathname.toLowerCase();
  const basePath = `/${collection}`;
  const isHome = pathname === "/";
  const sectionCounts = useSectionCounts();

  return (
    <aside className="side-nav" aria-label={t(lang, "sections")}>
      <div className="side-nav__group">
        <p className="side-nav__title">{t(lang, "sections")}</p>
        <div className="side-nav__list">
          <Link to="/" className={`side-nav__item${isHome ? " is-active" : ""}`}>
            <span className="side-nav__label">{t(lang, "home")}</span>
          </Link>
          {visibleSections(sectionCounts).map((section) => (
            <Link
              key={section.key}
              to={section.path}
              className={`side-nav__item${pathname === section.path ? " is-active" : ""}`}
            >
              <span className="side-nav__label">{sectionLabel(section.key, lang)}</span>
            </Link>
          ))}
          <Link
            to="/courses"
            className={`side-nav__item${pathname.startsWith("/courses") ? " is-active" : ""}`}
          >
            <span className="side-nav__label">{t(lang, "courses")}</span>
          </Link>
          <Link
            to="/learn"
            className={`side-nav__item${pathname.startsWith("/learn") ? " is-active" : ""}`}
          >
            <span className="side-nav__label">{t(lang, "learn")}</span>
          </Link>
        </div>
      </div>

      {categories.length ? (
        <div className="side-nav__group side-nav__group--categories">
          <p className="side-nav__title">{t(lang, "categories")}</p>
          <div className="side-nav__list">
            <Link
              to={basePath}
              className={`side-nav__item side-nav__item--chip${!activeCategory ? " is-active" : ""}`}
            >
              <span className="side-nav__label">{t(lang, "all")}</span>
              {total ? <span className="side-nav__count">{total}</span> : null}
            </Link>
            {categories.map((category) => (
              <Link
                key={category.key}
                to={`${basePath}?cat=${category.key}`}
                className={`side-nav__item side-nav__item--chip${
                  activeCategory === category.key ? " is-active" : ""
                }`}
              >
                <span className="side-nav__label">{category.label[lang] || category.label.ar}</span>
                <span className="side-nav__count">{category.count}</span>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </aside>
  );
};

export default Sidebar;
