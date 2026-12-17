// إشارة صغيرة عند خطأ في المتصفح: تُرسل مرة أو مرتين لكل صفحة إلى /api/log،
// فتُكتب في سجل Vercel. لا توقف الصفحة ولا تعرض شيئًا للزائر.
export const installErrorBeacon = () => {
  if (typeof window === "undefined" || typeof fetch !== "function") return;

  let sent = 0;
  const send = (payload) => {
    if (sent >= 3) return;
    sent += 1;
    try {
      fetch("/api/log", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...payload, page: window.location.pathname }),
        keepalive: true,
      }).catch(() => {});
    } catch (error) {
      /* الفشل هنا لا يهم الزائر */
    }
  };

  window.addEventListener("error", (event) => {
    send({
      message: (event && event.message) || "script error",
      where: `${(event && event.filename) || ""}:${(event && event.lineno) || 0}`,
    });
  });

  window.addEventListener("unhandledrejection", (event) => {
    const reason = event && event.reason;
    send({ message: String((reason && reason.message) || reason || "unhandled rejection") });
  });
};
