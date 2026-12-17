import React, { useEffect, useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import Top from "../compontants/top.jsx";
import Footer from "../compontants/footer.jsx";
import { usePrefs } from "../compontants/prefs.jsx";
import { OG_IMAGE, absolute } from "../seo.js";
import { t } from "./strings.js";
import PortfolioPage from "./portfolioPage.jsx";
import FitPaper from "./fitPaper.jsx";
import ShareBox from "./shareBox.jsx";
import { clearDraft, readDraft, shrinkImage, writeDraft } from "./share.js";
import "./tools.css";

const DRAFT_KEY = "bypen.portfolio.draft";
const LINKS_KEY = "bypen.portfolio.links";
const PREVIEW_WIDTH = 1120;

const ACCENTS = ["#2563eb", "#0f766e", "#7c3aed", "#b45309", "#be123c", "#334155"];

const emptyProject = () => ({ title: "", desc: "", link: "", image: "" });
const emptyLink = () => ({ label: "", url: "" });

const BLANK = {
  name: "",
  headline: "",
  bio: "",
  email: "",
  accent: "#2563eb",
  projects: [emptyProject()],
  links: [emptyLink()],
  photo: "",
};

const Field = ({ label, value, onChange, placeholder = "", dir, hint = "" }) => (
  <label className="tb-field">
    <span className="tb-field__label">{label}</span>
    <input
      className="tb-input"
      type="text"
      value={value}
      placeholder={placeholder}
      dir={dir}
      onChange={(event) => onChange(event.target.value)}
    />
    {hint ? <span className="tb-field__hint">{hint}</span> : null}
  </label>
);

const Area = ({ label, value, onChange, rows = 3, hint = "" }) => (
  <label className="tb-field">
    <span className="tb-field__label">{label}</span>
    <textarea className="tb-input tb-input--area" rows={rows} value={value} onChange={(event) => onChange(event.target.value)} />
    {hint ? <span className="tb-field__hint">{hint}</span> : null}
  </label>
);

const Card = ({ title, children, actions = null, id }) => (
  <section className="tb-card" id={id}>
    <div className="tb-card__head">
      <h2 className="tb-card__title">{title}</h2>
      {actions}
    </div>
    {children}
  </section>
);

const PortfolioEditor = () => {
  const { lang } = usePrefs();
  const [draft, setDraft] = useState(() => ({ ...BLANK, ...readDraft(DRAFT_KEY, {}) }));
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const photoRef = useRef(null);
  const projectRefs = useRef([]);

  useEffect(() => {
    const timer = window.setTimeout(() => writeDraft(DRAFT_KEY, draft), 400);
    return () => window.clearTimeout(timer);
  }, [draft]);

  const setField = (key, value) => setDraft((current) => ({ ...current, [key]: value }));

  const setItem = (listName, index, key, value) =>
    setDraft((current) => ({
      ...current,
      [listName]: current[listName].map((item, position) => (position === index ? { ...item, [key]: value } : item)),
    }));

  const addItem = (listName, factory) =>
    setDraft((current) => ({ ...current, [listName]: [...current[listName], factory()] }));

  const removeItem = (listName, index) =>
    setDraft((current) => ({
      ...current,
      [listName]: current[listName].filter((_, position) => position !== index),
    }));

  const pickImage = async (file, slot) => {
    if (!file) return;
    setError("");
    setBusy(slot);
    try {
      const result =
        slot === "photo"
          ? await shrinkImage(file, { square: true, max: 520, quality: 0.85 })
          : await shrinkImage(file, { max: 1200, quality: 0.82 });
      if (slot === "photo") setField("photo", result.dataUrl);
      else setItem("projects", Number(slot.replace("project-", "")), "image", result.dataUrl);
    } catch (failure) {
      setError(failure && failure.message === "too_large" ? t(lang, "fileTooBig") : t(lang, "badFile"));
    } finally {
      setBusy("");
      if (slot === "photo" && photoRef.current) photoRef.current.value = "";
      const field = projectRefs.current[Number(slot.replace("project-", ""))];
      if (slot !== "photo" && field) field.value = "";
    }
  };

  const pageData = useMemo(() => {
    const { photo, projects, ...rest } = draft;
    return { ...rest, projects: projects.map(({ image, ...project }) => project) };
  }, [draft]);

  const previewImages = useMemo(() => {
    const images = { photo: draft.photo };
    draft.projects.forEach((project, index) => {
      if (project.image) images[`project-${index}`] = project.image;
    });
    return images;
  }, [draft]);

  const prepare = async () => {
    const images = [];
    if (draft.photo) images.push({ slot: "photo", dataUrl: draft.photo });
    draft.projects.forEach((project, index) => {
      if (project.image && project.image.startsWith("data:")) {
        images.push({ slot: `project-${index}`, dataUrl: project.image });
      }
    });
    return { data: pageData, images };
  };

  const clearAll = () => {
    clearDraft(DRAFT_KEY);
    setDraft({ ...BLANK });
    setError("");
  };

  const hasProject = draft.projects.some((project) => project.title || project.desc || project.image || project.link);

  return (
    <>
      <Helmet>
        <title>{`${t(lang, "portfolioTitle")} | ByPen`}</title>
        <meta name="description" content={t(lang, "portfolioSub")} />
        <link rel="canonical" href={absolute("/tools/portfolio")} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:url" content={absolute("/tools/portfolio")} />
        <meta property="og:type" content="website" />
      </Helmet>
      <Top />
      <main className="tb-shell">
        <header className="feed__head tb-head">
          <div>
            <p className="feed__eyebrow">{t(lang, "cvEyebrow")}</p>
            <h1 className="feed__title">{t(lang, "portfolioTitle")}</h1>
            <p className="feed__sub">{t(lang, "portfolioSub")}</p>
            <div className="tb-head__actions no-print">
              <a className="tb-btn tb-btn--primary" href="#share">
                {t(lang, "getLink")}
              </a>
            </div>
          </div>
        </header>

        <div className="tb-grid tb-grid--wide">
          <div className="tb-form">
            <Card
              title={t(lang, "sectionBasics")}
              actions={
                <button className="tb-linkbtn" type="button" onClick={clearAll}>
                  {t(lang, "clearDraft")}
                </button>
              }
            >
              <div className="tb-photo">
                <div className="tb-photo__frame tb-photo__frame--round">
                  {draft.photo ? <img src={draft.photo} alt="" /> : <span className="tb-photo__empty" />}
                </div>
                <div className="tb-photo__side">
                  <input
                    ref={photoRef}
                    className="tb-hidden-file"
                    type="file"
                    accept="image/*"
                    onChange={(event) => pickImage(event.target.files && event.target.files[0], "photo")}
                  />
                  <div className="tb-row">
                    <button className="tb-btn" type="button" onClick={() => photoRef.current && photoRef.current.click()} disabled={busy === "photo"}>
                      {t(lang, "uploadPhoto")}
                    </button>
                    {draft.photo ? (
                      <button className="tb-linkbtn" type="button" onClick={() => setField("photo", "")}>
                        {t(lang, "removePhoto")}
                      </button>
                    ) : null}
                  </div>
                  <p className="tb-field__hint">{t(lang, "photoNote")}</p>
                </div>
              </div>

              <div className="tb-two">
                <Field label={t(lang, "name")} value={draft.name} onChange={(value) => setField("name", value)} />
                <Field label={t(lang, "headline")} value={draft.headline} onChange={(value) => setField("headline", value)} />
                <Field label={t(lang, "email")} value={draft.email} onChange={(value) => setField("email", value)} dir="ltr" />
              </div>
              <Area label={t(lang, "bio")} value={draft.bio} onChange={(value) => setField("bio", value)} rows={5} />
            </Card>

            <Card
              title={t(lang, "works")}
              actions={
                <button className="tb-linkbtn" type="button" onClick={() => addItem("projects", emptyProject)}>
                  {t(lang, "add")}
                </button>
              }
            >
              {error ? <p className="tb-error">{error}</p> : null}
              {draft.projects.map((project, index) => (
                <div className="tb-repeat" key={index}>
                  <div className="tb-project">
                    <div className="tb-project__shot">
                      {project.image ? <img src={project.image} alt="" /> : <span className="tb-project__empty" />}
                    </div>
                    <div className="tb-project__side">
                      <input
                        ref={(node) => {
                          projectRefs.current[index] = node;
                        }}
                        className="tb-hidden-file"
                        type="file"
                        accept="image/*"
                        onChange={(event) => pickImage(event.target.files && event.target.files[0], `project-${index}`)}
                      />
                      <button
                        className="tb-btn"
                        type="button"
                        onClick={() => {
                          const field = projectRefs.current[index];
                          if (field) field.click();
                        }}
                        disabled={busy === `project-${index}`}
                      >
                        {t(lang, "projectImage")}
                      </button>
                      {project.image ? (
                        <button className="tb-linkbtn" type="button" onClick={() => setItem("projects", index, "image", "")}>
                          {t(lang, "removePhoto")}
                        </button>
                      ) : null}
                    </div>
                  </div>
                  <div className="tb-two">
                    <Field label={t(lang, "projectTitle")} value={project.title} onChange={(value) => setItem("projects", index, "title", value)} />
                    <Field label={t(lang, "projectLink")} value={project.link} onChange={(value) => setItem("projects", index, "link", value)} dir="ltr" />
                  </div>
                  <Area label={t(lang, "projectDesc")} value={project.desc} onChange={(value) => setItem("projects", index, "desc", value)} rows={3} />
                  {draft.projects.length > 1 ? (
                    <button className="tb-linkbtn tb-linkbtn--danger" type="button" onClick={() => removeItem("projects", index)}>
                      {t(lang, "remove")}
                    </button>
                  ) : null}
                </div>
              ))}
            </Card>

            <Card
              title={t(lang, "contactLinks")}
              actions={
                <button className="tb-linkbtn" type="button" onClick={() => addItem("links", emptyLink)}>
                  {t(lang, "add")}
                </button>
              }
            >
              {draft.links.map((link, index) => (
                <div className="tb-two" key={index}>
                  <Field label={t(lang, "label")} value={link.label} onChange={(value) => setItem("links", index, "label", value)} />
                  <Field label={t(lang, "url")} value={link.url} onChange={(value) => setItem("links", index, "url", value)} dir="ltr" />
                </div>
              ))}
            </Card>

            <Card title={t(lang, "sectionLook")}>
              <div className="tb-look">
                <div className="tb-look__block">
                  <span className="tb-field__label">{t(lang, "accent")}</span>
                  <div className="tb-swatches">
                    {ACCENTS.map((colour) => (
                      <button
                        key={colour}
                        type="button"
                        className={`tb-swatch ${draft.accent === colour ? "is-on" : ""}`}
                        style={{ background: colour }}
                        aria-label={colour}
                        onClick={() => setField("accent", colour)}
                      />
                    ))}
                    <input
                      className="tb-colour"
                      type="color"
                      value={draft.accent}
                      onChange={(event) => setField("accent", event.target.value)}
                      aria-label={t(lang, "accent")}
                    />
                  </div>
                </div>
              </div>
            </Card>

            <Card title={t(lang, "getLink")} id="share">
              <ShareBox
                kind="portfolio"
                lang={lang}
                prepare={prepare}
                linkKey={LINKS_KEY}
                blockedReason={draft.name.trim() && hasProject ? "" : `${t(lang, "needName")} ${t(lang, "projectsEmpty")}`}
              />
            </Card>
          </div>

          <aside className="tb-side">
            <div className="tb-side__bar">
              <a className="tb-btn tb-btn--primary" href="#share">
                {t(lang, "getLink")}
              </a>
            </div>
            <p className="tb-side__note">{t(lang, "previewScaleNote")}</p>
            <div className="pf-frame">
              <FitPaper width={PREVIEW_WIDTH}>
                <PortfolioPage data={pageData} images={previewImages} lang={lang} preview />
              </FitPaper>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default PortfolioEditor;
