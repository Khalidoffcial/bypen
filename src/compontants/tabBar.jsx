import React from "react";
import { Link, useLocation } from "react-router-dom";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";

// شريط التنقل السفلي للهاتف وحده: أربعة أماكن تكفي للوصول إلى كل الموقع.
// على الحاسب يختفي تمامًا وتبقى ترويسة الموقع كما هي.
const ICONS = {
  home: (
    <>
      <path d="M3.4 10.6 12 3.4l8.6 7.2" />
      <path d="M5.8 9.6V20.4h12.4V9.6" />
      <path d="M9.8 20.4v-5.6h4.4v5.6" />
    </>
  ),
  learn: (
    <>
      <path d="M4 5.2c2.6-.9 5.2-.9 7.8 0v14c-2.6-.9-5.2-.9-7.8 0z" />
      <path d="M20 5.2c-2.6-.9-5.2-.9-7.8 0v14c2.6-.9 5.2-.9 7.8 0z" />
    </>
  ),
  reference: (
    <>
      <rect x="3.6" y="4.2" width="16.8" height="15.6" rx="2.6" />
      <path d="M3.6 9.4h16.8M9 9.4v10.4" />
    </>
  ),
  tools: (
    <>
      <path d="M14.7 6.3a3.9 3.9 0 0 1 5.1 5.1l-8.3 8.3-3.6.7.7-3.6z" />
      <path d="M4.2 4.2l3.2 3.2M3.2 8.4l3.6-3.6" />
    </>
  ),
};

const TABS = [
  { key: "tabHome", to: "/", icon: "home", isActive: (path) => path === "/" },
  {
    key: "tabLearn",
    to: "/learn",
    icon: "learn",
    isActive: (path) =>
      path.startsWith("/learn") ||
      path.startsWith("/courses") ||
      path.startsWith("/guides") ||
      path.startsWith("/stream"),
  },
  {
    key: "tabReference",
    to: "/cheatsheets",
    icon: "reference",
    isActive: (path) => path.startsWith("/cheatsheets"),
  },
  {
    key: "tabTools",
    to: "/tools",
    icon: "tools",
    isActive: (path) =>
      path.startsWith("/tools") || path.startsWith("/explain") || path.startsWith("/search"),
  },
];

const TabBar = () => {
  const { lang } = usePrefs();
  const { pathname } = useLocation();
  const path = (pathname || "/").toLowerCase();

  return (
    <nav className="tabbar" aria-label={t(lang, "tabBarLabel")}>
      {TABS.map((tab) => {
        const active = tab.isActive(path);
        return (
          <Link
            key={tab.key}
            to={tab.to}
            className={`tabbar__item${active ? " is-active" : ""}`}
            aria-current={active ? "page" : undefined}
          >
            <svg
              className="tabbar__icon"
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {ICONS[tab.icon]}
            </svg>
            <span className="tabbar__label">{t(lang, tab.key)}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export default TabBar;
