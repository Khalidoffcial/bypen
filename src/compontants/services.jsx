import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Top from "./top.jsx";
import Footer from "./footer.jsx";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";
import { SITE_NAME, OG_IMAGE, absolute, breadcrumbList, faqLd, ld } from "../seo.js";

// رابط واتساب مبني بالرسالة نفسها التي تصل لصاحب الموقع.
// لتغيير النص، أعد توليد الرابط بنفس الأداة التي أنشأته ولا تكتبه بيدك.
const WHATSAPP_URL =
  "https://wa.me/201014647014?text=%D9%85%D8%B1%D8%AD%D8%A8%D9%8B%D8%A7%D8%8C+%D9%88%D8%B5%D9%84%D8%AA+%D9%85%D9%86+%D9%85%D9%88%D9%82%D8%B9+ByPen+%D9%88%D8%A3%D8%B1%D9%8A%D8%AF+%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1+%D8%B9%D9%86+%D8%B9%D9%85%D9%84+%D8%B5%D9%81%D8%AD%D8%A9+%D9%88%D9%8A%D8%A8.";

// موعد الرد: يظهر للزائر بصراحة، حتى لا ينتظر ردًا لا يأتي.
// عدّل الجملة وحدها عند تغيّر الموعد.
const REPLY_NOTE = "أستقبل الطلبات الآن، وأبدأ الرد والعمل من منتصف مارس 2027.";

const ServicesPage = () => {
  const { lang } = usePrefs();
  const title = t(lang, "servicesTitle");
  const description = t(lang, "servicesSub");

  const services = [
    {
      h: "صفحة تعريفية لمشروع أو محل",
      p: "صفحة واحدة تعمل على الهاتف: من أنتم، ماذا تقدمون، صور، ووسيلة تواصل. مناسبة لمحل جديد أو مشروع صغير يحتاج وجودًا على الإنترنت بلا تعقيد.",
    },
    {
      h: "تحويل تصميم إلى صفحة حقيقية",
      p: "لديك تصميم جاهز (صورة من Canva أو Figma) وتريد صفحة HTML وCSS مطابقة تعمل على كل الشاشات، بلا إطار ثقيل ولا اشتراك شهري.",
    },
    {
      h: "إصلاح صفحة موجودة",
      p: "الصفحة لا تظهر جيدًا على الهاتف، أو زر لا يعمل، أو شيء انكسر بعد تعديل. أصلح المشكلة وأشرح سببها في سطرين.",
    },
    {
      h: "مراجعة كود لمبتدئ",
      p: "كتبت مشروعك الأول وتريد من يقرأه ويقول لك ما الذي يجب إصلاحه قبل أن تشاركه. ملاحظات مكتوبة، بلا تجريح وبلا إعادة كتابة كاملة.",
    },
  ];

  const steps = [
    "أرسل وصفًا قصيرًا لما تحتاجه على واتساب، ومعك صورة أو رابط إن وُجد.",
    "أرد بسعر واضح ومدة تسليم، قبل أي دفع.",
    "نصف المبلغ مقدمًا، والباقي عند التسليم.",
    "تعديل واحد مجاني بعد التسليم، ثم نغلق العمل.",
  ];

  const faq = [
    {
      q: "كيف أدفع؟",
      a: "بإنستاباي أو فودافون كاش داخل مصر. لا أحتاج بطاقة دولية، ولا أطلب أي بيانات بنكية.",
    },
    {
      q: "كم يستغرق العمل؟",
      a: "من ثلاثة إلى سبعة أيام حسب حجم الصفحة، ويُحدَّد في الرد الأول قبل البدء.",
    },
    {
      q: "هل تعمل على مواقع كبيرة؟",
      a: "لا. أعمل على صفحات ومشاريع صغيرة واضحة الحدود، لأنها ما أستطيع إنجازه بجودة في وقت قصير.",
    },
    {
      q: "هل تأخذ نسبة من الأرباح؟",
      a: "لا. سعر ثابت يُتفق عليه قبل البدء، والموقع ملكك بعد التسليم.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>{`${title} | ${SITE_NAME}`}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={absolute("/services")} />
        <meta property="og:title" content={`${title} | ${SITE_NAME}`} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={absolute("/services")} />
        <meta property="og:image" content={OG_IMAGE} />
        <script type="application/ld+json">
          {ld({
            "@context": "https://schema.org",
            "@type": "Service",
            name: title,
            description,
            serviceType: "تصميم وبناء صفحات ويب",
            areaServed: "EG",
            availableChannel: {
              "@type": "ServiceChannel",
              serviceUrl: WHATSAPP_URL,
              servicePhone: "+201014647014",
            },
            provider: { "@type": "Organization", name: SITE_NAME, url: absolute("/") },
            offers: { "@type": "Offer", priceCurrency: "EGP", availability: "https://schema.org/InStock" },
          })}
        </script>
        <script type="application/ld+json">
          {ld(
            breadcrumbList([
              { name: "ByPen", path: "/" },
              { name: title, path: "/services" },
            ])
          )}
        </script>
        <script type="application/ld+json">{ld(faqLd(faq))}</script>
      </Helmet>
      <Top />
      <main className="learnwrap">
        <nav className="course-crumbs">
          <Link to="/">{SITE_NAME}</Link>
          <span aria-hidden="true">/</span>
          <span className="course-crumbs__current">{title}</span>
        </nav>

        <header className="feed__head">
          <div>
            <p className="feed__eyebrow">{t(lang, "servicesEyebrow")}</p>
            <h1 className="feed__title">{title}</h1>
            <p className="feed__sub">{description}</p>
          </div>
        </header>

        <p className="services-note">{REPLY_NOTE}</p>

        <div className="services-grid">
          {services.map((service) => (
            <section className="services-card" key={service.h}>
              <h2 className="services-card__title">{service.h}</h2>
              <p className="services-card__text">{service.p}</p>
            </section>
          ))}
        </div>

        <section className="guide__section">
          <h2 className="guide__h">كيف يسير الطلب</h2>
          <ol className="guide__list">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="guide__section">
          <h2 className="guide__h">أسئلة متكررة</h2>
          <dl className="guide__faq">
            {faq.map((item) => (
              <div className="guide__faq-item" key={item.q}>
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="guide-cta">
          <h2 className="guide-cta__title">أرسل طلبك على واتساب</h2>
          <p className="guide-cta__text">
            اكتب في رسالة واحدة: ما تحتاجه، وهل لديك تصميم أو نصوص جاهزة، والموعد الذي تريده.
          </p>
          <a className="learn-cta" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            {t(lang, "servicesCta")}
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ServicesPage;
