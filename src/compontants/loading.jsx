import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { pendingCount, subscribePending } from "./pending.js";
import "./loading.css";

// أقل مدة يبقى فيها الشريط ظاهرًا: أقصر منها يبدو كنبضة لا كتحميل.
const MIN_VISIBLE_MS = 420;
// سقف الانتظار: لو تعطّل شيء لا يبقى الشريط ثابتًا للأبد.
const MAX_WAIT_MS = 9000;

// شريط تقدم أعلى الصفحة عند كل تنقل، ويبقى ما دام شيء ينتظر بيانات.
export const RouteProgress = () => {
  const location = useLocation();
  const [phase, setPhase] = useState("idle"); // idle | run | done
  const firstRun = useRef(true);

  useEffect(() => {
    // أول رسم ليس تنقلًا: الشريط لا يظهر مع تحميل الصفحة الأولى.
    if (firstRun.current) {
      firstRun.current = false;
      return undefined;
    }

    setPhase("run");
    const startedAt = Date.now();
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      setPhase("done");
      window.setTimeout(() => setPhase("idle"), 360);
    };

    const maybeFinish = () => {
      if (pendingCount() === 0 && Date.now() - startedAt >= MIN_VISIBLE_MS) finish();
      else if (Date.now() - startedAt >= MAX_WAIT_MS) finish();
    };

    const unsubscribe = subscribePending(maybeFinish);
    const timer = window.setInterval(maybeFinish, 90);

    return () => {
      window.clearInterval(timer);
      unsubscribe();
    };
  }, [location.pathname, location.search]);

  return (
    <>
      <div className={`route-progress route-progress--${phase}`} aria-hidden="true">
        <span className="route-progress__bar" />
      </div>
      <span className="visually-hidden" role="status" aria-live="polite">
        {phase === "run" ? "جارٍ التحميل…" : ""}
      </span>
    </>
  );
};

// هيكل عظمي يحل مكان النص قبل وصوله: أسطر بعرض متغيّر بدل مستطيل واحد.
export const Skeleton = ({ lines = 3, media = false, className = "" }) => (
  <div className={`sk ${className}`.trim()} aria-hidden="true">
    {media ? <div className="sk__block" /> : null}
    {Array.from({ length: lines }).map((_, index) => (
      <div
        className="sk__line"
        key={index}
        style={{ width: `${[100, 92, 78, 88, 64][index % 5]}%` }}
      />
    ))}
  </div>
);

// سطر واحد قصير يُقرأ بشرح ما ينتظره، للاستخدام فوق الهيكل العظمي.
export const LoadingNote = ({ children }) => (
  <p className="loading-note" role="status" aria-live="polite">
    <span className="loading-note__dot" aria-hidden="true" />
    {children}
  </p>
);

export default RouteProgress;
