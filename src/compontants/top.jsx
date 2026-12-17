/* eslint-disable jsx-a11y/alt-text */
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { emit } from "./eventBus";
import { sectionLabel } from "./categories.js";
import { useSectionCounts, visibleSections } from "./sectionCounts.js";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";

const isArticlePath = (pathname) => /^\/Articles\//i.test(pathname);

const Top = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { lang, theme, toggleLang, toggleTheme } = usePrefs();
  const [searchTerm, setSearchTerm] = useState("");
  const sectionCounts = useSectionCounts();
  const sections = visibleSections(sectionCounts);
  const showSearch = sections.length > 0;

  const pathname = location.pathname;

  const handleSubmit = (event) => {
    event.preventDefault();
    const term = searchTerm.trim();
    emit("sendValue", searchTerm);

    // على صفحات المقالات يبقى البحث داخل القسم كما كان، وفي بقية الموقع يذهب
    // إلى صفحة البحث الشاملة التي تغطي المسارات والفصول والأدلة.
    if (isArticlePath(pathname)) {
      navigate(term ? `/articles?q=${encodeURIComponent(term)}` : "/articles");
      return;
    }

    navigate(term ? `/search?q=${encodeURIComponent(term)}` : "/search");
  };

  const handleClear = (event) => {
    event.preventDefault();
    setSearchTerm("");
    emit("sendValue", "");
    if (!isArticlePath(pathname)) return;
    const params = new URLSearchParams(location.search);
    params.delete("q");
    const query = params.toString();
    navigate(query ? `${pathname}?${query}` : pathname);
  };

  return (
    <header className="site-header">
      <div className="site-header__bar">
        <Link to="/" className="brand" aria-label={t(lang, "brandHome")}>
          <span className="brand__mark" aria-hidden="true" />
          <span className="brand__name">bypen</span>
        </Link>

        <nav className="site-nav" aria-label={t(lang, "sections")}>
          {sections.map((section) => {
            const active = pathname.toLowerCase().startsWith(section.path);
            return (
              <Link
                key={section.key}
                to={section.path}
                className={`site-nav__link${active ? " is-active" : ""}`}
              >
                {sectionLabel(section.key, lang)}
              </Link>
            );
          })}
          <Link
            to="/courses"
            className={`site-nav__link${pathname.toLowerCase().startsWith("/courses") ? " is-active" : ""}`}
          >
            {t(lang, "courses")}
          </Link>
          <Link
            to="/guides"
            className={`site-nav__link${pathname.toLowerCase().startsWith("/guides") ? " is-active" : ""}`}
          >
            {t(lang, "guidesTitle")}
          </Link>
          <Link
            to="/explain"
            className={`site-nav__link${pathname.toLowerCase().startsWith("/explain") ? " is-active" : ""}`}
          >
            {t(lang, "explainNav")}
          </Link>
          <Link
            to="/learn"
            className={`site-nav__link${
              pathname.toLowerCase().startsWith("/learn") || pathname.toLowerCase().startsWith("/cheatsheets")
                ? " is-active"
                : ""
            }`}
          >
            {t(lang, "learn")}
          </Link>
          <Link
            to="/store"
            className={`site-nav__link${
              pathname.toLowerCase().startsWith("/store") || pathname.toLowerCase().startsWith("/picks")
                ? " is-active"
                : ""
            }`}
          >
            {lang === "ar" ? "الكتب" : "Books"}
          </Link>
        </nav>

        {showSearch ? (
        <form className="site-search" role="search" onSubmit={handleSubmit}>
          <input
            type="search"
            className="site-search__input"
            placeholder={isArticlePath(pathname) ? t(lang, "search") : t(lang, "searchAny")}
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            aria-label={t(lang, "searchLabel")}
          />
          {searchTerm ? (
            <button
              type="button"
              className="site-search__clear"
              onClick={handleClear}
              aria-label={t(lang, "clear")}
            >
              ×
            </button>
          ) : null}
          <button type="submit" className="site-search__go" aria-label={t(lang, "searchLabel")}>
            <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 16 16" fill="currentColor">
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85zm-5.242.656a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11z" />
            </svg>
          </button>
        </form>
        ) : null}

        <div className="prefs">
          <button
            type="button"
            className="prefs__button"
            onClick={toggleTheme}
            aria-label={t(lang, "themeToggle")}
            title={t(lang, "themeToggle")}
          >
            {theme === "dark" ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="12" cy="12" r="4.2" />
                <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6" />
              </svg>
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.4 8.4 0 1 0 10.4 10.4z" />
              </svg>
            )}
          </button>
          <button
            type="button"
            className="prefs__button prefs__button--lang"
            onClick={toggleLang}
            aria-label={t(lang, "langToggle")}
            title={t(lang, "langToggle")}
          >
            {lang === "ar" ? "EN" : "ع"}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Top;
