import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Top from "./top.jsx";
import Footer from "./footer.jsx";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";
import { OG_IMAGE, absolute } from "../seo.js";
import { TRACKS, trackMinutes, label } from "../learn/index.js";
import { t as toolText } from "../tools/strings.js";
import AGE from "../tools/ageStrings.js";
import HIJRI from "../tools/hijriStrings.js";
import GPA from "../tools/gpaStrings.js";
import TAFQEET from "../tools/tafqeetStrings.js";

// صفحة الأدوات: مدخل واحد لكل ما يمكن استخدامه بلا قراءة درس أولًا.
const ToolsPage = () => {
  const { lang } = usePrefs();
  const chapters = TRACKS.reduce((sum, track) => sum + track.chapters.length, 0);

  const age = AGE[lang] || AGE.ar;
  const hijri = HIJRI[lang] || HIJRI.ar;
  const gpa = GPA[lang] || GPA.ar;
  const taf = TAFQEET[lang] || TAFQEET.ar;

  const tools = [
    {
      to: "/tools/age",
      title: age.title,
      text: age.sub,
      cta: t(lang, "toolsOpen"),
    },
    {
      to: "/tools/hijri",
      title: hijri.title,
      text: hijri.sub,
      cta: t(lang, "toolsOpen"),
    },
    {
      to: "/tools/gpa",
      title: gpa.title,
      text: gpa.sub,
      cta: t(lang, "toolsOpen"),
    },
    {
      to: "/tools/tafqeet",
      title: taf.title,
      text: taf.sub,
      cta: t(lang, "toolsOpen"),
    },
    {
      to: "/tools/cv",
      title: toolText(lang, "cvTitle"),
      text: toolText(lang, "cvSub"),
      cta: t(lang, "toolsOpen"),
    },
    {
      to: "/tools/portfolio",
      title: toolText(lang, "portfolioTitle"),
      text: toolText(lang, "portfolioSub"),
      cta: t(lang, "toolsOpen"),
    },
    {
      to: "/tools/playground",
      title: t(lang, "playgroundTitle"),
      text: t(lang, "playgroundSub"),
      cta: t(lang, "toolsOpen"),
    },
    {
      to: "/search",
      title: t(lang, "searchTitle"),
      text: t(lang, "searchSub"),
      cta: t(lang, "toolsOpen"),
    },
    {
      to: "/cheatsheets",
      title: t(lang, "allCheatsheets"),
      text: t(lang, "cheatsheetSub"),
      cta: t(lang, "toolsOpen"),
    },
    {
      to: "/explain",
      title: t(lang, "explainNav"),
      text: t(lang, "explainSub"),
      cta: t(lang, "toolsOpen"),
    },
  ];

  return (
    <>
      <Helmet>
        <title>{`${t(lang, "toolsTitle")} | ByPen`}</title>
        <meta name="description" content={t(lang, "toolsSub")} />
        <link rel="canonical" href="https://bypen.vercel.app/tools" />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:url" content={absolute("/tools")} />
        <meta property="og:type" content="website" />
      </Helmet>
      <Top />
      <main className="learnwrap">
        <header className="feed__head">
          <div>
            <p className="feed__eyebrow">{t(lang, "toolsEyebrow")}</p>
            <h1 className="feed__title">{t(lang, "toolsTitle")}</h1>
            <p className="feed__sub">{t(lang, "toolsSub")}</p>
          </div>
        </header>

        <div className="tools-grid">
          {tools.map((tool) => (
            <Link className="card tool-card" to={tool.to} key={tool.to}>
              <h2 className="tool-card__title">{tool.title}</h2>
              <p className="tool-card__text">{tool.text}</p>
              <span className="tool-card__cta">{tool.cta}</span>
            </Link>
          ))}
        </div>

        <section className="lesson-list-wrap">
          <div className="lesson-list__head">
            <h2 className="lesson-list__title">{t(lang, "toolsQuizTitle")}</h2>
            <span className="lesson-list__meta">
              {t(lang, "toolsQuizMeta", chapters)}
            </span>
          </div>
          <ol className="lesson-list">
            {TRACKS.map((track) => (
              <li key={track.id}>
                <Link className="lesson-list__item" to={`/learn/${track.id}`}>
                  <span className="lesson-list__num">{track.chapters.length}</span>
                  <span className="lesson-list__body">
                    <span className="lesson-list__name">{label(track.title, lang)}</span>
                    <span className="lesson-list__meta">
                      {t(lang, "courseMinutes", trackMinutes(track))} · {t(lang, "toolsQuizTrack")}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <p className="course-note">{t(lang, "toolsNote")}</p>
      </main>
      <Footer />
    </>
  );
};

export default ToolsPage;
