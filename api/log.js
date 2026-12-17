// خطأ في المتصفح يصل هنا ويُكتب في سجل دالة Vercel، فيراه صاحب الموقع في لوحة
// Vercel دون أي حساب إضافي. لا نحفظ شيئًا في قاعدة البيانات: الكتابة هناك مقفلة.
export default function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).end();
    return;
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch (error) {
      body = null;
    }
  }

  const message = String((body && body.message) || "unknown").slice(0, 500);
  const where = String((body && body.where) || "").slice(0, 200);
  const page = String((body && body.page) || "").slice(0, 200);
  const agent = String(req.headers["user-agent"] || "").slice(0, 160);

  console.error("[client-error]", JSON.stringify({ message, where, page, agent, at: new Date().toISOString() }));

  res.status(204).end();
}
