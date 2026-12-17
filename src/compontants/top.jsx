/* eslint-disable jsx-a11y/alt-text */
import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import google from "../image/search.png";
import { onAuthStateChanged, signInWithPopup, signOut, GoogleAuthProvider } from "firebase/auth";
import { auth } from "./firebase.js";
import { emit } from "./eventBus";
import { SECTIONS } from "./categories.js";

const isArticlePath = (pathname) => /^\/Articles\//i.test(pathname);

const Top = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => setUser(nextUser));
    return () => unsubscribe();
  }, []);

  const pathname = location.pathname;

  const handleSubmit = (event) => {
    event.preventDefault();
    const term = searchTerm.trim();
    emit("sendValue", searchTerm);

    if (isArticlePath(pathname)) {
      navigate(term ? `/articles?q=${encodeURIComponent(term)}` : "/articles");
      return;
    }

    const params = new URLSearchParams(location.search);
    if (term) params.set("q", term);
    else params.delete("q");
    const query = params.toString();
    navigate(query ? `${pathname}?${query}` : pathname);
  };

  const handleClear = (event) => {
    event.preventDefault();
    setSearchTerm("");
    emit("sendValue", "");
    const params = new URLSearchParams(location.search);
    params.delete("q");
    const query = params.toString();
    navigate(query ? `${pathname}?${query}` : pathname);
  };

  const handleLogin = () => {
    if (user) {
      signOut(auth).catch((error) => console.error("ByPen: تعذر تسجيل الخروج", error));
      return;
    }
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider).catch((error) => {
      console.error("ByPen: تعذر تسجيل الدخول", error);
    });
  };

  return (
    <header className="site-header">
      <div className="site-header__bar">
        <Link to="/" className="brand" aria-label="ByPen، الصفحة الرئيسية">
          <span className="brand__mark" aria-hidden="true" />
          <span className="brand__name">bypen</span>
        </Link>

        <nav className="site-nav" aria-label="الأقسام">
          {SECTIONS.map((section) => {
            const active = pathname.toLowerCase().startsWith(section.path);
            return (
              <Link
                key={section.key}
                to={section.path}
                className={`site-nav__link${active ? " is-active" : ""}`}
              >
                {section.label}
              </Link>
            );
          })}
        </nav>

        <form className="site-search" role="search" onSubmit={handleSubmit}>
          <input
            type="search"
            className="site-search__input"
            placeholder="ابحث عن مقال أو رواية…"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            aria-label="بحث في ByPen"
          />
          {searchTerm ? (
            <button type="button" className="site-search__clear" onClick={handleClear} aria-label="مسح البحث">
              ×
            </button>
          ) : null}
          <button type="submit" className="site-search__go" aria-label="بحث">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 16 16" fill="currentColor">
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85zm-5.242.656a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11z" />
            </svg>
          </button>
        </form>

        <button type="button" className="login-button" onClick={handleLogin}>
          {user && user.photoURL ? (
            <img src={user.photoURL} alt="" className="login-button__avatar" referrerPolicy="no-referrer" />
          ) : (
            <img src={google} alt="" className="login-button__icon" />
          )}
          <span className="login-button__label">
            {user ? user.displayName || "حسابي" : "تسجيل الدخول"}
          </span>
        </button>
      </div>
    </header>
  );
};

export default Top;
