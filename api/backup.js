// نسخة كاملة من محتوى Firebase عند الطلب، كملف JSON يُنزَّل.
// البيانات نفسها علنية أصلًا (قاعدة Firebase تُقرأ بلا حساب)، فهذا الرابط لا
// يكشف شيئًا جديدًا، لكنه يعطي صاحب الموقع طريقًا واحدًا لاستعادة المحتوى
// من أي متصفح، بلا أدوات ولا حساب.
const DB = "https://tiaralamal-default-rtdb.firebaseio.com";

export default async function handler(req, res) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(`${DB}/.json`, { signal: controller.signal });
    if (!response.ok) {
      res.status(502).json({ error: "upstream", status: response.status });
      return;
    }
    const data = await response.json();
    const day = new Date().toISOString().slice(0, 10);
    res.setHeader("content-type", "application/json; charset=utf-8");
    res.setHeader("content-disposition", `attachment; filename="bypen-backup-${day}.json"`);
    res.setHeader("cache-control", "no-store");
    res.status(200).send(JSON.stringify(data));
  } catch (error) {
    res.status(502).json({ error: "failed", message: String((error && error.message) || error) });
  } finally {
    clearTimeout(timer);
  }
}
