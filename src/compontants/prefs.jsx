import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

// تفضيلات الزائر: اللغة والمظهر. تُحفظ في المتصفح، والمظهر يتبع النظام أول مرة.
const PrefsContext = createContext(null);

const LANG_KEY = "bypen.lang";
const THEME_KEY = "bypen.theme";

const read = (key, fallback) => {
  try {
    return window.localStorage.getItem(key) || fallback;
  } catch (error) {
    return fallback;
  }
};

const systemTheme = () => {
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch (error) {
    return "light";
  }
};

export const PrefsProvider = ({ children }) => {
  const [lang, setLang] = useState(() => (read(LANG_KEY, "ar") === "en" ? "en" : "ar"));
  const [theme, setTheme] = useState(() => {
    const saved = read(THEME_KEY, "");
    return saved === "dark" || saved === "light" ? saved : systemTheme();
  });

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    // شريط النظام في الهاتف يأخذ لون الخلفية نفسه، فلا يظهر شريط أبيض فوق صفحة سوداء.
    const meta = document.getElementById("theme-color");
    if (meta) meta.setAttribute("content", theme === "dark" ? "#08080a" : "#f7f5f1");
    try {
      window.localStorage.setItem(LANG_KEY, lang);
      window.localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      /* التخزين قد يكون معطلاً، التفضيل يبقى في الجلسة */
    }
  }, [lang, theme]);

  const value = useMemo(
    () => ({
      lang,
      theme,
      dir: lang === "ar" ? "rtl" : "ltr",
      setLang,
      setTheme,
      toggleLang: () => setLang((current) => (current === "ar" ? "en" : "ar")),
      toggleTheme: () => setTheme((current) => (current === "dark" ? "light" : "dark")),
    }),
    [lang, theme]
  );

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
};

export const usePrefs = () => useContext(PrefsContext);
