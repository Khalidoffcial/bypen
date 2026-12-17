import React from "react";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";

// مساحة إعلانية قابلة لإعادة الاستخدام. العنوان والسطر والرابط تأتي من حملة
// حقيقية في SPONSORED، ولا يوجد معلن بعد، فالبطاقة تعرض مساحة متاحة فقط.
// لا يوضع هنا أي رابط بالعمولة قبل الاشتراك في برنامج، ولا اسم معلن مخترع.

// وجهة التواصل للإعلان: بريد أو صفحة تواصل. عندما تُملأ يصبح للبطاقة رابط.
// اتركها فارغة حتى يوجد عنوان حقيقي، فلا نضع رابطًا مخترعًا على الموقع.
export const AD_ENQUIRY_URL = "";

// الحملات الحقيقية فقط، مفتاحها موضع البطاقة:
// home: { title: "اسم المعلن", body: "سطر واحد عن العرض.", href: "https://…", cta: "زيارة الموقع" },
export const SPONSORED = {
  home: null,
  article: null,
};

const Sponsored = ({ slot = "home", className = "" }) => {
  const { lang } = usePrefs();
  const campaign = SPONSORED[slot] || null;
  const href = campaign && campaign.href ? campaign.href : AD_ENQUIRY_URL;
  const title = campaign ? campaign.title : t(lang, "sponsoredTitle");
  const body = campaign ? campaign.body : t(lang, "sponsoredBody");
  const cta = (campaign && campaign.cta) || t(lang, "sponsoredCta");
  const label = t(lang, "sponsored");
  const classes = `sponsored ${className}`.trim();

  const inner = (
    <>
      <span className="sponsored__label">{label}</span>
      <span className="sponsored__title">{title}</span>
      <span className="sponsored__body">{body}</span>
      {href ? <span className="sponsored__cta">{cta}</span> : null}
    </>
  );

  if (href) {
    return (
      <a
        className={classes}
        href={href}
        target="_blank"
        rel="noopener noreferrer sponsored"
        aria-label={label}
      >
        {inner}
      </a>
    );
  }

  return (
    <aside className={classes} aria-label={label}>
      {inner}
    </aside>
  );
};

export default Sponsored;
