import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import Top from "./top.jsx";
import Sidebar from "./sidebar.jsx";
import ArticleDAO from "./Dao.js";
import PropellerAd from "./adsense.jsx";
import { on, off } from "./eventBus";

const dao = new ArticleDAO();

// الرابط -> المجموعة التي نقرأها من Firebase
const COLLECTION_SLUGS = {
  articles: { collection: "articles", heading: "المقالات" },
  article: { collection: "articles", heading: "المقالات" },
  novels: { collection: "novels", heading: "الروايات" },
  novel: { collection: "novels", heading: "الروايات" },
  stories: { collection: "novels", heading: "القصص والروايات" },
  story: { collection: "novels", heading: "القصص والروايات" },
  posts: { collection: "posts", heading: "المنشورات" },
  post: { collection: "posts", heading: "المنشورات" },
};

// روابط التصنيفات في القائمة الجانبية تُفلتر المقالات حسب التصنيف
const CATEGORY_SLUGS = {
  news: ["news"],
  howto: ["howto", "how to", "how-to"],
  technology: ["technical", "technology"],
  science: ["scientific", "science"],
  business: ["business"],
  religious: ["religious"],
  educational: ["educational"],
  entertainment: ["entertainment"],
};

const capitalizeFirstLetter = (word) => {
  if (!word) return "";
  return word.charAt(0).toUpperCase() + word.slice(1);
};

const categoryText = (category) => {
  if (!category) return "";
  if (typeof category === "string") return category.toLowerCase();
  try {
    return JSON.stringify(category).toLowerCase();
  } catch (error) {
    return "";
  }
};

const imageOf = (item) => {
  if (!item || !item.img) return "";
  if (Array.isArray(item.img)) return item.img[0] || "";
  if (typeof item.img === "string") return item.img;
  return "";
};

const plainText = (value) =>
  String(value || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const ArticleBox = () => {
  const { typeArticle } = useParams();
  const location = useLocation();
  const slug = String(typeArticle || "").toLowerCase();
  const route = COLLECTION_SLUGS[slug];
  const collection = route ? route.collection : "articles";
  const isHome = location.pathname === "/";
  const dynamicClass = isHome ? "home" : "other";

  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("loading");
  const [search, setSearch] = useState("");

  useEffect(() => {
    let active = true;
    setStatus("loading");

    dao
      .getCollection(collection)
      .then((rows) => {
        if (!active) return;
        setItems(rows);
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
    const handleValue = (value) => setSearch(value || "");
    on("sendValue", handleValue);
    return () => off("sendValue", handleValue);
  }, []);

  const visible = useMemo(() => {
    let rows = items;

    if (slug && !route) {
      const tokens = CATEGORY_SLUGS[slug] || [slug];
      rows = rows.filter((item) => {
        const text = categoryText(item.category);
        return tokens.some((token) => text.includes(token));
      });
    }

    const needle = search.trim().toLowerCase();
    if (needle) {
      rows = rows.filter((item) =>
        [item.title, item.descrip, plainText(item.content)].some((value) =>
          String(value || "").toLowerCase().includes(needle)
        )
      );
    }

    return rows;
  }, [items, slug, route, search]);

  const renderCard = (item) => {
    const image = imageOf(item);
    const isPost = collection === "posts";
    const body = isPost ? plainText(item.content) : item.descrip;

    const card = (
      <div className="box">
        <div className="TopBox">
          {image ? (
            <img
              src={image}
              alt={item.title || "ByPen"}
              style={{ width: "100%", maxWidth: "500px" }}
            />
          ) : null}
        </div>
        <div className="BottomBox">
          {item.title ? <h1>{item.title}</h1> : null}
          {body ? <h4 className="description">{body}</h4> : null}
          <p className="history">
            {item.date}
            {item.time ? ` - ${item.time}` : ""}
          </p>
        </div>
      </div>
    );

    if (isPost) {
      return <div key={item.id}>{card}</div>;
    }

    return (
      <Link key={item.id} to={`/Articles/${item.id}`} className="hyperlinkBox">
        {card}
      </Link>
    );
  };

  const heading = route ? route.heading : slug ? capitalizeFirstLetter(slug) : "";

  return (
    <>
      <PropellerAd />
      <Top />
      <Sidebar />
      <div className={`service_${dynamicClass}`}>
        {heading ? <h1 className="address1">{heading}</h1> : null}

        {status === "loading" ? (
          <div className="parentDontfound">
            <div className="dontfound">جارٍ التحميل…</div>
          </div>
        ) : visible.length ? (
          <div className="boxes" dir="rtl">
            {visible.map((item) => renderCard(item))}
          </div>
        ) : (
          <div className="parentDontfound">
            <div className="dontfound">لا توجد نتائج</div>
          </div>
        )}
      </div>
    </>
  );
};

export default ArticleBox;
