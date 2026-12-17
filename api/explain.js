// شرح كود يلصقه الزائر. المفتاح يبقى على السيرفر في متغيّر بيئة Vercel،
// ولا يظهر في الحزمة التي ينزّلها المتصفح.
// إن لم يوجد المفتاح تعود الدالة بـ503، فتُخفي الواجهة الميزة بهدوء.
const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const ENDPOINT = (model) =>
  `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

const MAX_CODE = 4000;
const MAX_QUESTION = 300;

// حد بسيط لكل عنوان، يكفي لمنع العبث ولا يحتاج قاعدة بيانات.
const hits = new Map();
const WINDOW_MS = 60 * 1000;
const LIMIT = 6;

const limited = (ip) => {
  const now = Date.now();
  const entry = hits.get(ip) || { count: 0, reset: now + WINDOW_MS };
  if (now > entry.reset) {
    entry.count = 0;
    entry.reset = now + WINDOW_MS;
  }
  entry.count += 1;
  hits.set(ip, entry);
  if (hits.size > 500) hits.clear();
  return entry.count > LIMIT;
};

const prompt = (code, question) =>
  [
    "أنت مدرّس برمجة عربي يشرح لمبتدئ.",
    "اشرح الكود التالي بالعربية الفصحى المبسطة، في فقرات قصيرة، بلا مقدمات ولا مجاملات.",
    "اذكر: ماذا يفعل الكود بإيجاز، ثم النتيجة المتوقعة، ثم خطأ واحدًا محتملًا إن وُجد.",
    "لا تكتب الكود كاملًا من جديد، ولا تقترح مكتبات خارجية، ولا تزد عن 220 كلمة.",
    question ? `سؤال صاحب الكود: ${question}` : "",
    "الكود:",
    "```",
    code,
    "```",
  ]
    .filter(Boolean)
    .join("\n");

export default async function handler(req, res) {
  res.setHeader("cache-control", "no-store");

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  if (req.method !== "POST") {
    res.status(405).json({ error: "method_not_allowed" });
    return;
  }

  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    res.status(503).json({ error: "not_configured" });
    return;
  }

  const ip =
    (req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    (req.socket && req.socket.remoteAddress) ||
    "unknown";
  if (limited(ip)) {
    res.status(429).json({ error: "too_many_requests" });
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
  const code = String((body && body.code) || "").slice(0, MAX_CODE).trim();
  const question = String((body && body.question) || "").slice(0, MAX_QUESTION).trim();

  if (code.length < 4) {
    res.status(400).json({ error: "empty_code" });
    return;
  }

  const payload = {
    contents: [{ role: "user", parts: [{ text: prompt(code, question) }] }],
    generationConfig: { temperature: 0.2, maxOutputTokens: 800, topP: 0.9 },
  };

  try {
    const response = await fetch(`${ENDPOINT(MODEL)}?key=${encodeURIComponent(key)}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("explain: gemini error", response.status, detail.slice(0, 400));
      res.status(response.status === 429 ? 429 : 502).json({ error: "upstream" });
      return;
    }

    const data = await response.json();
    const parts =
      (data &&
        data.candidates &&
        data.candidates[0] &&
        data.candidates[0].content &&
        data.candidates[0].content.parts) ||
      [];
    const explanation = parts
      .map((part) => part.text || "")
      .join("\n")
      .trim();

    if (!explanation) {
      res.status(502).json({ error: "empty_answer" });
      return;
    }

    res.status(200).json({ explanation, model: MODEL });
  } catch (error) {
    console.error("explain: request failed", error && error.message);
    res.status(502).json({ error: "request_failed" });
  }
}
