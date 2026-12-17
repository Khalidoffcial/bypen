import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Top from "./top.jsx";
import Footer from "./footer.jsx";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";
import { OG_IMAGE, absolute } from "../seo.js";
import { TRACKS, label } from "../learn/index.js";
import { GUIDES } from "./guides.js";
import { COURSES } from "./courseData.js";

// بحث واحد يغطي كل ما في الموقع: المسارات وفصولها، وبنود الأوراق المرجعية، والأدلة، والدورات.
// الفهرس يُبنى في المتصفح من نفس بيانات الصفحات، فلا خادم ولا قاعدة بيانات ولا طلب شبكة.
const normalize = (text) =>
  String(text || "")
    .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .toLowerCase();

const blockText = (block) => {
  if (!block) return "";
  if (typeof block.text === "string") return block.text;
  if (Array.isArray(block.items)) {
    return block.items
      .map((item) => (typeof item === "string" ? item : `${item.en || ""} ${item.ar || ""}`))
      .join(" ");
  }
  return "";
};

const buildIndex = (lang) => {
  const items = [];

  TRACKS.forEach((track) => {
    const trackTitle = label(track.title, lang);
    items.push({
      kind: "track",
      title: trackTitle,
      path: `/learn/${track.id}`,
      text: label(track.summary, lang),
      extra: `${label(track.title, "en")} ${label(track.summary, "en")}`,
      meta: trackTitle,
    });
    track.chapters.forEach((chapter) => {
      const body = [
        ...(chapter.blocks || []).map(blockText),
        chapter.example ? `${chapter.example.code} ${chapter.example.note || ""}` : "",
        chapter.exercise ? `${chapter.exercise.task} ${chapter.exercise.answer}` : "",
      ]
        .filter(Boolean)
        .join(" ");
      items.push({
        kind: "chapter",
        title: label(chapter.title, lang),
        path: `/learn/${track.id}/${chapter.id}`,
        text: body,
        extra: `${label(chapter.title, "en")} ${chapter.id}`,
        meta: trackTitle,
      });
    });
    (track.cheatsheet || []).forEach((group) => {
      (group.items || []).forEach((item) => {
        items.push({
          kind: "cheatsheet",
          title: item.code,
          path: `/learn/${track.id}/cheatsheet`,
          text: label(item.note, lang),
          extra: label(item.note, "en"),
          meta: `${trackTitle} · ${label(group.group, lang)}`,
        });
      });
    });
  });

  GUIDES.forEach((guide) => {
    items.push({
      kind: "guide",
      title: label(guide.title, lang),
      path: `/guides/${guide.slug}`,
      text: `${label(guide.description, lang)} ${(guide.tags || []).join(" ")}`,
      extra: `${label(guide.title, "en")} ${label(guide.description, "en")}`,
      meta: t(lang, "searchKindGuide"),
    });
  });

  COURSES.forEach((course) => {
    items.push({
      kind: "course",
      title: label(course.title, lang),
      path: `/courses/${course.id}`,
      text: label(course.summary, lang),
      extra: `${label(course.title, "en")} ${label(course.summary, "en")}`,
      meta: t(lang, "searchKindCourse"),
    });
    (course.lessons || []).forEach((lesson) => {
      items.push({
        kind: "course",
        title: label(lesson.title, lang),
        path: `/courses/${course.id}/${lesson.id}`,
        text: (lesson.blocks || []).map(blockText).join(" "),
        extra: label(lesson.title, "en"),
        meta: label(course.title, lang),
      });
    });
  });

  // النص العربي والإنجليزي معًا: البحث عن "promise" أو "margin" يجب أن يجد الفصل العربي.
  return items.map((item) => ({
    ...item,
    haystack: normalize(`${item.title} ${item.text} ${item.extra || ""} ${item.meta}`),
  }));
};

const KINDS = {
  track: "searchKindTrack",
  chapter: "searchKindChapter",
  cheatsheet: "searchKindCheatsheet",
  guide: "searchKindGuide",
  course: "searchKindCourse",
};

const SearchPage = () => {
  const { lang } = usePrefs();
  const [params] = useSearchParams();
  const initial = params.get("q") || "";
  const [query, setQuery] = useState(initial);
  const input = useRef(null);

  useEffect(() => {
    setQuery(params.get("q") || "");
  }, [params]);

  useEffect(() => {
    if (input.current && !params.get("q")) input.current.focus();
  }, [params]);

  const index = useMemo(() => buildIndex(lang), [lang]);
  const term = query.trim();
  const words = normalize(term).split(/\s+/).filter(Boolean);

  const results = useMemo(() => {
    if (!words.length) return [];
    const scored = [];
    index.forEach((item) => {
      if (!words.every((word) => item.haystack.includes(word))) return;
      const title = normalize(item.title);
      let score = 0;
      words.forEach((word) => {
        if (title === word) score += 12;
        else if (title.startsWith(word)) score += 8;
        else if (title.includes(word)) score += 5;
        if (item.kind === "chapter") score += 2;
        if (item.kind === "track") score += 3;
      });
      scored.push({ item, score });
    });
    scored.sort((left, right) => right.score - left.score || left.item.title.length - right.item.title.length);
    return scored.slice(0, 40).map((entry) => entry.item);
  }, [index, words]);

  return (
    <>
      <Helmet>
        <title>{`${t(lang, "searchTitle")} | ByPen`}</title>
        <meta name="description" content={t(lang, "searchSub")} />
        <link rel="canonical" href="https://bypen.vercel.app/search" />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:url" content={absolute("/search")} />
        <meta property="og:type" content="website" />
        <meta name="robots" content="noindex" />
      </Helmet>
      <Top />
      <main className="learnwrap">
        <header className="feed__head">
          <div>
            <p className="feed__eyebrow">{t(lang, "toolsEyebrow")}</p>
            <h1 className="feed__title">{t(lang, "searchTitle")}</h1>
            <p className="feed__sub">{t(lang, "searchSub")}</p>
          </div>
        </header>

        <form className="searchpage__form" role="search" onSubmit={(event) => event.preventDefault()}>
          <input
            ref={input}
            type="search"
            className="searchpage__input"
            value={query}
            placeholder={t(lang, "searchPlaceholder")}
            aria-label={t(lang, "searchLabel")}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query ? (
            <button type="button" className="searchpage__clear" onClick={() => setQuery("")}>
              {t(lang, "clear")}
            </button>
          ) : null}
        </form>

        {!words.length ? (
          <div className="searchpage__start">
            <p className="searchpage__hint">{t(lang, "searchStart")}</p>
            <div className="searchpage__chips">
              {TRACKS.slice(0, 6).map((track) => (
                <Link className="searchpage__chip" to={`/learn/${track.id}`} key={track.id}>
                  {label(track.title, lang)}
                </Link>
              ))}
            </div>
          </div>
        ) : results.length ? (
          <>
            <p className="searchpage__count">{t(lang, "searchResults", results.length, term)}</p>
            <ol className="searchpage__list">
              {results.map((item) => (
                <li key={`${item.kind}-${item.path}-${item.title}`}>
                  <Link className="searchpage__item" to={item.path}>
                    <span className={`searchpage__kind is-${item.kind}`}>{t(lang, KINDS[item.kind])}</span>
                    <span className="searchpage__body">
                      <span className="searchpage__title">{item.title}</span>
                      <span className="searchpage__meta">{item.meta}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </>
        ) : (
          <div className="empty">
            <p className="empty__title">{t(lang, "searchEmpty", term)}</p>
            <Link className="empty__link" to="/learn">
              {t(lang, "learnTitle")}
            </Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
};

export default SearchPage;
