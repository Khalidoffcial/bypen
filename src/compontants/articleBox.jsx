import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useParams, useSearchParams } from "react-router-dom";
import Top from "./top.jsx";
import Sidebar from "./sidebar.jsx";
import ArticleDAO from "./Dao.js";
import PropellerAd from "./adsense.jsx";
import QuoteSlider from "./wise.jsx";
import { on, off } from "./eventBus";
import {
  COLLECTION_SLUGS,
  categoriesFor,
  filterByCategory,
  labelFor,
  categoryValues,
} from "./categories.js";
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

const plural = (count, one, few, many) => {
  if (count === 1) return one;
  if (count >= 2 && count <= 10) return few;
  return many;
};

const ArticleBox = () => {
  const { typeArticle } = useParams();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const slug = String(typeArticle || "").toLowerCase();
  const route = COLLECTION_SLUGS[slug];
  const collection = route ? route.collection : "articles";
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
        setItems(withoutTestRecords(rows));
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

  const sectionHeading = route ? route.heading : "المقالات";
  const categoryLabel = labelFor(collection, activeCategory);
  const heading = categoryLabel || (isHome ? "أحدث المقالات" : sectionHeading);

  const renderCard = (item) => {
    const image = imageOf(item);
    const isPost = collection === "posts";
    const body = isPost ? excerpt(item.content, 220) : excerpt(item.descrip, 165);
    const title = String(item.title || "").trim();
    const tags = categoryValues(item.category)
      .map((value) => {
        const match = categories.find((category) => category.tokens.some((token) => value.includes(token)));
        return match ? match.label : "";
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
            <time dateTime={dateTimeAttr(item.date)}>{formatDate(item.date)}</time>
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

  return (
    <>
      <PropellerAd />
      <Top />
      {isHome ? (
        <div className="hero-wrap">
          <QuoteSlider />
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
                  ? "جارٍ التحميل…"
                  : `${visible.length} ${plural(
                      visible.length,
                      "مادة",
                      "مواد",
                      "مادة"
                    )}${search ? ` تطابق «${search}»` : ""}`}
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
            <div className="cards">{visible.map((item) => renderCard(item))}</div>
          ) : (
            <div className="empty">
              <p className="empty__title">لا توجد نتائج هنا</p>
              <p className="empty__text">
                {search ? "جرّب كلمة أخرى أو تصفح كل الأقسام." : "لم يُنشر في هذا القسم بعد."}
              </p>
              <Link className="empty__link" to={collection === "articles" ? "/" : `/${collection}`}>
                عرض كل {sectionHeading}
              </Link>
            </div>
          )}
        </main>
      </div>
    </>
  );
};

export default ArticleBox;
