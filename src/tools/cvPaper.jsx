import React from "react";

// ورقة السيرة: مكوّن واحد يرسم المستند كما يُطبع، ويستخدمه المحرّر (معاينة)
// وصفحة الرابط العام (عرض وطباعة) معًا، فلا يختلف ما يراه الزائر عمّا يطبعه.
// المقاس A4 ثابت هنا، والتصغير للشاشة يقع على الغلاف لا على الورقة.
export const A4_WIDTH_PX = 794; // 210mm عند 96dpi

const splitSkills = (value) =>
  String(value || "")
    .split(/[\n,،]+/)
    .map((item) => item.trim())
    .filter(Boolean);

const splitLines = (value) =>
  String(value || "")
    .split("\n")
    .map((item) => item.replace(/^[-•*]\s*/, "").trim())
    .filter(Boolean);

const dates = (from, to) => {
  const left = String(from || "").trim();
  const right = String(to || "").trim();
  if (left && right) return `${left} — ${right}`;
  return left || right;
};

const Section = ({ title, children, className = "" }) =>
  children ? (
    <section className={`cv-sec ${className}`.trim()}>
      <h2 className="cv-sec__title">{title}</h2>
      <div className="cv-sec__body">{children}</div>
    </section>
  ) : null;

const Contact = ({ data, lang }) => {
  const items = [];
  if (data.phone) {
    items.push({ key: "phone", text: data.phone, href: `tel:${String(data.phone).replace(/[^\d+]/g, "")}` });
  }
  if (data.email) items.push({ key: "email", text: data.email, href: `mailto:${data.email}` });
  if (data.city) items.push({ key: "city", text: data.city });
  if (data.link) {
    items.push({ key: "link", text: String(data.link).replace(/^https?:\/\//i, ""), href: data.link });
  }
  if (!items.length) return null;
  return (
    <ul className="cv-contact">
      {items.map((item) => (
        <li key={item.key} className="cv-contact__item" dir="auto">
          {item.href ? <a href={item.href}>{item.text}</a> : item.text}
        </li>
      ))}
    </ul>
  );
};

const Experience = ({ items, lang }) => {
  const rows = (items || []).filter((item) => item && (item.role || item.org || item.bullets));
  if (!rows.length) return null;
  return (
    <ol className="cv-list">
      {rows.map((item, index) => {
        const bullets = splitLines(item.bullets);
        return (
          <li className="cv-item" key={index}>
            <div className="cv-item__head">
              <span className="cv-item__title" dir="auto">
                {item.role || item.org}
              </span>
              {item.role && item.org ? (
                <span className="cv-item__org" dir="auto">
                  {item.org}
                </span>
              ) : null}
              <span className="cv-item__dates" dir="ltr">
                {dates(item.from, item.to)}
              </span>
            </div>
            {bullets.length ? (
              <ul className="cv-bullets">
                {bullets.map((line, lineIndex) => (
                  <li key={lineIndex} dir="auto">
                    {line}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
};

const Education = ({ items }) => {
  const rows = (items || []).filter((item) => item && (item.degree || item.org));
  if (!rows.length) return null;
  return (
    <ol className="cv-list">
      {rows.map((item, index) => (
        <li className="cv-item" key={index}>
          <div className="cv-item__head">
            <span className="cv-item__title" dir="auto">
              {item.degree || item.org}
            </span>
            {item.degree && item.org ? (
              <span className="cv-item__org" dir="auto">
                {item.org}
              </span>
            ) : null}
            <span className="cv-item__dates" dir="ltr">
              {dates(item.from, item.to)}
            </span>
          </div>
          {item.note ? (
            <p className="cv-item__note" dir="auto">
              {item.note}
            </p>
          ) : null}
        </li>
      ))}
    </ol>
  );
};

const Skills = ({ value, chips = false }) => {
  const rows = splitSkills(value);
  if (!rows.length) return null;
  if (chips) {
    return (
      <ul className="cv-chips">
        {rows.map((row, index) => (
          <li className="cv-chip" key={`${row}-${index}`} dir="auto">
            {row}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="cv-inline">
      {rows.map((row, index) => (
        <li key={`${row}-${index}`} dir="auto">
          {row}
        </li>
      ))}
    </ul>
  );
};

const Languages = ({ items, chips = false }) => {
  const rows = (items || []).filter((item) => item && item.name);
  if (!rows.length) return null;
  if (chips) {
    return (
      <ul className="cv-chips">
        {rows.map((item, index) => (
          <li className="cv-chip" key={index} dir="auto">
            {item.name}
            {item.level ? ` · ${item.level}` : ""}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="cv-inline cv-inline--dot">
      {rows.map((item, index) => (
        <li key={index} dir="auto">
          <strong>{item.name}</strong>
          {item.level ? ` · ${item.level}` : ""}
        </li>
      ))}
    </ul>
  );
};

const Photo = ({ src, size = "cv-photo" }) =>
  src ? (
    <img className={size} src={src} alt="" width="100%" height="100%" />
  ) : null;

export const CvPaper = ({ data, images, lang = "ar", placeholder = "" }) => {
  const accent = /^#[0-9a-fA-F]{6}$/.test(String(data.accent || "")) ? data.accent : "#2563eb";
  const layout = ["classic", "sidebar", "compact"].includes(data.layout) ? data.layout : "classic";
  const dir = data.dir === "ltr" ? "ltr" : "rtl";
  const photo = (images && images.photo) || "";

  const summary = String(data.summary || "").trim();
  // الأقسام الفارغة لا تُرسم: عنوان بلا محتوى أسوأ من غياب العنوان.
  const has = {
    summary: Boolean(summary),
    experience: (data.experience || []).some((item) => item && (item.role || item.org || item.bullets)),
    education: (data.education || []).some((item) => item && (item.degree || item.org || item.note)),
    skills: splitSkills(data.skills).length > 0,
    languages: (data.languages || []).some((item) => item && item.name),
  };
  const hasAnything =
    String(data.name || "").trim() ||
    String(data.title || "").trim() ||
    summary ||
    has.experience ||
    has.education ||
    has.skills ||
    has.languages;

  return (
    <article
      className={`cv-paper cv-paper--${layout}`}
      dir={dir}
      style={{ "--cv-accent": accent }}
      lang={dir === "rtl" ? "ar" : "en"}
    >
      {!hasAnything && placeholder ? (
        <p className="cv-paper__empty">{placeholder}</p>
      ) : null}

      <header className="cv-head">
        {layout === "sidebar" ? null : <Photo src={photo} />}
        <div className="cv-head__text">
          <h1 className="cv-name" dir="auto">
            {data.name || (placeholder ? "" : "—")}
          </h1>
          {data.title ? (
            <p className="cv-role" dir="auto">
              {data.title}
            </p>
          ) : null}
          {layout !== "sidebar" ? <Contact data={data} lang={lang} /> : null}
        </div>
      </header>

      {layout === "sidebar" ? (
        <div className="cv-columns">
          <aside className="cv-side">
            <Photo src={photo} />
            <Contact data={data} lang={lang} />
            {has.skills ? (
              <Section title={lang === "en" ? "Skills" : "المهارات"}>
                <Skills value={data.skills} chips />
              </Section>
            ) : null}
            {has.languages ? (
              <Section title={lang === "en" ? "Languages" : "اللغات"}>
                <Languages items={data.languages} chips />
              </Section>
            ) : null}
          </aside>
          <div className="cv-main">
            {has.summary ? (
              <Section title={lang === "en" ? "Summary" : "نبذة"}>
                <p dir="auto">{summary}</p>
              </Section>
            ) : null}
            {has.experience ? (
              <Section title={lang === "en" ? "Experience" : "الخبرة"}>
                <Experience items={data.experience} lang={lang} />
              </Section>
            ) : null}
            {has.education ? (
              <Section title={lang === "en" ? "Education" : "التعليم"}>
                <Education items={data.education} />
              </Section>
            ) : null}
          </div>
        </div>
      ) : (
        <div className="cv-body">
          {has.summary ? (
            <Section title={lang === "en" ? "Summary" : "نبذة"}>
              <p dir="auto">{summary}</p>
            </Section>
          ) : null}
          {has.experience ? (
            <Section title={lang === "en" ? "Experience" : "الخبرة"}>
              <Experience items={data.experience} lang={lang} />
            </Section>
          ) : null}
          {has.education ? (
            <Section title={lang === "en" ? "Education" : "التعليم"}>
              <Education items={data.education} />
            </Section>
          ) : null}
          {has.skills ? (
            <Section title={lang === "en" ? "Skills" : "المهارات"}>
              <Skills value={data.skills} chips={layout === "compact"} />
            </Section>
          ) : null}
          {has.languages ? (
            <Section title={lang === "en" ? "Languages" : "اللغات"}>
              <Languages items={data.languages} />
            </Section>
          ) : null}
        </div>
      )}
    </article>
  );
};

export default CvPaper;
