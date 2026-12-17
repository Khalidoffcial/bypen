import React, { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Top from "./top.jsx";
import Footer from "./footer.jsx";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";
import { COURSES, courseById, lessonById, courseMinutes, label } from "./courseData.js";

// تقدّم الزائر يُحفظ في متصفحه فقط، ولا يُرسل إلى أي مكان.
const STORAGE_KEY = "bypen.courses.progress";

const readProgress = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (error) {
    return {};
  }
};

const writeProgress = (value) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch (error) {
    /* التخزين قد يكون معطلاً، والتقدم يبقى في الجلسة */
  }
};

const courseState = (progress, courseId) => {
  const entry = progress[courseId] || {};
  return {
    done: Array.isArray(entry.done) ? entry.done : [],
    last: typeof entry.last === "string" ? entry.last : "",
  };
};

const ProgressBar = ({ done, total }) => {
  const percent = total ? Math.round((done / total) * 100) : 0;
  return (
    <div className="course-progress" role="group">
      <div className="course-progress__bar">
        <span className="course-progress__fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
};

const Blocks = ({ blocks, dir, lang }) => (
  <div className="lesson__body" dir={dir} lang={lang}>
    {blocks.map((block, index) => {
      const key = `${block.kind}-${index}`;
      if (block.kind === "h") return <h3 className="lesson__h" key={key}>{block.text}</h3>;
      if (block.kind === "p") return <p className="lesson__p" key={key}>{block.text}</p>;
      if (block.kind === "code") return <pre className="lesson__code" dir="ltr" key={key}>{block.text}</pre>;
      if (block.kind === "list")
        return (
          <ul className="lesson__list" key={key}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        );
      if (block.kind === "pairs")
        return (
          <ul className="lesson__pairs" key={key}>
            {block.items.map((pair) => (
              <li className="lesson__pair" key={pair.en}>
                <span className="lesson__pair-en" dir="ltr" lang="en">{pair.en}</span>
                <span className="lesson__pair-ar" dir="rtl" lang="ar">{pair.ar}</span>
              </li>
            ))}
          </ul>
        );
      if (block.kind === "exercise")
        return (
          <ol className="lesson__exercise" key={key}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        );
      if (block.kind === "answers")
        return (
          <details className="lesson__answers" key={key}>
            <summary>{t(lang, "showAnswers")}</summary>
            <ul>
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </details>
        );
      if (block.kind === "tip") return <p className="lesson__tip" key={key}>{block.text}</p>;
      return null;
    })}
  </div>
);

const CourseCard = ({ course, lang, progress }) => {
  const state = courseState(progress, course.id);
  const total = course.lessons.length;
  const done = state.done.filter((id) => course.lessons.some((lesson) => lesson.id === id)).length;

  return (
    <Link className="card course-card" to={`/courses/${course.id}`}>
      <div className="course-card__body">
        <p className="course-card__level">{label(course.level, lang)}</p>
        <h2 className="course-card__title" dir={course.lang === "ar" ? "rtl" : "ltr"} lang={course.lang}>
          {label(course.title, lang)}
        </h2>
        <p className="course-card__summary" dir={course.lang === "ar" ? "rtl" : "ltr"} lang={course.lang}>
          {label(course.summary, lang)}
        </p>
        <p className="course-card__meta">
          {t(lang, "courseLessons", total)} · {t(lang, "courseMinutes", courseMinutes(course))}
        </p>
        {done ? (
          <div className="course-card__progress">
            <ProgressBar done={done} total={total} />
            <span className="course-card__count">{t(lang, "courseProgress", done, total)}</span>
          </div>
        ) : null}
      </div>
    </Link>
  );
};

export const CoursesTeaser = () => {
  const { lang } = usePrefs();
  const [progress] = useState(readProgress);

  return (
    <section className="panel panel--courses" aria-labelledby="courses-teaser-title">
      <div className="panel__head">
        <div>
          <p className="panel__eyebrow">{t(lang, "coursesEyebrow")}</p>
          <h2 className="panel__title" id="courses-teaser-title">
            {t(lang, "coursesTitle")}
          </h2>
        </div>
        <Link className="panel__more" to="/courses">
          {t(lang, "coursesAll")}
        </Link>
      </div>
      <div className="courses-grid courses-grid--teaser">
        {COURSES.map((course) => (
          <CourseCard key={course.id} course={course} lang={lang} progress={progress} />
        ))}
      </div>
    </section>
  );
};

export const CoursesIndex = () => {
  const { lang } = usePrefs();
  const [progress] = useState(readProgress);

  return (
    <>
      <Helmet>
        <title>{`${t(lang, "coursesTitle")} | ByPen`}</title>
        <meta name="description" content={t(lang, "coursesSub")} />
        <link rel="canonical" href="https://bypen.vercel.app/courses" />
      </Helmet>
      <Top />
      <main className="coursewrap">
        <header className="feed__head">
          <div>
            <p className="feed__eyebrow">{t(lang, "coursesEyebrow")}</p>
            <h1 className="feed__title">{t(lang, "coursesTitle")}</h1>
            <p className="feed__sub">{t(lang, "coursesSub")}</p>
          </div>
        </header>
        <div className="courses-grid">
          {COURSES.map((course) => (
            <CourseCard key={course.id} course={course} lang={lang} progress={progress} />
          ))}
        </div>
        <p className="course-note">{t(lang, "coursesNote")}</p>
      </main>
      <Footer />
    </>
  );
};

export const CoursePage = () => {
  const { lang } = usePrefs();
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const course = courseById(courseId);
  const [progress, setProgress] = useState(readProgress);

  const lesson = course ? lessonById(course, lessonId) : null;
  const total = course ? course.lessons.length : 0;
  const state = course ? courseState(progress, course.id) : { done: [], last: "" };
  const doneCount = course
    ? state.done.filter((id) => course.lessons.some((entry) => entry.id === id)).length
    : 0;

  const save = useCallback(
    (next) => {
      setProgress(next);
      writeProgress(next);
    },
    []
  );

  // آخر درس مفتوح يُحفظ ليظهر «أكمل من حيث توقفت» في صفحة الدورة.
  useEffect(() => {
    if (!course || !lesson) return;
    const current = readProgress();
    const entry = courseState(current, course.id);
    if (entry.last === lesson.id) return;
    save({ ...current, [course.id]: { ...entry, last: lesson.id } });
  }, [course, lesson, save]);

  const markDone = () => {
    if (!course || !lesson) return;
    const current = readProgress();
    const entry = courseState(current, course.id);
    const done = entry.done.includes(lesson.id) ? entry.done : [...entry.done, lesson.id];
    const nextLesson = course.lessons[course.lessons.findIndex((item) => item.id === lesson.id) + 1];
    save({
      ...current,
      [course.id]: { ...entry, done, last: nextLesson ? nextLesson.id : lesson.id },
    });
    navigate(nextLesson ? `/courses/${course.id}/${nextLesson.id}` : `/courses/${course.id}`);
  };

  const resetCourse = () => {
    if (!course) return;
    const current = readProgress();
    const next = { ...current };
    delete next[course.id];
    save(next);
  };

  const index = lesson ? course.lessons.findIndex((entry) => entry.id === lesson.id) : -1;
  const previous = index > 0 ? course.lessons[index - 1] : null;
  const next = index >= 0 && index < total - 1 ? course.lessons[index + 1] : null;
  const contentLang = course ? course.lang : "ar";
  const contentDir = contentLang === "ar" ? "rtl" : "ltr";

  const helmet = (
    <Helmet>
      <title>{`${course ? label(course.title, lang) : t(lang, "coursesTitle")} | ByPen`}</title>
      <meta name="description" content={course ? label(course.summary, lang) : t(lang, "coursesSub")} />
      <link rel="canonical" href={`https://bypen.vercel.app/courses${course ? `/${course.id}` : ""}`} />
    </Helmet>
  );

  if (!course) {
    return (
      <>
        {helmet}
        <Top />
        <main className="coursewrap">
          <div className="empty">
            <p className="empty__title">{t(lang, "courseMissing")}</p>
            <Link className="empty__link" to="/courses">
              {t(lang, "coursesAll")}
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      {helmet}
      <Top />
      <main className="coursewrap">
        <nav className="course-crumbs" aria-label={t(lang, "coursesTitle")}>
          <Link to="/courses">{t(lang, "coursesTitle")}</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/courses/${course.id}`}>{label(course.title, lang)}</Link>
          {lesson ? (
            <>
              <span aria-hidden="true">/</span>
              <span className="course-crumbs__current">{label(lesson.title, lang)}</span>
            </>
          ) : null}
        </nav>

        <header className="course-head">
          <p className="feed__eyebrow">{label(course.level, lang)}</p>
          <h1 className="feed__title" dir={contentDir} lang={contentLang}>
            {label(course.title, lang)}
          </h1>
          <p className="course-head__summary" dir={contentDir} lang={contentLang}>
            {label(course.summary, lang)}
          </p>
          <div className="course-head__progress">
            <ProgressBar done={doneCount} total={total} />
            <span className="course-head__count">
              {t(lang, "courseProgress", doneCount, total)}
              {lesson ? ` · ${t(lang, "courseLessonOf", index + 1, total)}` : ""}
            </span>
          </div>
        </header>

        {lesson ? (
          <article className="lesson">
            <h2 className="lesson__title" dir={contentDir} lang={contentLang}>
              {label(lesson.title, lang)}
            </h2>
            <p className="lesson__meta">{t(lang, "courseMinutes", lesson.minutes)}</p>

            <Blocks blocks={lesson.blocks} dir={contentDir} lang={contentLang} />

            <div className="lesson__done">
              {state.done.includes(lesson.id) ? (
                <span className="lesson__badge">{t(lang, "lessonDone")}</span>
              ) : null}
              <button type="button" className="lesson__button" onClick={markDone}>
                {next ? t(lang, "lessonFinishNext") : t(lang, "lessonFinish")}
              </button>
            </div>

            <nav className="lesson__nav" aria-label={t(lang, "coursesTitle")}>
              {previous ? (
                <Link className="lesson__nav-link" to={`/courses/${course.id}/${previous.id}`}>
                  <span className="lesson__nav-dir">{t(lang, "previous")}</span>
                  <span className="lesson__nav-title" dir={contentDir} lang={contentLang}>
                    {label(previous.title, lang)}
                  </span>
                </Link>
              ) : (
                <span className="lesson__nav-link lesson__nav-link--empty" />
              )}
              {next ? (
                <Link className="lesson__nav-link lesson__nav-link--next" to={`/courses/${course.id}/${next.id}`}>
                  <span className="lesson__nav-dir">{t(lang, "next")}</span>
                  <span className="lesson__nav-title" dir={contentDir} lang={contentLang}>
                    {label(next.title, lang)}
                  </span>
                </Link>
              ) : (
                <Link className="lesson__nav-link lesson__nav-link--next" to={`/courses/${course.id}`}>
                  <span className="lesson__nav-dir">{t(lang, "courseOverview")}</span>
                  <span className="lesson__nav-title">{label(course.title, lang)}</span>
                </Link>
              )}
            </nav>
          </article>
        ) : (
          <section className="lesson-list-wrap">
            <div className="lesson-list__head">
              <h2 className="lesson-list__title">{t(lang, "courseContents")}</h2>
              {doneCount ? (
                <button type="button" className="lesson-list__reset" onClick={resetCourse}>
                  {t(lang, "resetProgress")}
                </button>
              ) : null}
            </div>
            <ol className="lesson-list">
              {course.lessons.map((entry, position) => {
                const isDone = state.done.includes(entry.id);
                const isLast = state.last === entry.id && !isDone;
                return (
                  <li key={entry.id}>
                    <Link
                      className={`lesson-list__item${isDone ? " is-done" : ""}`}
                      to={`/courses/${course.id}/${entry.id}`}
                    >
                      <span className="lesson-list__num">{isDone ? "✓" : position + 1}</span>
                      <span className="lesson-list__body">
                        <span className="lesson-list__name" dir={contentDir} lang={contentLang}>
                          {label(entry.title, lang)}
                        </span>
                        <span className="lesson-list__meta">
                          {t(lang, "courseMinutes", entry.minutes)}
                          {isLast ? ` · ${t(lang, "courseResume")}` : ""}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
};

export default CoursesIndex;
