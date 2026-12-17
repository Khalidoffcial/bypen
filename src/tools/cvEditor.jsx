import React, { useEffect, useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import Top from "../compontants/top.jsx";
import Footer from "../compontants/footer.jsx";
import { usePrefs } from "../compontants/prefs.jsx";
import { OG_IMAGE, absolute } from "../seo.js";
import { t } from "./strings.js";
import CvPaper from "./cvPaper.jsx";
import FitPaper from "./fitPaper.jsx";
import ShareBox from "./shareBox.jsx";
import { clearDraft, readDraft, shrinkImage, writeDraft } from "./share.js";
import "./tools.css";

const DRAFT_KEY = "bypen.cv.draft";
const LINKS_KEY = "bypen.cv.links";

const ACCENTS = ["#2563eb", "#0f766e", "#7c3aed", "#b45309", "#be123c", "#334155"];

const emptyJob = () => ({ role: "", org: "", from: "", to: "", bullets: "" });
const emptySchool = () => ({ degree: "", org: "", from: "", to: "", note: "" });
const emptyLanguage = () => ({ name: "", level: "" });

const BLANK = {
  name: "",
  title: "",
  phone: "",
  email: "",
  city: "",
  link: "",
  summary: "",
  experience: [emptyJob()],
  education: [emptySchool()],
  skills: "",
  languages: [emptyLanguage()],
  accent: "#2563eb",
  layout: "classic",
  dir: "rtl",
  photo: "",
};

const Field = ({ label, value, onChange, type = "text", placeholder = "", hint = "", dir }) => (
  <label className="tb-field">
    <span className="tb-field__label">{label}</span>
    <input
      className="tb-input"
      type={type}
      value={value}
      placeholder={placeholder}
      dir={dir}
      onChange={(event) => onChange(event.target.value)}
    />
    {hint ? <span className="tb-field__hint">{hint}</span> : null}
  </label>
);

const Area = ({ label, value, onChange, rows = 4, hint = "" }) => (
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

const CvEditor = () => {
  const { lang } = usePrefs();
  const [draft, setDraft] = useState(() => ({ ...BLANK, ...readDraft(DRAFT_KEY, {}) }));
  const [photoError, setPhotoError] = useState("");
  const [busyPhoto, setBusyPhoto] = useState(false);
  const fileRef = useRef(null);

  // المسودة تُحفظ تلقائيًا: نموذج طويل لا يجوز أن يضيع بتحديث الصفحة.
  useEffect(() => {
    const timer = window.setTimeout(() => writeDraft(DRAFT_KEY, draft), 400);
    return () => window.clearTimeout(timer);
  }, [draft]);

  const setField = (key, value) => setDraft((current) => ({ ...current, [key]: value }));

  const setItem = (listName, index, key, value) =>
    setDraft((current) => {
      const rows = current[listName].map((item, position) => (position === index ? { ...item, [key]: value } : item));
      return { ...current, [listName]: rows };
    });

  const addItem = (listName, factory) =>
    setDraft((current) => ({ ...current, [listName]: [...current[listName], factory()] }));

  const removeItem = (listName, index) =>
    setDraft((current) => ({
      ...current,
      [listName]: current[listName].filter((_, position) => position !== index),
    }));

  const pickPhoto = async (file) => {
    if (!file) return;
    setPhotoError("");
    setBusyPhoto(true);
    try {
      const result = await shrinkImage(file, { square: true, max: 420, quality: 0.85 });
      setField("photo", result.dataUrl);
    } catch (error) {
      setPhotoError(error && error.message === "too_large" ? t(lang, "fileTooBig") : t(lang, "badFile"));
    } finally {
      setBusyPhoto(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const paperData = useMemo(() => {
    const { photo, ...rest } = draft;
    return rest;
  }, [draft]);

  const images = useMemo(() => (draft.photo ? { photo: draft.photo } : {}), [draft.photo]);

  const prepare = async () => {
    const { photo, ...rest } = draft;
    return {
      data: rest,
      images: photo ? [{ slot: "photo", dataUrl: photo }] : [],
    };
  };

  const clearAll = () => {
    clearDraft(DRAFT_KEY);
    setDraft({ ...BLANK });
    setPhotoError("");
  };

  return (
    <>
      <Helmet>
        <title>{`${t(lang, "cvTitle")} | ByPen`}</title>
        <meta name="description" content={t(lang, "cvSub")} />
        <link rel="canonical" href={absolute("/tools/cv")} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:url" content={absolute("/tools/cv")} />
        <meta property="og:type" content="website" />
      </Helmet>
      <Top />
      <main className="tb-shell">
        <header className="feed__head tb-head">
          <div>
            <p className="feed__eyebrow">{t(lang, "cvEyebrow")}</p>
            <h1 className="feed__title">{t(lang, "cvTitle")}</h1>
            <p className="feed__sub">{t(lang, "cvSub")}</p>
            {/* على الهاتف تبقى هاتان الحركتان في الأعلى: النموذج طويل، والمعاينة في الأسفل. */}
            <div className="tb-head__actions no-print">
              <button className="tb-btn tb-btn--primary" type="button" onClick={() => window.print()}>
                {t(lang, "downloadPdf")}
              </button>
              <a className="tb-btn" href="#share">
                {t(lang, "getLink")}
              </a>
            </div>
          </div>
        </header>

        <div className="tb-grid">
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
                <div className="tb-photo__frame" aria-hidden={!draft.photo}>
                  {draft.photo ? <img src={draft.photo} alt="" /> : <span className="tb-photo__empty" />}
                </div>
                <div className="tb-photo__side">
                  <input
                    ref={fileRef}
                    className="tb-hidden-file"
                    type="file"
                    accept="image/*"
                    onChange={(event) => pickPhoto(event.target.files && event.target.files[0])}
                  />
                  <div className="tb-row">
                    <button className="tb-btn" type="button" onClick={() => fileRef.current && fileRef.current.click()} disabled={busyPhoto}>
                      {t(lang, "uploadPhoto")}
                    </button>
                    {draft.photo ? (
                      <button className="tb-linkbtn" type="button" onClick={() => setField("photo", "")}>
                        {t(lang, "removePhoto")}
                      </button>
                    ) : null}
                  </div>
                  <p className="tb-field__hint">{photoError || t(lang, "photoNote")}</p>
                </div>
              </div>

              <div className="tb-two">
                <Field label={t(lang, "name")} value={draft.name} onChange={(value) => setField("name", value)} />
                <Field label={t(lang, "jobTitle")} value={draft.title} onChange={(value) => setField("title", value)} />
                <Field label={t(lang, "phone")} value={draft.phone} onChange={(value) => setField("phone", value)} dir="ltr" />
                <Field label={t(lang, "email")} value={draft.email} onChange={(value) => setField("email", value)} dir="ltr" />
                <Field label={t(lang, "city")} value={draft.city} onChange={(value) => setField("city", value)} />
                <Field label={t(lang, "link")} value={draft.link} onChange={(value) => setField("link", value)} dir="ltr" />
              </div>
            </Card>

            <Card title={t(lang, "sectionSummary")}>
              <Area label={t(lang, "summary")} value={draft.summary} onChange={(value) => setField("summary", value)} rows={4} />
            </Card>

            <Card
              title={t(lang, "sectionExperience")}
              actions={
                <button className="tb-linkbtn" type="button" onClick={() => addItem("experience", emptyJob)}>
                  {t(lang, "add")}
                </button>
              }
            >
              {draft.experience.map((item, index) => (
                <div className="tb-repeat" key={index}>
                  <div className="tb-two">
                    <Field label={t(lang, "role")} value={item.role} onChange={(value) => setItem("experience", index, "role", value)} />
                    <Field label={t(lang, "org")} value={item.org} onChange={(value) => setItem("experience", index, "org", value)} />
                    <Field label={t(lang, "from")} value={item.from} onChange={(value) => setItem("experience", index, "from", value)} />
                    <Field label={t(lang, "to")} value={item.to} onChange={(value) => setItem("experience", index, "to", value)} />
                  </div>
                  <Area
                    label={t(lang, "bullets")}
                    value={item.bullets}
                    onChange={(value) => setItem("experience", index, "bullets", value)}
                    rows={4}
                  />
                  {draft.experience.length > 1 ? (
                    <button className="tb-linkbtn tb-linkbtn--danger" type="button" onClick={() => removeItem("experience", index)}>
                      {t(lang, "remove")}
                    </button>
                  ) : null}
                </div>
              ))}
            </Card>

            <Card
              title={t(lang, "sectionEducation")}
              actions={
                <button className="tb-linkbtn" type="button" onClick={() => addItem("education", emptySchool)}>
                  {t(lang, "add")}
                </button>
              }
            >
              {draft.education.map((item, index) => (
                <div className="tb-repeat" key={index}>
                  <div className="tb-two">
                    <Field label={t(lang, "degree")} value={item.degree} onChange={(value) => setItem("education", index, "degree", value)} />
                    <Field label={t(lang, "school")} value={item.org} onChange={(value) => setItem("education", index, "org", value)} />
                    <Field label={t(lang, "from")} value={item.from} onChange={(value) => setItem("education", index, "from", value)} />
                    <Field label={t(lang, "to")} value={item.to} onChange={(value) => setItem("education", index, "to", value)} />
                  </div>
                  <Field label={t(lang, "note")} value={item.note} onChange={(value) => setItem("education", index, "note", value)} />
                  {draft.education.length > 1 ? (
                    <button className="tb-linkbtn tb-linkbtn--danger" type="button" onClick={() => removeItem("education", index)}>
                      {t(lang, "remove")}
                    </button>
                  ) : null}
                </div>
              ))}
            </Card>

            <Card title={t(lang, "sectionSkills")}>
              <Area
                label={t(lang, "sectionSkills")}
                value={draft.skills}
                onChange={(value) => setField("skills", value)}
                rows={3}
                hint={t(lang, "skillsHint")}
              />
            </Card>

            <Card
              title={t(lang, "sectionLanguages")}
              actions={
                <button className="tb-linkbtn" type="button" onClick={() => addItem("languages", emptyLanguage)}>
                  {t(lang, "add")}
                </button>
              }
            >
              {draft.languages.map((item, index) => (
                <div className="tb-two" key={index}>
                  <Field label={t(lang, "languageName")} value={item.name} onChange={(value) => setItem("languages", index, "name", value)} />
                  <Field label={t(lang, "languageLevel")} value={item.level} onChange={(value) => setItem("languages", index, "level", value)} />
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
                <div className="tb-look__block">
                  <span className="tb-field__label">{t(lang, "layout")}</span>
                  <div className="tb-chips">
                    {[
                      ["classic", t(lang, "layoutClassic")],
                      ["sidebar", t(lang, "layoutSidebar")],
                      ["compact", t(lang, "layoutCompact")],
                    ].map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        className={`tb-chip ${draft.layout === value ? "is-on" : ""}`}
                        onClick={() => setField("layout", value)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="tb-look__block">
                  <span className="tb-field__label">Language</span>
                  <div className="tb-chips">
                    {[
                      ["rtl", "عربي"],
                      ["ltr", "English"],
                    ].map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        className={`tb-chip ${draft.dir === value ? "is-on" : ""}`}
                        onClick={() => setField("dir", value)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            <Card title={t(lang, "getLink")} id="share">
              <ShareBox
                kind="cv"
                lang={lang}
                prepare={prepare}
                linkKey={LINKS_KEY}
                blockedReason={draft.name.trim() ? "" : t(lang, "needName")}
              />
            </Card>
          </div>

          <aside className="tb-side">
            <div className="tb-side__bar">
              <button className="tb-btn tb-btn--primary" type="button" onClick={() => window.print()}>
                {t(lang, "downloadPdf")}
              </button>
              <a className="tb-btn" href="#share">
                {t(lang, "getLink")}
              </a>
            </div>
            <p className="tb-side__note">{t(lang, "downloadPdfHint")}</p>
            <FitPaper>
              <CvPaper data={paperData} images={images} lang={lang} placeholder={t(lang, "emptyPreview")} />
            </FitPaper>
            <p className="tb-side__note">{t(lang, "previewScaleNote")}</p>
          </aside>
        </div>

        {/* نسخة الطباعة: هي وحدها تظهر على الورق، فالمعاينة على الهاتف قد تكون مصغّرة أو بعيدة. */}
        <div className="cv-printonly" aria-hidden="true">
          <CvPaper data={paperData} images={images} lang={lang} />
        </div>
      </main>
      <Footer />
    </>
  );
};

export default CvEditor;
