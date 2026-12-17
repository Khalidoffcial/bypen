// فحص صحة يستخدمه فحص GitHub الأسبوعي وأي مراقب خارجي.
// يعيد 200 عندما يعمل الموقع، و503 عندما يفشل شيء يجب أن يعمل.
const DB = "https://tiaralamal-default-rtdb.firebaseio.com";

export default async function handler(req, res) {
  const started = Date.now();
  const checks = {};

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const response = await fetch(`${DB}/.json?shallow=true`, { signal: controller.signal });
    checks.firebase = { ok: response.ok, status: response.status };
  } catch (error) {
    checks.firebase = { ok: false, error: String((error && error.message) || error) };
  } finally {
    clearTimeout(timer);
  }

  checks.explain = { configured: Boolean(process.env.GEMINI_API_KEY) };

  const ok = checks.firebase.ok;

  res.setHeader("cache-control", "no-store");
  res.status(ok ? 200 : 503).json({
    ok,
    service: "bypen",
    time: new Date().toISOString(),
    latencyMs: Date.now() - started,
    checks,
  });
}
