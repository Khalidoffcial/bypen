import React from "react";
import { Link } from "react-router-dom";
import { TRACKS, label, trackMinutes } from "../learn/index.js";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";

// شريط المكتبة على الرئيسية: أكبر محتوى في الموقع لم يكن له مدخل من الصفحة الأولى.
// كل مسار يظهر بعدد فصوله ومدته، ويظهر عدد الفصول المنجزة لمن بدأ.
// التقدّم محفوظ تحت مفتاح واحد: bypen.learn = { [trackId]: { done: [...], last } }
const readDone = (trackId) => {
  try {
    const raw = window.localStorage.getItem("bypen.learn");
    const parsed = raw ? JSON.parse(raw) : null;
    const entry = parsed && parsed[trackId];
    return entry && Array.isArray(entry.done) ? entry.done.length : 0;
  } catch (error) {
    return 0;
  }
};

const LearnTracksTeaser = () => {
  const { lang } = usePrefs();

  return (
    <section className="panel panel--tracks" aria-labelledby="learn-teaser-title">
      <div className="panel__head">
        <div>
          <p className="panel__eyebrow">{t(lang, "learnEyebrow")}</p>
          <h2 className="panel__title" id="learn-teaser-title">
            {t(lang, "learnTitle")}
          </h2>
        </div>
        <Link className="panel__more" to="/learn">
          {t(lang, "allCheatsheets")}
        </Link>
      </div>
      <ul className="tracks-strip">
        {TRACKS.map((track) => {
          const done = readDone(track.id);
          return (
            <li key={track.id}>
              <Link className="track-chip" to={`/learn/${track.id}`}>
                <span className="track-chip__title">{label(track.title, lang)}</span>
                <span className="track-chip__meta">
                  {t(lang, "trackChapters", track.chapters.length)} · {t(lang, "courseMinutes", trackMinutes(track))}
                </span>
                {done > 0 ? (
                  <span className="track-chip__done">{t(lang, "courseProgress", done, track.chapters.length)}</span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default LearnTracksTeaser;
