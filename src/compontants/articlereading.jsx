import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Top from "./top";
import Footer from "./footer.jsx";
import SocialShare from "./SocialShare.jsx";
import Sponsored from "./sponsored.jsx";
import { coverFor } from "./covers.js";
import ArticleDAO from "./Dao.js";
import { categoriesFor, categoryValues } from "./categories.js";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";
import { ARCHIVE_OPEN } from "./archive.js";
import {
  dateTimeAttr,
  formatDate,
  formatTime,
  imageOf,
  isArabic,
  plainText,
  stripLeadingTitle,
} from "./format.js";

const dao = new ArticleDAO();
const SITE_URL = "https://bypen.vercel.app";
const SITE_TITLE = "ByPen | مقالات، روايات، وتعليم عربي";

const contentHtml = (value) => {
  const raw = String(value || "");
  if (!raw) return "";
  if (raw.includes("<")) return raw;
  return raw.replace(/\n/g, "<br/>");
};

const readingMinutes = (value) => {
  const words = plainText(value).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
};

const Articlereading = () => {
  const { articleId } = useParams();
  const { lang: uiLang } = usePrefs();
  const navigate = useNavigate();
  const articleRef = useRef(null);
  const [article, setArticle] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;
    setStatus("loading");
    setArticle(null);

    dao
      .getArticleById(articleId)
      .then((found) => {
        if (!active) return;
        if (found) {
          setArticle(found);
          setStatus("ready");
        } else {
          setStatus("missing");
        }
      })
      .catch((error) => {
        console.error("ByPen: تعذر تحميل المقالة", error);
        if (active) setStatus("missing");
      });

    return () => {
      active = false;
    };
  }, [articleId]);

  const title = article && article.title ? String(article.title).trim() : "";
  const description =
    (article && article.descrip ? String(article.descrip).trim() : "") ||
    plainText(article && article.content).slice(0, 160);
  const ownImage = imageOf(article);
  const assignedCover = ownImage ? null : coverFor(article, categoryValues(article && article.category));
  const imageUrl = ownImage || (assignedCover ? assignedCover.large : "");
  const canonicalUrl = `${SITE_URL}/Articles/${articleId}`;
  const pageTitle = title ? `${title} | ByPen` : SITE_TITLE;
  const lang = isArabic(`${title} ${description}`) ? "ar" : "en";
  const dir = lang === "ar" ? "rtl" : "ltr";

  const tag =
    article && article.category
      ? categoriesFor(article.type === "novels" ? "novels" : "articles", [article])[0]?.label[uiLang] || ""
      : "";

  const bodyHtml = stripLeadingTitle(contentHtml(article && article.content), title);
  const minutes = readingMinutes(article && article.content);

  const handleback = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  const downloadAsPDF = () => {
    if (window.html2pdf && articleRef.current) {
      const opt = {
        margin: 0.5,
        filename: `${title || "article"}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
      };
      window.html2pdf().from(articleRef.current).set(opt).save();
    } else {
      alert("يرجى التأكد من تحميل مكتبة html2pdf.js");
    }
  };

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={description || "مقالات وروايات من ByPen"} />
        <meta
          name="keywords"
          content="مقالة, حكم, أقوال, إسلام, علم, فكر, مقال عربي, ByPen"
        />
        <link rel="canonical" href={canonicalUrl} />
        {ARCHIVE_OPEN ? null : <meta name="robots" content="noindex,follow" />}
        <meta property="og:title" content={title || SITE_TITLE} />
        <meta property="og:description" content={description || "مقالات وروايات من ByPen"} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="article" />
        {imageUrl ? <meta property="og:image" content={imageUrl} /> : null}
        <meta name="twitter:card" content={imageUrl ? "summary_large_image" : "summary"} />
        <meta name="twitter:title" content={title || SITE_TITLE} />
        <meta name="twitter:description" content={description || "مقالات وروايات من ByPen"} />
        {imageUrl ? <meta name="twitter:image" content={imageUrl} /> : null}
      </Helmet>

      <Top />

      <main className="reader" dir={dir} lang={lang}>
        <button className="reader__back" onClick={handleback} type="button">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
          {t(uiLang, "back")}
        </button>

        {status === "loading" ? (
          <div className="reader__state" aria-busy="true">
            <span className="skeleton skeleton--title" />
            <span className="skeleton skeleton--line" />
            <span className="skeleton skeleton--line skeleton--short" />
          </div>
        ) : status === "missing" ? (
          <div className="reader__state">
            <h1 className="reader__missing">{t(uiLang, "missingTitle")}</h1>
            <p className="reader__text">{t(uiLang, "missingText")}</p>
            <Link className="button button--primary" to="/">
              {t(uiLang, "backHome")}
            </Link>
          </div>
        ) : (
          <>
            <article className="article_information" ref={articleRef}>
              {imageUrl ? (
                <figure className="article__cover">
                  <img src={imageUrl} alt={title} />
                  {assignedCover ? (
                    <figcaption className="article__credit">
                      {t(uiLang, "coverCredit")}{" "}
                      <a href={assignedCover.page} target="_blank" rel="noopener noreferrer">
                        Wikimedia Commons
                      </a>
                    </figcaption>
                  ) : null}
                </figure>
              ) : null}

              <header className="article__head">
                {tag ? <span className="article__tag">{tag}</span> : null}
                <h1 className="title" dir={dir} lang={lang}>
                  {title}
                </h1>
                {description && description !== title ? (
                  <p className="descrip" dir={isArabic(description) ? "rtl" : "ltr"}>
                    {description}
                  </p>
                ) : null}
                <div className="his">
                  <time dateTime={dateTimeAttr(article.date)}>{formatDate(article.date, uiLang)}</time>
                  {article.time ? (
                    <>
                      <span className="dot" aria-hidden="true">
                        ·
                      </span>
                      <bdi>{formatTime(article.time)}</bdi>
                    </>
                  ) : null}
                  <span className="dot" aria-hidden="true">
                    ·
                  </span>
                  <span>{t(uiLang, "minutes", minutes)}</span>
                </div>
              </header>

              <div
                className="content_Article"
                dir={isArabic(bodyHtml) ? "rtl" : "ltr"}
                dangerouslySetInnerHTML={{ __html: bodyHtml }}
              />
            </article>

            <Sponsored slot="article" className="sponsored--article" />

            <div className="article__actions">
              <SocialShare
                title={title || "ByPen"}
                text={description}
                url={canonicalUrl}
                platforms={["facebook", "twitter", "whatsapp", "linkedin", "telegram"]}
              />
              <button onClick={downloadAsPDF} className="button button--ghost btn-download-pdf" type="button">
                {t(uiLang, "download")}
              </button>
            </div>
          </>
        )}
      </main>
      <Footer />
    </>
  );
};

export default Articlereading;
