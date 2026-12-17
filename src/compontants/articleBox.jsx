import { Fragment, useEffect, useMemo, useState } from "react";
import { Link, useLocation, useParams, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Top from "./top.jsx";
import Footer from "./footer.jsx";
import Sidebar from "./sidebar.jsx";
import ArticleDAO from "./Dao.js";
import QuoteSlider from "./wise.jsx";
import VerseOfDay from "./verseOfDay.jsx";
import OnThisDay from "./onThisDay.jsx";
import PoetryOfDay from "./poetryOfDay.jsx";
import { CoursesTeaser } from "./courses.jsx";
import Sponsored from "./sponsored.jsx";
import { coverFor } from "./covers.js";
import { on, off } from "./eventBus";
import {
  COLLECTION_SLUGS,
  categoriesFor,
  filterByCategory,
  labelFor,
  sectionLabel,
  categoryValues,
} from "./categories.js";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";
import { publishedOnly } from "./archive.js";
import {
  excerpt,
  formatDate,
  dateTimeAttr,
  imageOf,
  isArabic,
  plainText,
  withoutTestRecords,
} from "./format.js";

const dao = new ArticleDAO();

// روابط قديمة كانت في القائمة الجانبية: نربطها بالتصنيف المقابل لها
const LEGACY_CATEGORY_SLUGS = {
  technology: "technical",
  technical: "technical",
  science: "scientific",
  scientific: "scientific",
  educational: "educational",
  education: "educational",
  religious: "religious",
};

const ArticleBox = () => {
  const { typeArticle } = useParams();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { lang } = usePrefs();
  const slug = String(typeArticle || "").toLowerCase();
  const route = COLLECTION_SLUGS[slug];
  const collection = route ? route.collection : "articles";
  // نعرض فقط ما نُشر بعد التاريخ الفاصل، فالسجلات القديمة لا تظهر هنا
  // حتى لو بقيت في Firebase. لا يوجد حذف ولا تعديل على البيانات.
  const isHome = location.pathname === "/";

  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("loading");
  const [liveSearch, setLiveSearch] = useState("");

  useEffect(() => {
    let active = true;
    setStatus("loading");

    dao
      .getCollection(collection)
      .then((rows) => {
        if (!active) return;
        setItems(publishedOnly(withoutTestRecords(rows)));
        setStatus("ready");
      })
      .catch((error) => {
        console.error("ByPen: تعذر تحميل المحتوى", error);
        if (!active) return;
        setItems([]);
        setStatus("ready");
      });

    return () => {
      active = false;
    };
  }, [collection]);

  useEffect(() => {
    const handleValue = (value) => setLiveSearch(value || "");
    on("sendValue", handleValue);
    return () => off("sendValue", handleValue);
  }, []);

  // التصنيف: ?cat= في الرابط، أو رابط قسم قديم مثل /technology
  const requestedCategory = (searchParams.get("cat") || "").toLowerCase();
  const legacyCategory = !route && LEGACY_CATEGORY_SLUGS[slug] ? LEGACY_CATEGORY_SLUGS[slug] : "";
  const activeCategory = requestedCategory || legacyCategory;

  const search = (searchParams.get("q") || liveSearch || "").trim();

  const categories = useMemo(() => categoriesFor(collection, items), [collection, items]);

  const inCategory = useMemo(
    () => filterByCategory(items, collection, activeCategory),
    [items, collection, activeCategory]
  );

  const visible = useMemo(() => {
    const needle = search.toLowerCase();
    if (!needle) return inCategory;
    return inCategory.filter((item) =>
      [item.title, item.descrip, plainText(item.content)].some((value) =>
        String(value || "").toLowerCase().includes(needle)
      )
    );
  }, [inCategory, search]);

  const sectionHeading = sectionLabel(collection, lang);
  const categoryLabel = labelFor(collection, activeCategory, lang);
  const heading = categoryLabel || (isHome ? t(lang, "latest") : sectionHeading);

  const renderCard = (item) => {
    const own = imageOf(item);
    const assigned = own ? null : coverFor(item, categoryValues(item.category));
    const image = own || (assigned ? assigned.src : "");
    const isPost = collection === "posts";
    const body = isPost ? excerpt(item.content, 220) : excerpt(item.descrip, 165);
    const title = String(item.title || "").trim();
    const tags = categoryValues(item.category)
      .map((value) => {
        const match = categories.find((category) => category.tokens.some((token) => value.includes(token)));
        return match ? match.label[lang] || match.label.ar : "";
      })
      .filter((value, index, all) => value && all.indexOf(value) === index)
      .slice(0, 2);

    const content = (
      <article className={`card${isPost ? " card--post" : ""}`}>
        {image ? (
          <div className="card__media">
            <img src={image} alt="" loading="lazy" />
          </div>
        ) : null}
        <div className="card__body">
          {tags.length ? (
            <div className="card__tags">
              {tags.map((tag) => (
                <span className="card__tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
          {title ? (
            <h2 className="card__title" dir={isArabic(title) ? "rtl" : "ltr"} lang={isArabic(title) ? "ar" : "en"}>
              {title}
            </h2>
          ) : null}
          {body ? (
            <p className="card__excerpt" dir={isArabic(body) ? "rtl" : "ltr"} lang={isArabic(body) ? "ar" : "en"}>
              {body}
            </p>
          ) : null}
          <div className="card__meta">
            <time dateTime={dateTimeAttr(item.date)}>{formatDate(item.date, lang)}</time>
            {item.time ? <span className="card__time">{String(item.time).slice(0, 5)}</span> : null}
          </div>
        </div>
      </article>
    );

    if (isPost) return <div key={item.id}>{content}</div>;

    return (
      <Link key={item.id} to={`/Articles/${item.id}`} className="card-link">
        {content}
      </Link>
    );
  };

  if (status === "ready" && !visible.length && !search && !activeCategory) {
    return (
      <>
        <Helmet>
          <title>{`${t(lang, "archiveClosedTitle")} | ByPen`}</title>
          <meta name="robots" content="noindex,follow" />
        </Helmet>
        <Top />
        <main className="learnwrap">
          <div className="empty">
            <p className="empty__title">{t(lang, "archiveClosedTitle")}</p>
            <p className="empty__text">{t(lang, "archiveClosedText")}</p>
            <Link className="empty__link" to="/courses">
              {t(lang, "courses")}
            </Link>
          </div>
          <section className="guide-cta">
            <h2 className="guide-cta__title">{t(lang, "guideCtaTitle")}</h2>
            <p className="guide-cta__text">{t(lang, "guideCtaText")}</p>
            <div className="guide-cta__actions">
              <Link className="learn-cta" to="/courses/programming-basics-ar">
                {t(lang, "guideCtaButton")}
              </Link>
              <Link className="learn-cta learn-cta--ghost" to="/guides">
                {t(lang, "guidesTitle")}
              </Link>
              <Link className="learn-cta learn-cta--ghost" to="/explain">
                {t(lang, "explainNav")}
              </Link>
            </div>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{`${heading} | ByPen`}</title>
        <meta name="description" content={`${heading} — ${t(lang, "count", visible.length)}`} />
        <link rel="canonical" href={`https://bypen.vercel.app${location.pathname}${location.search}`} />
        <meta property="og:title" content={`${heading} | ByPen`} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://bypen.vercel.app${location.pathname}`} />
      </Helmet>
      <Top />
      {isHome ? (
        <div className="hero-wrap">
          <QuoteSlider />
        </div>
      ) : null}
      {isHome ? (
        <div className="dayband">
          <div className="dayband__grid">
            <VerseOfDay />
            <PoetryOfDay />
            <OnThisDay />
          </div>
          <CoursesTeaser />
        </div>
      ) : null}
      <div className="page">
        <Sidebar
          collection={collection}
          categories={categories}
          activeCategory={activeCategory}
          total={items.length}
        />
        <main className="feed">
          <header className="feed__head">
            <div>
              <p className="feed__eyebrow">{isHome ? "ByPen" : sectionHeading}</p>
              <h1 className="feed__title">{heading}</h1>
              <p className="feed__sub">
                {status === "loading"
                  ? t(lang, "loading")
                  : [t(lang, "count", visible.length), search ? t(lang, "matching", search) : ""]
                      .filter(Boolean)
                      .join(" · ")}
              </p>
            </div>
          </header>

          {status === "loading" ? (
            <div className="cards" aria-busy="true">
              {[0, 1, 2, 3, 4, 5].map((key) => (
                <div className="card card--skeleton" key={key}>
                  <div className="card__body">
                    <span className="skeleton skeleton--title" />
                    <span className="skeleton skeleton--line" />
                    <span className="skeleton skeleton--line skeleton--short" />
                  </div>
                </div>
              ))}
            </div>
          ) : visible.length ? (
            <div className="cards">
              {visible.map((item, index) => (
                <Fragment key={item.id}>
                  {renderCard(item)}
                  {isHome && index === 2 ? <Sponsored slot="home" className="sponsored--card" /> : null}
                </Fragment>
              ))}
            </div>
          ) : (
            <div className="empty">
              <p className="empty__title">{t(lang, "emptyTitle")}</p>
              <p className="empty__text">
                {search ? t(lang, "emptySearch") : t(lang, "emptySection")}
              </p>
              <Link className="empty__link" to={collection === "articles" ? "/" : `/${collection}`}>
                {t(lang, "showAll", sectionHeading)}
              </Link>
            </div>
          )}
        </main>
      </div>
      <Footer />
    </>
  );
};

export default ArticleBox;
