import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Top from "./top.jsx";
import Footer from "./footer.jsx";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";
import { OG_IMAGE, absolute } from "../seo.js";
import RelatedTools from "./relatedTools.jsx";

// مشغّل كود في المتصفح: ثلاث لوحات (HTML وCSS وJS) ومعاينة حقيقية.
// المعاينة تُبنى عند الضغط على "شغّل" لا مع كل حرف، حتى لا تقفز الصفحة وأنت تكتب.
const STORE_KEY = "bypen.playground.v1";

const SAMPLE = {
  html: '<h1>أهلًا بك</h1>\n<p>هذه صفحة تجريبية. عدّل الكود ثم اضغط شغّل.</p>\n<button id="count">اضغطني</button>',
  css: "body {\n  font-family: system-ui, sans-serif;\n  padding: 18px;\n  line-height: 1.9;\n}\n\nh1 {\n  color: #274b8f;\n  margin: 0 0 8px;\n}\n\nbutton {\n  padding: 8px 16px;\n  border: 0;\n  border-radius: 999px;\n  background: #274b8f;\n  color: #fff;\n  font-size: 15px;\n  cursor: pointer;\n}",
  js: 'let presses = 0;\nconst button = document.getElementById("count");\n\nbutton.addEventListener("click", () => {\n  presses += 1;\n  button.textContent = "عدد الضغطات: " + presses;\n});',
};

// أي نص يحتوي </script> ينهي وسم السكربت داخل المعاينة، فنكسره بلا تغيير ظاهر.
const safe = (text) => String(text || "").replace(/<\/script/gi, "<\\/script");

const buildDoc = ({ html, css, js }) => `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>${safe(css)}</style>
</head>
<body>
${html}
<script>
try {
  ${safe(js)}
} catch (error) {
  const box = document.createElement("pre");
  box.style.color = "#c0392b";
  box.style.whiteSpace = "pre-wrap";
  box.textContent = "خطأ: " + error.message;
  document.body.appendChild(box);
}
</script>
</body>
</html>`;

const readDraft = () => {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed && typeof parsed === "object" && typeof parsed.html === "string") {
      return { html: parsed.html, css: parsed.css || "", js: parsed.js || "" };
    }
  } catch (error) {
    /* التخزين قد يكون معطلاً */
  }
  return SAMPLE;
};

const PlaygroundPage = () => {
  const { lang } = usePrefs();
  const [draft, setDraft] = useState(readDraft);
  const [doc, setDoc] = useState(() => buildDoc(readDraft()));
  const [saved, setSaved] = useState(false);
  const timer = useRef(null);

  // الحفظ التلقائي على الجهاز: لا حساب ولا خادم، والكود يبقى بعد إغلاق الصفحة.
  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      try {
        window.localStorage.setItem(STORE_KEY, JSON.stringify(draft));
        setSaved(true);
      } catch (error) {
        setSaved(false);
      }
    }, 600);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [draft]);

  useEffect(() => {
    const onKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
        event.preventDefault();
        setDoc(buildDoc(draft));
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [draft]);

  const fields = useMemo(
    () => [
      { key: "html", label: t(lang, "playgroundHtml"), rows: 8 },
      { key: "css", label: t(lang, "playgroundCss"), rows: 8 },
      { key: "js", label: t(lang, "playgroundJs"), rows: 8 },
    ],
    [lang]
  );

  const run = () => setDoc(buildDoc(draft));

  const reset = () => {
    setDraft(SAMPLE);
    setDoc(buildDoc(SAMPLE));
  };

  return (
    <>
      <Helmet>
        <title>{`${t(lang, "playgroundTitle")} | ByPen`}</title>
        <meta name="description" content={t(lang, "playgroundSub")} />
        <link rel="canonical" href="https://bypen.vercel.app/tools/playground" />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:url" content={absolute("/tools/playground")} />
        <meta property="og:type" content="website" />
      </Helmet>
      <Top />
      <main className="learnwrap">
        <nav className="course-crumbs">
          <Link to="/tools">{t(lang, "toolsTitle")}</Link>
          <span aria-hidden="true">/</span>
          <span className="course-crumbs__current">{t(lang, "playgroundTitle")}</span>
        </nav>

        <header className="feed__head">
          <div>
            <p className="feed__eyebrow">{t(lang, "toolsEyebrow")}</p>
            <h1 className="feed__title">{t(lang, "playgroundTitle")}</h1>
            <p className="feed__sub">{t(lang, "playgroundSub")}</p>
          </div>
        </header>

        <div className="play">
          <div className="play__editors">
            {fields.map((field) => (
              <label className="play__field" key={field.key}>
                <span className="play__label" dir="ltr">{field.label}</span>
                <textarea
                  className="play__input"
                  dir="ltr"
                  spellCheck="false"
                  rows={field.rows}
                  value={draft[field.key]}
                  onChange={(event) =>
                    setDraft((current) => ({ ...current, [field.key]: event.target.value }))
                  }
                />
              </label>
            ))}
          </div>

          <div className="play__bar">
            <button type="button" className="play__run" onClick={run}>
              {t(lang, "playgroundRun")}
            </button>
            <button type="button" className="play__reset" onClick={reset}>
              {t(lang, "playgroundReset")}
            </button>
            <span className="play__saved">{saved ? t(lang, "playgroundSaved") : ""}</span>
          </div>

          <div className="play__preview-wrap">
            <span className="play__label">{t(lang, "playgroundPreview")}</span>
            <iframe
              className="play__preview"
              title={t(lang, "playgroundPreview")}
              sandbox="allow-scripts allow-modals allow-forms allow-popups"
              srcDoc={doc}
            />
          </div>
        </div>

        <RelatedTools current="/tools/playground" lang={lang} label={t(lang, "toolsTitle")} />

        <p className="course-note">{t(lang, "playgroundNote")}</p>
      </main>
      <Footer />
    </>
  );
};

export default PlaygroundPage;
