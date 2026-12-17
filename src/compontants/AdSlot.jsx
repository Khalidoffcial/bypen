import React, { useEffect, useRef } from "react";

// مساحة إعلان جاهزة لـAdSense، ولا تظهر شيئًا قبل أن يضبط صاحب الموقع معرّفه.
// المتغيران يُضبطان في Vercel: REACT_APP_ADSENSE_CLIENT وREACT_APP_ADSENSE_SLOT.
// ما دام أي منهما فارغًا، يعيد المكوّن null: لا مساحة فارغة ولا طلب خارجي.
const CLIENT = (process.env.REACT_APP_ADSENSE_CLIENT || "").trim();
const DEFAULT_SLOT = (process.env.REACT_APP_ADSENSE_SLOT || "").trim();
const SCRIPT_ID = "adsbygoogle-js";

const loadScript = () => {
  if (typeof document === "undefined") return;
  if (document.getElementById(SCRIPT_ID)) return;
  const script = document.createElement("script");
  script.id = SCRIPT_ID;
  script.async = true;
  script.crossOrigin = "anonymous";
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
    CLIENT
  )}`;
  document.head.appendChild(script);
};

const AdSlot = ({ slot, className = "", label = "إعلان" }) => {
  const ref = useRef(null);
  const slotId = (slot || DEFAULT_SLOT || "").trim();

  useEffect(() => {
    if (!CLIENT || !slotId) return;
    loadScript();
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (error) {
      /* مانع الإعلانات أو تحميل فاشل: لا شيء يظهر، والصفحة تعمل */
    }
  }, [slotId]);

  if (!CLIENT || !slotId) return null;

  return (
    <aside className={`adslot ${className}`.trim()} aria-label={label}>
      <ins
        ref={ref}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={CLIENT}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
};

export const adsEnabled = Boolean(CLIENT && DEFAULT_SLOT);

export default AdSlot;
