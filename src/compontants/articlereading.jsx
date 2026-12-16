import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Top from "./top";
import SocialShare from "./SocialShare.jsx";
import ArticleDAO from "./Dao.js";

const dao = new ArticleDAO();
const SITE_URL = "https://bypen.vercel.app";
const SITE_TITLE = "ByPen | مقالات، روايات، وتعليم عربي";

const plainText = (value) =>
  String(value || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const imageOf = (item) => {
  if (!item || !item.img) return "";
  if (Array.isArray(item.img)) return item.img[0] || "";
  if (typeof item.img === "string") return item.img;
  return "";
};

const contentHtml = (value) => {
  const raw = String(value || "");
  if (!raw) return "";
  if (raw.includes("<")) return raw;
  return raw.replace(/\n/g, "<br/>");
};

const Articlereading = () => {
  const { articleId } = useParams();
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
  const imageUrl = imageOf(article);
  const canonicalUrl = `${SITE_URL}/Articles/${articleId}`;
  const pageTitle = title ? `${title} | ByPen` : SITE_TITLE;

  const handleback = () => navigate(-1);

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
      <div className="w"></div>
      <button className="back" onClick={handleback}>
        <h1>رجوع</h1>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          fill="none"
          stroke="black"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      {status === "loading" ? (
        <div className="article_information">
          <p style={{ padding: "40px 0", fontSize: "20px" }}>جارٍ تحميل المقالة…</p>
        </div>
      ) : status === "missing" ? (
        <div className="article_information">
          <h2 style={{ padding: "24px 0 8px" }}>لم نجد هذه المقالة</h2>
          <p style={{ paddingBottom: "16px" }}>
            ربما تم حذفها أو أن الرابط غير صحيح.
          </p>
          <Link
            to="/"
            style={{
              backgroundColor: "#1a202c",
              color: "white",
              padding: "8px 16px",
              borderRadius: "5px",
              textDecoration: "none",
              marginBottom: "32px",
            }}
          >
            العودة إلى الصفحة الرئيسية
          </Link>
        </div>
      ) : (
        <>
          <div className="article_information" ref={articleRef}>
            <div className="img_article">
              {imageUrl ? <img src={imageUrl} alt={title} /> : null}
            </div>
            <div className="title">{title}</div>

            <div className="descrip">{article.descrip}</div>
            <div className="his">{article.date}</div>
            <div
              className="content_Article"
              dangerouslySetInnerHTML={{ __html: contentHtml(article.content) }}
            />
          </div>

          <div
            className="actions"
            style={{
              marginTop: "20px",
              display: "flex",
              gap: "10px",
              justifyContent: "center",
            }}
          >
            <SocialShare
              title={title || "ByPen"}
              text={description}
              url={canonicalUrl}
              platforms={["facebook", "twitter", "whatsapp", "linkedin", "telegram"]}
            />

            <button
              onClick={downloadAsPDF}
              className="btn-download-pdf"
              style={{
                backgroundColor: "#1a202c",
                color: "white",
                padding: "8px 16px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              تحميل كـ PDF
            </button>
          </div>
        </>
      )}
    </>
  );
};

export default Articlereading;
