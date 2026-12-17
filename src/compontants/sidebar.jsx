import React from "react";
import { Link, useLocation } from "react-router-dom";
import { SECTIONS } from "./categories.js";

// لوحة التنقل: أقسام الموقع ثم تصنيفات القسم الحالي بعدّاداتها الحقيقية.
// على الجوال تتحول إلى شريط أفقي قابل للتمرير بدل قائمة جانبية.
const Sidebar = ({ collection, categories = [], activeCategory = "", total = 0 }) => {
  const location = useLocation();
  const pathname = location.pathname.toLowerCase();
  const basePath = `/${collection}`;
  const isHome = pathname === "/";

  return (
    <aside className="side-nav" aria-label="التنقل بين الأقسام والتصنيفات">
      <div className="side-nav__group">
        <p className="side-nav__title">الأقسام</p>
        <div className="side-nav__list">
          <Link to="/" className={`side-nav__item${isHome ? " is-active" : ""}`}>
            <span className="side-nav__label">الرئيسية</span>
          </Link>
          {SECTIONS.map((section) => {
            const active = pathname === section.path;
            return (
              <Link
                key={section.key}
                to={section.path}
                className={`side-nav__item${active ? " is-active" : ""}`}
                title={section.hint}
              >
                <span className="side-nav__label">{section.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {categories.length ? (
        <div className="side-nav__group side-nav__group--categories">
          <p className="side-nav__title">التصنيفات</p>
          <div className="side-nav__list">
            <Link
              to={basePath}
              className={`side-nav__item side-nav__item--chip${!activeCategory ? " is-active" : ""}`}
            >
              <span className="side-nav__label">الكل</span>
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
                <span className="side-nav__label">{category.label}</span>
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
