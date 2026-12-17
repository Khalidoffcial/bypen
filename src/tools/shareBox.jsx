import React, { useState } from "react";
import { t } from "./strings.js";
import { addLink, daysLeft, dropLink, formatDate, publish, readLinks, remove } from "./share.js";

const copyText = async (value) => {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch (error) {
    // الطريق القديم: يعمل حيث لا يعمل clipboard API (أو بلا HTTPS).
    try {
      const field = document.createElement("textarea");
      field.value = value;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(field);
      return ok;
    } catch (inner) {
      return false;
    }
  }
};

// صندوق الرابط: إنشاء، نسخ، فتح، حذف، وسجلّ ما أنشأه هذا المتصفح.
// prepare() يعيد { data, images } جاهزين للإرسال، فيبقى هذا الصندوق واحدًا
// للسيرة والمحفظة.
export const ShareBox = ({ kind, lang, prepare, linkKey, blockedReason = "" }) => {
  const [state, setState] = useState("idle"); // idle | working | done
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [confirming, setConfirming] = useState("");
  const [links, setLinks] = useState(() => readLinks(linkKey));

  const create = async () => {
    if (blockedReason) {
      setMessage(blockedReason);
      return;
    }
    setState("working");
    setMessage("");
    try {
      const payload = await prepare();
      const response = await publish(kind, payload.data, payload.images);
      addLink(linkKey, {
        id: response.id,
        url: response.url,
        deleteKey: response.deleteKey,
        expiresAt: response.expiresAt,
        at: new Date().toISOString(),
      });
      setLinks(readLinks(linkKey));
      setResult(response);
      setState("done");
    } catch (error) {
      setState("idle");
      setMessage(error && error.code === "storage_off" ? t(lang, "storageOff") : t(lang, "storageError"));
    }
  };

  const copy = async (value) => {
    const ok = await copyText(value);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const destroy = async (id, key) => {
    setMessage("");
    try {
      await remove(id, key);
      dropLink(linkKey, id);
      setLinks(readLinks(linkKey));
      if (result && result.id === id) {
        setResult(null);
        setState("idle");
      }
      setMessage(t(lang, "deleted"));
    } catch (error) {
      setMessage(t(lang, "storageError"));
    }
    setConfirming("");
  };

  return (
    <section className="share" aria-live="polite">
      {state !== "done" ? (
        <>
          <button className="tb-btn tb-btn--primary" type="button" onClick={create} disabled={state === "working"}>
            {state === "working" ? t(lang, "creating") : t(lang, "getLink")}
          </button>
          <p className="share__hint">{t(lang, "linkNote")}</p>
        </>
      ) : null}

      {message ? <p className="share__msg">{message}</p> : null}

      {state === "done" && result ? (
        <div className="share__done">
          <p className="share__label">{t(lang, "linkReady")}</p>
          <div className="share__row">
            <input className="share__url" value={result.url} readOnly dir="ltr" onFocus={(event) => event.target.select()} />
            <button className="tb-btn" type="button" onClick={() => copy(result.url)}>
              {copied ? t(lang, "copied") : t(lang, "copy")}
            </button>
          </div>
          <div className="share__actions">
            <a className="tb-btn" href={result.url} target="_blank" rel="noreferrer">
              {t(lang, "openPage")}
            </a>
            <button
              className="tb-btn tb-btn--danger"
              type="button"
              onClick={() => (confirming === result.id ? destroy(result.id, result.deleteKey) : setConfirming(result.id))}
            >
              {confirming === result.id ? t(lang, "deleteConfirm") : t(lang, "deleteLink")}
            </button>
          </div>
          <p className="share__hint">
            {t(lang, "deleteKeyNote")}
            {result.expiresAt ? ` · ${formatDate(result.expiresAt, lang)} · ${daysLeft(result.expiresAt)}` : ""}
          </p>
        </div>
      ) : null}

      {links.length ? (
        <div className="share__list">
          <p className="share__label">{t(lang, "yourLinks")}</p>
          <ul>
            {links.map((link) => (
              <li key={link.id} className="share__item">
                <a href={link.url} target="_blank" rel="noreferrer" dir="ltr">
                  {link.url.replace(/^https?:\/\//, "")}
                </a>
                <button
                  className="share__del"
                  type="button"
                  onClick={() => (confirming === link.id ? destroy(link.id, link.deleteKey) : setConfirming(link.id))}
                >
                  {confirming === link.id ? t(lang, "deleteConfirm") : t(lang, "deleteLink")}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
};

export default ShareBox;
