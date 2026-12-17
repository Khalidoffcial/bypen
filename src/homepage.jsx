import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Top from "./compontants/top.jsx";
import Footer from "./compontants/footer.jsx";
import { CoursesTeaser } from "./compontants/courses.jsx";
import { GUIDES, guideLabel } from "./compontants/guides.js";
import VerseOfDay from "./compontants/verseOfDay.jsx";
import OnThisDay from "./compontants/onThisDay.jsx";
import PoetryOfDay from "./compontants/poetryOfDay.jsx";
import AdSlot from "./compontants/AdSlot.jsx";
import { StreamCard } from "./compontants/stream.jsx";
import LearnTracksTeaser from "./compontants/learnTeaser.jsx";
import { usePrefs } from "./compontants/prefs.jsx";
import { t } from "./compontants/strings.js";
import { SITE_NAME, SITE_TITLE, SITE_DESCRIPTION, OG_IMAGE, absolute, ld } from "./seo.js";
import { BOOKS, BUNDLE } from "./store/books.js";

// شريط المتجر في الرئيسية: ثلاثة أغلفة وسعر، فلا يحتاج الزائر إلى تنقل ليعرف
// أن هناك كتبًا. الفصل الكامل المفتوح هو ما يجعل الشراء قرارًا لا مغامرة.
const StoreTeaser = () => (
  <section className="home-section st-teaser" aria-labelledby="home-store">
    <div className="panel__head">
      <div>
        <p className="panel__eyebrow">المتجر</p>
        <h2 className="panel__title" id="home-store">
          سبعة كتب عربية كاملة، تُقرأ على هاتفك
        </h2>
      </div>
      <Link className="panel__more" to="/store">
        كل الكتب
      </Link>
    </div>
    <div className="st-teaser__grid">
      {BOOKS.slice(0, 4).map((book) => (
        <Link className="st-teaser__item" to={`/store/${book.slug}`} key={book.slug}>
          <img src={book.cover} alt="" loading="lazy" width="800" height="1280" />
          <span className="st-teaser__title">{book.title}</span>
          <em className="st-teaser__price">{book.price} ج.م</em>
        </Link>
      ))}
    </div>
    <p className="st-teaser__note">
      كل كتاب فيه فصل كامل مفتوح قبل الدفع، والحزمة السبعة بـ{BUNDLE.price} ج.م. الدفع بفودافون
      كاش، والملف يوصلك على واتساب.
    </p>
  </section>
);

// الصفحة الرئيسية: مدخل واضح إلى ما يفيد الزائر أولًا (الدورات والأدلة)،
// ثم لوحات اليوم التي تعطيه سببًا للعودة، ثم أرشيف المقالات في آخر الصفحة.
const HomePage = () => {
  const { lang } = usePrefs();

  return (
    <>
      <Helmet>
        <title>{SITE_TITLE}</title>
        <meta name="description" content={SITE_DESCRIPTION} />
        <link rel="canonical" href={absolute("/")} />
        <meta property="og:title" content={SITE_TITLE} />
        <meta property="og:description" content={SITE_DESCRIPTION} />
        <meta property="og:url" content={absolute("/")} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={OG_IMAGE} />
        <script type="application/ld+json">
          {ld({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            alternateName: "bypen",
            url: absolute("/"),
            inLanguage: "ar",
            description: SITE_DESCRIPTION,
            publisher: {
              "@type": "Organization",
              name: SITE_NAME,
              url: absolute("/"),
              logo: { "@type": "ImageObject", url: `${absolute("/")}cropped_image.png` },
            },
          })}
        </script>
      </Helmet>
      <Top />

      <main className="home">
        <section className="home-hero">
          <p className="home-hero__eyebrow">{t(lang, "homeEyebrow")}</p>
          <h1 className="home-hero__title">{t(lang, "homeTitle")}</h1>
          <p className="home-hero__sub">{t(lang, "homeSub")}</p>
          <div className="home-hero__actions">
            <Link className="learn-cta" to="/courses/programming-basics-ar">
              {t(lang, "homeCtaPrimary")}
            </Link>
            <Link className="learn-cta learn-cta--ghost" to="/learn/html">
              {t(lang, "homeCtaSecondary")}
            </Link>
          </div>
          <p className="home-hero__note">{t(lang, "homeNote")}</p>
        </section>

        <StreamCard className="home-stream" />

        <CoursesTeaser />

        <StoreTeaser />

        <LearnTracksTeaser />

        <AdSlot slot="home" className="adslot--home" />

        <section className="home-section" aria-labelledby="home-guides">
          <div className="panel__head">
            <div>
              <p className="panel__eyebrow">{t(lang, "guidesEyebrow")}</p>
              <h2 className="panel__title" id="home-guides">
                {t(lang, "guidesTitle")}
              </h2>
            </div>
            <Link className="panel__more" to="/guides">
              {t(lang, "allGuides")}
            </Link>
          </div>
          <div className="guides-grid">
            {GUIDES.slice(0, 3).map((guide) => (
              <Link className="guide-card" to={`/guides/${guide.slug}`} key={guide.slug}>
                <div className="guide-card__body">
                  <p className="guide-card__meta">
                    <span className="guide-card__tag">{guide.tags[0]}</span>
                    <span className="guide-card__minutes">{t(lang, "minutes", guide.minutes)}</span>
                  </p>
                  <h3 className="guide-card__title">{guideLabel(guide.title, lang)}</h3>
                  <p className="guide-card__desc">{guideLabel(guide.description, lang)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="home-band">
          <div className="home-band__text">
            <p className="panel__eyebrow">{t(lang, "explainEyebrow")}</p>
            <h2 className="panel__title">{t(lang, "explainTitle")}</h2>
            <p className="home-band__sub">{t(lang, "explainSub")}</p>
          </div>
          <Link className="learn-cta" to="/explain">
            {t(lang, "explainButton")}
          </Link>
        </section>

        <div className="dayband">
          <div className="dayband__grid">
            <VerseOfDay />
            <PoetryOfDay />
            <OnThisDay />
          </div>
        </div>

        <section className="home-archive">
          <p className="home-archive__text">{t(lang, "homeArchiveText")}</p>
          <div className="home-archive__links">
            <Link to="/cheatsheets">{t(lang, "allCheatsheets")}</Link>
            <Link to="/services">{t(lang, "servicesEyebrow")}</Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default HomePage;
