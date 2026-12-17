import React, { useState } from "react";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";

// مثال الفصل: الكود ظاهر دائمًا، والمعاينة لا تُبنى إلا بعد ضغط "شغّل المثال"،
// فلا تدفع الصفحة ثمن إطار قبل أن يطلبه الزائر.
const DEMO = "<h1>عنوان تجريبي</h1>\n<p>فقرة نص لتجربة التنسيق.</p>\n<button>زر</button>";

const documentFor = (code, kind) => {
  if (kind === "css") {
    return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>body{font-family:system-ui,sans-serif;padding:16px;line-height:1.8;color:#111}${code}</style></head><body>${DEMO}</body></html>`;
  }
  if (kind === "js") {
    return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>body{font-family:ui-monospace,monospace;padding:16px;line-height:1.8;white-space:pre-wrap;color:#111}</style></head><body><div id="out"></div><script>const out=document.getElementById("out");const log=(...a)=>{out.textContent+=a.join(" ")+"\\n"};console.log=log;console.error=log;try{${code}}catch(e){out.textContent+="خطأ: "+e.message}</script></body></html>`;
  }
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>body{font-family:system-ui,sans-serif;padding:16px;line-height:1.8;color:#111}</style></head><body>${code}</body></html>`;
};

const CodeExample = ({ code, note, kind = "html", output = "" }) => {
  const { lang } = usePrefs();
  const [running, setRunning] = useState(false);
  const runnable = !["python", "prompt", "text"].includes(kind);

  return (
    <section className="chapter__block" aria-label={t(lang, "example")}>
      <div className="chapter__block-head">
        <h3 className="chapter__label">{t(lang, "example")}</h3>
        {runnable ? (
          <button type="button" className="chapter__run" onClick={() => setRunning(true)}>
            {running ? t(lang, "exampleRunning") : t(lang, "runExample")}
          </button>
        ) : null}
      </div>
      <pre className="lesson__code" dir="ltr">{code}</pre>
      {note ? <p className="chapter__note">{note}</p> : null}
      {running && runnable ? (
        <iframe
          className="chapter__preview"
          title={t(lang, "preview")}
          sandbox="allow-scripts allow-modals"
          srcDoc={documentFor(code, kind)}
        />
      ) : null}
      {output ? (
        <div className="chapter__output">
          <span className="chapter__label">
            {kind === "prompt" ? t(lang, "expectedReply") : t(lang, "output")}
          </span>
          <pre className="lesson__code" dir="ltr">{output}</pre>
        </div>
      ) : null}
    </section>
  );
};

export default CodeExample;
