import React from "react";

// صفحة المحفظة كما يراها من يفتح الرابط، وكما تظهر في المعاينة أثناء التعبئة.
// نفس المكوّن في الحالتين، فلا تختلف المعاينة عن المنشور.
export const PortfolioPage = ({ data, images, lang = "ar", preview = false }) => {
  const accent = /^#[0-9a-fA-F]{6}$/.test(String(data.accent || "")) ? data.accent : "#2563eb";
  const photo = (images && images.photo) || "";
  const projects = (data.projects || []).filter(
    (item) => item && (item.title || item.desc || item.image || item.link)
  );
  const links = (data.links || []).filter((item) => item && item.url);
  const hasAnything = String(data.name || "").trim() || String(data.bio || "").trim() || projects.length;

  return (
    <article className={`pf ${preview ? "pf--preview" : ""}`} style={{ "--pf-accent": accent }} dir="rtl">
      {!hasAnything ? (
        <p className="pf__empty">اكتب اسمك أولًا، وسترى المحفظة تتكوّن هنا.</p>
      ) : null}

      <header className="pf__hero">
        {photo ? <img className="pf__photo" src={photo} alt="" /> : null}
        <div className="pf__intro">
          <h1 className="pf__name" dir="auto">
            {data.name || ""}
          </h1>
          {data.headline ? (
            <p className="pf__headline" dir="auto">
              {data.headline}
            </p>
          ) : null}
          {data.bio ? (
            <p className="pf__bio" dir="auto">
              {data.bio}
            </p>
          ) : null}
          {data.email || links.length ? (
            <div className="pf__contact">
              {data.email ? (
                <a className="pf__chip" href={`mailto:${data.email}`} dir="ltr">
                  {data.email}
                </a>
              ) : null}
              {links.map((link, index) => (
                <a className="pf__chip" key={index} href={link.url} target="_blank" rel="noreferrer nofollow" dir="auto">
                  {link.label || link.url.replace(/^https?:\/\//, "")}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </header>

      {projects.length ? (
        <section className="pf__works">
          <h2 className="pf__works-title">{lang === "en" ? "Selected work" : "أعمال مختارة"}</h2>
          <div className="pf__grid">
            {projects.map((project, index) => (
              <article className="pf__card" key={index}>
                {project.image ? (
                  <div className="pf__shot">
                    <img src={project.image} alt="" loading="lazy" />
                  </div>
                ) : null}
                <div className="pf__card-body">
                  {project.title ? (
                    <h3 className="pf__card-title" dir="auto">
                      {project.title}
                    </h3>
                  ) : null}
                  {project.desc ? (
                    <p className="pf__card-text" dir="auto">
                      {project.desc}
                    </p>
                  ) : null}
                  {project.link ? (
                    <a className="pf__card-link" href={project.link} target="_blank" rel="noreferrer nofollow">
                      {project.link.replace(/^https?:\/\//, "").slice(0, 42)}
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {!preview ? (
        <footer className="pf__foot">
          <a href="/tools/portfolio">أُنشئت بـ ByPen</a>
        </footer>
      ) : null}
    </article>
  );
};

export default PortfolioPage;
