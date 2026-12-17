import React from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Top from "./top.jsx";
import Footer from "./footer.jsx";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";
import { GUIDES, guideBySlug, guideLabel } from "./guides.js";
import {
  SITE_NAME,
  SITE_URL,
  OG_IMAGE,
  absolute,
  articleLd,
  breadcrumbList,
  faqLd,
  ld,
} from "../seo.js";

const GuideCard = ({ guide, lang }) => (
  <Link className="guide-card" to={`/guides/${guide.slug}`}>
    <div className="guide-card__body">
      <p className="guide-card__meta">
        {guide.tags.map((tag) => (
          <span className="guide-card__tag" key={tag}>
            {tag}
          </span>
        ))}
        <span className="guide-card__minutes">{t(lang, "minutes", guide.minutes)}</span>
      </p>
      <h2 className="guide-card__title">{guideLabel(guide.title, lang)}</h2>
      <p className="guide-card__desc">{guideLabel(guide.description, lang)}</p>
      <span className="guide-card__more">{t(lang, "readGuide")}</span>
    </div>
  </Link>
);

export const GuidesIndex = () => {
  const { lang } = usePrefs();
  const title = t(lang, "guidesTitle");
  const description = t(lang, "guidesSub");

  return (
    <>
      <Helmet>
        <title>{`${title} | ${SITE_NAME}`}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={absolute("/guides")} />
        <meta property="og:title" content={`${title} | ${SITE_NAME}`} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={absolute("/guides")} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={OG_IMAGE} />
        <script type="application/ld+json">
          {ld({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: title,
            description,
            inLanguage: "ar",
            url: absolute("/guides"),
            hasPart: GUIDES.map((guide) => ({
              "@type": "Article",
              headline: guideLabel(guide.title, "ar"),
              url: absolute(`/guides/${guide.slug}`),
            })),
          })}
        </script>
        <script type="application/ld+json">
          {ld(
            breadcrumbList([
              { name: "ByPen", path: "/" },
              { name: title, path: "/guides" },
            ])
          )}
        </script>
      </Helmet>
      <Top />
      <main className="learnwrap">
        <header className="feed__head">
          <div>
            <p className="feed__eyebrow">{t(lang, "guidesEyebrow")}</p>
            <h1 className="feed__title">{title}</h1>
            <p className="feed__sub">{description}</p>
          </div>
          <Link className="learn-cta" to="/courses">
            {t(lang, "courses")}
          </Link>
        </header>

        <div className="guides-grid">
          {GUIDES.map((guide) => (
            <GuideCard guide={guide} lang={lang} key={guide.slug} />
          ))}
        </div>

        <section className="guide-cta">
          <h2 className="guide-cta__title">{t(lang, "guideCtaTitle")}</h2>
          <p className="guide-cta__text">{t(lang, "guideCtaText")}</p>
          <Link className="learn-cta" to="/courses/programming-basics-ar">
            {t(lang, "guideCtaButton")}
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
};

export const GuidePage = () => {
  const { lang } = usePrefs();
  const { guideSlug } = useParams();
  const guide = guideBySlug(guideSlug);

  if (!guide) {
    return (
      <>
        <Top />
        <main className="learnwrap">
          <div className="empty">
            <p className="empty__title">{t(lang, "guideMissing")}</p>
            <Link className="empty__link" to="/guides">
              {t(lang, "guidesTitle")}
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const title = guideLabel(guide.title, lang);
  const description = guideLabel(guide.description, lang);
  const path = `/guides/${guide.slug}`;
  const related = (guide.next || []).map((slug) => guideBySlug(slug)).filter(Boolean);

  return (
    <>
      <Helmet>
        <title>{`${title} | ${SITE_NAME}`}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={absolute(path)} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={absolute(path)} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="article:modified_time" content={guide.updated} />
        <script type="application/ld+json">
          {ld(
            articleLd({
              title,
              description,
              path,
              minutes: guide.minutes,
              updated: guide.updated,
            })
          )}
        </script>
        <script type="application/ld+json">
          {ld(
            breadcrumbList([
              { name: "ByPen", path: "/" },
              { name: t(lang, "guidesTitle"), path: "/guides" },
              { name: title, path },
            ])
          )}
        </script>
        {guide.faq && guide.faq.length ? (
          <script type="application/ld+json">{ld(faqLd(guide.faq))}</script>
        ) : null}
      </Helmet>
      <Top />
      <main className="learnwrap">
        <nav className="course-crumbs">
          <Link to="/">{SITE_NAME}</Link>
          <span aria-hidden="true">/</span>
          <Link to="/guides">{t(lang, "guidesTitle")}</Link>
          <span aria-hidden="true">/</span>
          <span className="course-crumbs__current">{title}</span>
        </nav>

        <article className="guide" dir="rtl" lang="ar">
          <header className="guide__head">
            {/* كل جزء في عنصر مستقل باتجاهه: خلط العربية بالنص الإنجليزي في
                سطر واحد يعيد ترتيب الأرقام والكلمات بشكل مقلوب. */}
            <p className="guide__meta">
              {guide.tags.map((tag) => (
                <span className="guide__meta-tag" dir="rtl" key={tag}>
                  {tag}
                </span>
              ))}
              <span dir={lang === "ar" ? "rtl" : "ltr"}>{t(lang, "minutes", guide.minutes)}</span>
              <span dir={lang === "ar" ? "rtl" : "ltr"}>
                {t(lang, "updatedOn")} {guide.updated}
              </span>
            </p>
            <h1 className="feed__title">{title}</h1>
            <p className="guide__lead">{description}</p>
          </header>

          <nav className="guide__toc" aria-label={t(lang, "guideToc")}>
            <ol>
              {guide.sections.map((section, index) => (
                <li key={section.h}>
                  <a href={`#s-${index + 1}`}>{section.h}</a>
                </li>
              ))}
            </ol>
          </nav>

          {guide.sections.map((section, index) => (
            <section className="guide__section" id={`s-${index + 1}`} key={section.h}>
              <h2 className="guide__h">{section.h}</h2>
              {(section.p || []).map((paragraph) => (
                <p className="guide__p" key={paragraph.slice(0, 40)}>
                  {paragraph}
                </p>
              ))}
              {section.list ? (
                <ul className="guide__list">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.code ? (
                <pre className="guide__code" dir="ltr">
                  <code>{section.code}</code>
                </pre>
              ) : null}
              {section.tip ? <p className="guide__tip">{section.tip}</p> : null}
            </section>
          ))}

          {guide.faq && guide.faq.length ? (
            <section className="guide__section">
              <h2 className="guide__h">{t(lang, "guideFaq")}</h2>
              <dl className="guide__faq">
                {guide.faq.map((item) => (
                  <div className="guide__faq-item" key={item.q}>
                    <dt>{item.q}</dt>
                    <dd>{item.a}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}
        </article>

        <section className="guide-cta">
          <h2 className="guide-cta__title">{t(lang, "guideCtaTitle")}</h2>
          <p className="guide-cta__text">{t(lang, "guideCtaText")}</p>
          <div className="guide-cta__actions">
            <Link className="learn-cta" to="/courses/programming-basics-ar">
              {t(lang, "guideCtaButton")}
            </Link>
            <Link className="learn-cta learn-cta--ghost" to="/learn/html">
              {t(lang, "guideCtaTrack")}
            </Link>
            <Link className="learn-cta learn-cta--ghost" to="/explain">
              {t(lang, "explainNav")}
            </Link>
          </div>
        </section>

        {related.length ? (
          <section className="guide-related">
            <h2 className="lesson-list__title">{t(lang, "relatedGuides")}</h2>
            <div className="guides-grid">
              {related.map((item) => (
                <GuideCard guide={item} lang={lang} key={item.slug} />
              ))}
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
    </>
  );
};

export const guideCount = GUIDES.length;
export const guideUrls = () => GUIDES.map((guide) => `/guides/${guide.slug}`);
export { SITE_URL };
