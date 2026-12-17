import React, { useEffect, useState } from "react";
import quotes from "../wisdom/wisdoms1.json";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";

// لوحة الاقتباس في أعلى الصفحة الرئيسية: خلفية متدرجة ثابتة (لا تعتمد على صورة
// قد لا تكون جاهزة) واقتباس يتغير كل خمس دقائق.
export default function QuoteSlider() {
  const { lang } = usePrefs();
  const [index, setIndex] = useState(() =>
    quotes.length ? Math.floor(Math.random() * quotes.length) : 0
  );

  useEffect(() => {
    if (quotes.length < 2) return undefined;
    const interval = setInterval(() => {
      setIndex((current) => {
        let next = current;
        while (next === current) next = Math.floor(Math.random() * quotes.length);
        return next;
      });
    }, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const current = quotes[index] || { quote: "", author: "" };

  return (
    <section className="hero" aria-label="حكمة اليوم">
      <div className="hero__content">
        <p className="hero__eyebrow">{t(lang, "quote")}</p>
        <blockquote className="hero__quote" dir="rtl">
          «{current.quote}»
        </blockquote>
        {current.author ? <p className="hero__author">— {current.author}</p> : null}
      </div>
    </section>
  );
}
