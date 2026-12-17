import React, { useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Top from "./top.jsx";
import Footer from "./footer.jsx";
import Blocks from "./lessonBlocks.jsx";
import CodeExample from "./codeExample.jsx";
import CodeBlock from "./codeBlock.jsx";
import ChapterQuiz from "./chapterQuiz.jsx";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";
import { quizFor } from "../learn/quizzes.js";
import { TRACKS, trackById, chapterById, label, trackMinutes } from "../learn/index.js";
import { OG_IMAGE, absolute, breadcrumbList, courseLd, learningResourceLd, ld } from "../seo.js";

const PROGRESS_KEY = "bypen.learn";

const readProgress = () => {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (error) {
    return {};
  }
};

const saveProgress = (value) => {
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(value));
  } catch (error) {
    /* التخزين قد يكون معطلاً */
  }
};

const doneIn = (progress, trackId) => {
  const list = progress[trackId];
  return Array.isArray(list) ? list : [];
};

const ProgressBar = ({ done, total }) => (
  <div className="course-progress">
    <div className="course-progress__bar">
      <span className="course-progress__fill" style={{ width: `${total ? Math.round((done / total) * 100) : 0}%` }} />
    </div>
  </div>
);

// فهرس الدرس: أقسام الفصل نفسه، ثم كل فصول المسار مع تمييز الحالي.
// على الحاسب يظهر جانبيًا ثابتًا، وعلى الهاتف يظهر كسطر قابل للفتح أعلى الدرس.
const LessonToc = ({ track, chapter, lang, hasQuiz }) => {
  const sections = [
    { id: "lesson-top", label: t(lang, "tocOverview") },
    chapter.example ? { id: "example", label: t(lang, "example") } : null,
    chapter.exercise ? { id: "exercise", label: t(lang, "exercise") } : null,
    hasQuiz ? { id: "quiz", label: t(lang, "quiz") } : null,
  ].filter(Boolean);

  const body = (
    <div className="lesson-toc__body">
      <p className="lesson-toc__label">{t(lang, "tocSections")}</p>
      <ul className="lesson-toc__sections">
        {sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`}>{section.label}</a>
          </li>
        ))}
      </ul>
      <p className="lesson-toc__label">{t(lang, "tocChapters")}</p>
      <ol className="lesson-toc__chapters">
        {track.chapters.map((entry, position) => {
          const current = entry.id === chapter.id;
          return (
            <li key={entry.id}>
              <Link
                className={`lesson-toc__chapter${current ? " is-current" : ""}`}
                to={`/learn/${track.id}/${entry.id}`}
                aria-current={current ? "page" : undefined}
              >
                <span className="lesson-toc__num">{position + 1}</span>
                <span className="lesson-toc__name">{label(entry.title, lang)}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );

  return (
    <>
      <details className="lesson-toc lesson-toc--inline">
        <summary className="lesson-toc__summary">{t(lang, "tocTitle")}</summary>
        {body}
      </details>
      <aside className="lesson-toc lesson-toc--side" aria-label={t(lang, "tocTitle")}>
        {body}
      </aside>
    </>
  );
};

export const LearnIndex = () => {
  const { lang } = usePrefs();
  const [progress] = useState(readProgress);

  return (
    <>
      <Helmet>
        <title>{`${t(lang, "learnTitle")} | ByPen`}</title>
        <meta name="description" content={t(lang, "learnSub")} />
        <link rel="canonical" href="https://bypen.vercel.app/learn" />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:url" content={absolute("/learn")} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {ld(
            breadcrumbList([
              { name: "ByPen", path: "/" },
              { name: t(lang, "learnTitle"), path: "/learn" },
            ])
          )}
        </script>
      </Helmet>
      <Top />
      <main className="learnwrap">
        <header className="feed__head">
          <div>
            <p className="feed__eyebrow">{t(lang, "learnEyebrow")}</p>
            <h1 className="feed__title">{t(lang, "learnTitle")}</h1>
            <p className="feed__sub">{t(lang, "learnSub")}</p>
          </div>
          <Link className="learn-cta" to="/cheatsheets">
            {t(lang, "allCheatsheets")}
          </Link>
        </header>

        <div className="courses-grid">
          {TRACKS.map((track) => {
            const done = doneIn(progress, track.id).length;
            return (
              <Link className="card course-card" to={`/learn/${track.id}`} key={track.id}>
                <div className="course-card__body">
                  <p className="course-card__level">{t(lang, "trackLabel")}</p>
                  <h2 className="course-card__title">{label(track.title, lang)}</h2>
                  <p className="course-card__summary">{label(track.subtitle, lang)}</p>
                  <p className="course-card__meta">
                    {t(lang, "trackChapters", track.chapters.length)} · {t(lang, "courseMinutes", trackMinutes(track))}
                  </p>
                  {done ? (
                    <div className="course-card__progress">
                      <ProgressBar done={done} total={track.chapters.length} />
                      <span className="course-card__count">
                        {t(lang, "courseProgress", done, track.chapters.length)}
                      </span>
                    </div>
                  ) : null}
                </div>
              </Link>
            );
          })}
        </div>

        <p className="course-note">{t(lang, "learnNote")}</p>
      </main>
      <Footer />
    </>
  );
};

export const TrackPage = () => {
  const { lang } = usePrefs();
  const { trackId } = useParams();
  const track = trackById(trackId);
  const [progress] = useState(readProgress);

  if (!track) {
    return (
      <>
        <Top />
        <main className="learnwrap">
          <div className="empty">
            <p className="empty__title">{t(lang, "trackMissing")}</p>
            <Link className="empty__link" to="/learn">
              {t(lang, "learnTitle")}
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const done = doneIn(progress, track.id).filter((id) => track.chapters.some((c) => c.id === id));

  return (
    <>
      <Helmet>
        <title>{`${label(track.title, lang)} · ${t(lang, "learnTitle")} | ByPen`}</title>
        <meta name="description" content={label(track.summary, lang)} />
        <link rel="canonical" href={`https://bypen.vercel.app/learn/${track.id}`} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:url" content={absolute(`/learn/${track.id}`)} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {ld(
            courseLd({
              name: label(track.title, "ar"),
              description: label(track.summary, "ar"),
              path: `/learn/${track.id}`,
              minutes: trackMinutes(track),
              chapters: track.chapters.map((chapter) => ({
                name: label(chapter.title, "ar"),
                path: `/learn/${track.id}/${chapter.id}`,
              })),
            })
          )}
        </script>
        <script type="application/ld+json">
          {ld(
            breadcrumbList([
              { name: "ByPen", path: "/" },
              { name: t(lang, "learnTitle"), path: "/learn" },
              { name: label(track.title, "ar"), path: `/learn/${track.id}` },
            ])
          )}
        </script>
      </Helmet>
      <Top />
      <main className="learnwrap">
        <nav className="course-crumbs">
          <Link to="/learn">{t(lang, "learnTitle")}</Link>
          <span aria-hidden="true">/</span>
          <span className="course-crumbs__current">{label(track.title, lang)}</span>
        </nav>

        <header className="course-head">
          <p className="feed__eyebrow">{label(track.subtitle, lang)}</p>
          <h1 className="feed__title">{label(track.title, lang)}</h1>
          <p className="course-head__summary">{label(track.summary, lang)}</p>
          <div className="course-head__progress">
            <ProgressBar done={done.length} total={track.chapters.length} />
            <span className="course-head__count">
              {t(lang, "courseProgress", done.length, track.chapters.length)}
            </span>
            <Link className="learn-cta learn-cta--small" to={`/learn/${track.id}/cheatsheet`}>
              {t(lang, "cheatsheet")}
            </Link>
          </div>
        </header>

        <section className="lesson-list-wrap">
          <div className="lesson-list__head">
            <h2 className="lesson-list__title">{t(lang, "trackContents")}</h2>
          </div>
          <ol className="lesson-list">
            {track.chapters.map((chapter, index) => (
              <li key={chapter.id}>
                <Link
                  className={`lesson-list__item${done.includes(chapter.id) ? " is-done" : ""}`}
                  to={`/learn/${track.id}/${chapter.id}`}
                >
                  <span className="lesson-list__num">{done.includes(chapter.id) ? "✓" : index + 1}</span>
                  <span className="lesson-list__body">
                    <span className="lesson-list__name">{label(chapter.title, lang)}</span>
                    <span className="lesson-list__meta">{t(lang, "courseMinutes", chapter.minutes)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <Footer />
    </>
  );
};

export const ChapterPage = () => {
  const { lang } = usePrefs();
  const { trackId, chapterId } = useParams();
  const track = trackById(trackId);
  const chapter = chapterById(track, chapterId);
  const [progress, setProgress] = useState(readProgress);

  if (!track || !chapter) {
    return (
      <>
        <Top />
        <main className="learnwrap">
          <div className="empty">
            <p className="empty__title">{t(lang, "chapterMissing")}</p>
            <Link className="empty__link" to={`/learn/${trackId || ""}`}>
              {t(lang, "learnTitle")}
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const index = track.chapters.findIndex((entry) => entry.id === chapter.id);
  const previous = index > 0 ? track.chapters[index - 1] : null;
  const next = index < track.chapters.length - 1 ? track.chapters[index + 1] : null;
  const done = doneIn(progress, track.id);
  const hasQuiz = quizFor(track.id, chapter.id).length > 0;

  const markDone = () => {
    if (done.includes(chapter.id)) return;
    const current = readProgress();
    saveProgress({ ...current, [track.id]: [...doneIn(current, track.id), chapter.id] });
    setProgress(readProgress());
  };

  return (
    <>
      <Helmet>
        <title>{`${label(chapter.title, lang)} · ${label(track.title, lang)} | ByPen`}</title>
        <meta name="description" content={label(chapter.title, lang)} />
        <link rel="canonical" href={`https://bypen.vercel.app/learn/${track.id}/${chapter.id}`} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:url" content={absolute(`/learn/${track.id}/${chapter.id}`)} />
        <meta property="og:type" content="article" />
        <script type="application/ld+json">
          {ld(
            learningResourceLd({
              name: label(chapter.title, "ar"),
              description: `${label(chapter.title, "ar")} — ${label(track.title, "ar")}`,
              path: `/learn/${track.id}/${chapter.id}`,
              minutes: chapter.minutes,
            })
          )}
        </script>
        <script type="application/ld+json">
          {ld(
            breadcrumbList([
              { name: "ByPen", path: "/" },
              { name: t(lang, "learnTitle"), path: "/learn" },
              { name: label(track.title, "ar"), path: `/learn/${track.id}` },
              { name: label(chapter.title, "ar"), path: `/learn/${track.id}/${chapter.id}` },
            ])
          )}
        </script>
      </Helmet>
      <Top />
      <main className="learnwrap">
        <nav className="course-crumbs">
          <Link to="/learn">{t(lang, "learnTitle")}</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/learn/${track.id}`}>{label(track.title, lang)}</Link>
          <span aria-hidden="true">/</span>
          <span className="course-crumbs__current">{label(chapter.title, lang)}</span>
        </nav>

        <div className="lesson-layout">
          <article className="lesson" id="lesson-top">
          <p className="feed__eyebrow">
            {label(track.title, lang)} · {t(lang, "chapterOf", index + 1, track.chapters.length)}
          </p>
          <h1 className="lesson__title">{label(chapter.title, lang)}</h1>
          <p className="lesson__meta">{t(lang, "courseMinutes", chapter.minutes)}</p>

          <Blocks blocks={chapter.blocks} dir="rtl" lang="ar" />

          {chapter.example ? (
            <div id="example">
              <CodeExample
                code={chapter.example.code}
                note={chapter.example.note}
                kind={chapter.example.kind || track.exampleKind}
                output={chapter.example.output}
              />
            </div>
          ) : null}

          {chapter.exercise ? (
            <section className="chapter__block" id="exercise">
              <div className="chapter__block-head">
                <h3 className="chapter__label">{t(lang, "exercise")}</h3>
              </div>
              <p className="lesson__p">{chapter.exercise.task}</p>
              <details className="lesson__answers">
                <summary>{t(lang, "showAnswer")}</summary>
                <CodeBlock>{chapter.exercise.answer}</CodeBlock>
              </details>
            </section>
          ) : null}

          <ChapterQuiz trackId={track.id} chapterId={chapter.id} />

          <div className="lesson__done">
            {done.includes(chapter.id) ? <span className="lesson__badge">{t(lang, "chapterDone")}</span> : null}
            <button type="button" className="lesson__button" onClick={markDone}>
              {done.includes(chapter.id) ? t(lang, "chapterDoneAgain") : t(lang, "chapterMarkDone")}
            </button>
          </div>

          <nav className={`lesson__nav${previous ? "" : " lesson__nav--single"}`}>
            {previous ? (
              <Link className="lesson__nav-link" to={`/learn/${track.id}/${previous.id}`}>
                <span className="lesson__nav-dir">{t(lang, "previous")}</span>
                <span className="lesson__nav-title">{label(previous.title, lang)}</span>
              </Link>
            ) : null}
            {next ? (
              <Link className="lesson__nav-link lesson__nav-link--next" to={`/learn/${track.id}/${next.id}`}>
                <span className="lesson__nav-dir">{t(lang, "next")}</span>
                <span className="lesson__nav-title">{label(next.title, lang)}</span>
              </Link>
            ) : (
              <Link className="lesson__nav-link lesson__nav-link--next" to={`/learn/${track.id}/cheatsheet`}>
                <span className="lesson__nav-dir">{t(lang, "cheatsheet")}</span>
                <span className="lesson__nav-title">{label(track.title, lang)}</span>
              </Link>
            )}
          </nav>
          </article>

          <LessonToc track={track} chapter={chapter} lang={lang} hasQuiz={hasQuiz} />
        </div>
      </main>
      <Footer />
    </>
  );
};

export const CheatsheetPage = () => {
  const { lang } = usePrefs();
  const { trackId } = useParams();
  const track = trackId ? trackById(trackId) : null;
  const sheetRef = useRef(null);

  const tracks = track ? [track] : TRACKS;
  const title = track ? `${t(lang, "cheatsheet")} · ${label(track.title, lang)}` : t(lang, "allCheatsheets");
  // ملف PDF جاهز يولّده البناء من نفس بيانات الشيتات، فالنقر يحمّل ملفًا حقيقيًا بدل توليده في المتصفح.
  const pdfName = `${track ? track.id : "all"}${lang === "en" ? "-en" : ""}`;
  const pdfHref = `/cheatsheets/${pdfName}.pdf`;

  return (
    <>
      <Helmet>
        <title>{`${title} | ByPen`}</title>
        <meta name="description" content={t(lang, "cheatsheetSub")} />
        <link rel="canonical" href={`https://bypen.vercel.app${track ? `/learn/${track.id}/cheatsheet` : "/cheatsheets"}`} />
      </Helmet>
      <Top />
      <main className="learnwrap">
        <nav className="course-crumbs">
          <Link to="/learn">{t(lang, "learnTitle")}</Link>
          <span aria-hidden="true">/</span>
          <span className="course-crumbs__current">{title}</span>
        </nav>

        <header className="feed__head">
          <div>
            <p className="feed__eyebrow">{t(lang, "cheatsheetEyebrow")}</p>
            <h1 className="feed__title">{title}</h1>
            <p className="feed__sub">{t(lang, "cheatsheetSub")}</p>
          </div>
          <div className="cheatsheet__actions">
            <a className="learn-cta" href={pdfHref} download={`bypen-cheatsheet-${pdfName}.pdf`}>
              {t(lang, "downloadPdf")}
            </a>
            {!track ? null : (
              <Link className="learn-cta learn-cta--ghost" to="/cheatsheets">
                {t(lang, "allCheatsheets")}
              </Link>
            )}
          </div>
        </header>

        <div className="cheatsheet" ref={sheetRef} dir="rtl" lang="ar">
          <div className="cheatsheet__head">
            <span className="cheatsheet__brand">bypen</span>
            <span className="cheatsheet__title">{title}</span>
          </div>
          {tracks.map((entry) => (
            <section className="cheatsheet__track" key={entry.id}>
              {track ? null : <h2 className="cheatsheet__track-title">{label(entry.title, lang)}</h2>}
              {entry.cheatsheet.map((group) => (
                <section className="cheatsheet__group" key={`${entry.id}-${label(group.group, "en")}`}>
                  <h3 className="cheatsheet__group-title">{label(group.group, lang)}</h3>
                  <ul className="cheatsheet__items">
                    {group.items.map((item) => (
                      <li className="cheatsheet__item" key={item.code}>
                        <code className="cheatsheet__code" dir="ltr">{item.code}</code>
                        <span className="cheatsheet__note">{label(item.note, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
};
