import React, { useState } from "react";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";

// فيديو الدرس: لا يُحمَّل الإطار إلا بعد ضغط الزائر، فالصفحة لا تدفع ثمنه مقدماً.
// المصدر يوتيوب، ويُستخدم نطاق youtube-nocookie، ويظهر عنوان الفيديو وقناته
// حتى يعرف الزائر ما سيشاهده قبل الضغط.
const LessonVideo = ({ video }) => {
  const { lang } = usePrefs();
  const [playing, setPlaying] = useState(false);

  if (!video || !video.id) return null;

  return (
    <figure className="lesson-video">
      {playing ? (
        <div className="lesson-video__frame">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <button
          type="button"
          className="lesson-video__poster"
          onClick={() => setPlaying(true)}
          aria-label={`${t(lang, "playVideo")}: ${video.title}`}
        >
          <img
            className="lesson-video__thumb"
            src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            width="480"
            height="360"
          />
          <span className="lesson-video__play" aria-hidden="true">
            ▶
          </span>
          <span className="lesson-video__meta">
            <span className="lesson-video__label">{t(lang, "lessonVideo")}</span>
            <span className="lesson-video__title" dir="auto">
              {video.title}
            </span>
            <span className="lesson-video__source" dir="auto">
              {video.channel}
            </span>
          </span>
        </button>
      )}
    </figure>
  );
};

export default LessonVideo;
