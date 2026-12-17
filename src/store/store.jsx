import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Top from "../compontants/top.jsx";
import Footer from "../compontants/footer.jsx";
import Blocks from "../compontants/lessonBlocks.jsx";
import { SITE_NAME, absolute, breadcrumbList, ld } from "../seo.js";
import { BOOKS, BUNDLE, BUNDLE_SAVING, INSTAPAY, PAY_PENDING, SHELVES, WALLET, bySlug, shelfOf, totalPrice } from "./books.js";
import { PICKS, amazonSearch } from "./picks.js";
import "./store.css";

// ============================================================================
// المتجر: سبعة كتب عربية تُباع من الموقع نفسه، والمال يصل إلى محفظة فودافون كاش.
//
// الحدّ الذي بُني عليه كل شيء هنا: الموقع لا يرى المحفظة، فلا يوجد في هذه
// الصفحات ما يقول «تم التحقق من الدفع». الطلب يُنشأ بكود، والتحويل يصل إلى
// المحفظة، وإنسان يراه ثم يصدر رابط تحميل موقّعًا. كل نص في هذه الصفحات يقول
// ذلك بصراحة، لأن وعدًا لا يمكن الوفاء به أسوأ من غياب الوعد.
// ============================================================================

const money = (value) => `${value} ج.م`;
// صيغة العدد بالعربية: ثلاثة إلى عشرة جمع، وأحد عشر فأكثر مفرد منصوب. تُستخدم في
// كل نص فيه عدد كتب، فلا يصير "سبعة" كذبًا حين يُضاف كتاب.
const count = (value) => (value >= 3 && value <= 10 ? `${value} كتب` : `${value} كتابًا`);
// الصفة تتبع المعدود: "كتب عربية" أو "كتابًا عربيًا".
const booksPhrase = (value) =>
  value >= 3 && value <= 10 ? `${value} كتب عربية` : `${value} كتابًا عربيًا`;
// كتاب أُضيف للتوّ لا توجد له حقائق مستخرجة بعد، فلا يجوز أن يُسقط الصفحة كلها.
const words = (value) => (value ? `نحو ${value.toLocaleString("en-US")} كلمة` : "");

const Copy = ({ text, label = "انسخ" }) => {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return undefined;
    const timer = setTimeout(() => setDone(false), 1800);
    return () => clearTimeout(timer);
  }, [done]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
    } catch (error) {
      setDone(false);
    }
  };
  return (
    <button type="button" className="st-copy" onClick={copy}>
      {done ? "تم النسخ" : label}
    </button>
  );
};

const BuyLink = ({ slug, children, big }) => (
  <Link className={`st-btn${big ? " st-btn--big" : ""}`} to={`/store/${slug}#buy`}>
    {children}
  </Link>
);

const BookCard = ({ book }) => (
  <article className="st-card">
    <Link className="st-card__cover" to={`/store/${book.slug}`} aria-label={book.title}>
      <img src={book.cover} alt={`غلاف ${book.title}`} loading="lazy" width="800" height="1280" />
    </Link>
    <div className="st-card__body">
      <p className="st-card__kick">{book.kicker}</p>
      <h3 className="st-card__title">
        <Link to={`/store/${book.slug}`}>{book.title}</Link>
      </h3>
      <p className="st-card__sub">{book.subtitle}</p>
      <p className="st-card__meta">
        {[book.chapters ? `${book.chapters} قسمًا` : "ملف EPUB", words(book.words)].filter(Boolean).join(" · ")}
      </p>
      <div className="st-card__foot">
        <span className="st-card__price">{money(book.price)}</span>
        <BuyLink slug={book.slug}>اشترِ</BuyLink>
      </div>
    </div>
  </article>
);

// ---------------------------------------------------------------- صفحة المتجر

const StoreIndex = () => {
  const saved = BUNDLE_SAVING;
  // حالة البيع من الخادم: الأرقام معلنة، والبيع قد يكون مغلقًا. حتى يصل الجواب
  // نفترضه مغلقًا: تحذير زائد أهون من رقم يبدو دعوة إلى تحويل.
  const [gate, setGate] = useState(null);
  useEffect(() => {
    let alive = true;
    fetch("/api/store?a=state")
      .then((response) => response.json())
      .then((data) => {
        if (alive) setGate(data && data.ok ? data : null);
      })
      .catch(() => {
        if (alive) setGate(null);
      });
    return () => {
      alive = false;
    };
  }, []);
  const salesClosed = !gate || gate.sales !== true;
  return (
    <>
      <Helmet>
        <title>{`المتجر: كتب عربية كاملة | ${SITE_NAME}`}</title>
        <meta
          name="description"
          content="كتب عربية كاملة بصيغة EPUB في المسار المهني والبرمجة والذكاء الاصطناعي والشبكات. تقرأ فصلًا كاملًا قبل الشراء، والدفع بفودافون كاش."
        />
        <link rel="canonical" href={absolute("/store")} />
        <meta property="og:title" content={`المتجر: سبعة كتب عربية | ${SITE_NAME}`} />
        <meta property="og:description" content="كتب عربية كاملة بصيغة EPUB، بفصل كامل تقرأه قبل الشراء." />
        <meta property="og:url" content={absolute("/store")} />
        <script type="application/ld+json">
          {ld({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "متجر ByPen",
            inLanguage: "ar",
            url: absolute("/store"),
            description: "كتب عربية في المسار المهني والبرمجة والذكاء الاصطناعي والشبكات.",
          })}
        </script>
        <script type="application/ld+json">
          {ld(
            breadcrumbList([
              { name: SITE_NAME, path: "/" },
              { name: "المتجر", path: "/store" },
            ])
          )}
        </script>
      </Helmet>
      <Top />
      <main className="st-wrap">
        <header className="st-hero">
          <p className="st-hero__eyebrow">المتجر</p>
          <h1 className="st-hero__title">{booksPhrase(BOOKS.length)}، مكتوبة كاملة، وسعرها أقل من وجبة</h1>
          <p className="st-hero__sub">
            كل كتاب ملف EPUB واحد يعمل على الهاتف والحاسوب وقارئ الكتب، بلا تطبيق ولا اشتراك ولا
            حساب. تقرأ فصلًا كاملًا من أي كتاب قبل أن تدفع شيئًا.
          </p>
          <div className="st-hero__chips">
            <span className="st-chip">{count(BOOKS.length)}</span>
            <span className="st-chip">EPUB بلا حماية DRM</span>
            <span className="st-chip">الدفع بفودافون كاش</span>
            <span className="st-chip">معاينة كاملة قبل الشراء</span>
          </div>
        </header>

        <section className="st-bundle" aria-labelledby="st-bundle-title">
          <div>
            <p className="st-bundle__eyebrow">أفضل سعر</p>
            <h2 className="st-bundle__title" id="st-bundle-title">
              {BUNDLE.title}
            </h2>
            <p className="st-bundle__text">
              كل كتب المتجر في طلب واحد. تدفع مرة واحدة، وتوفّر {money(saved)} عن شرائها
              منفصلة.
            </p>
          </div>
          <div className="st-bundle__side">
            <p className="st-bundle__price">{money(BUNDLE.price)}</p>
            <p className="st-bundle__was">بدل {money(totalPrice)}</p>
            <BuyLink slug={BUNDLE.slug} big>
              اشترِ الحزمة
            </BuyLink>
          </div>
        </section>

        {["career", "tech"].map((key) => (
          <section className="st-shelf" key={key} aria-labelledby={`st-shelf-${key}`}>
            <div className="st-shelf__head">
              <div>
                <p className="st-shelf__eyebrow">{SHELVES[key].title}</p>
                <h2 className="st-shelf__title" id={`st-shelf-${key}`}>
                  {key === "career" ? "من السيرة إلى الراتب" : "من أول سطر كود إلى الشبكة"}
                </h2>
                <p className="st-shelf__note">
                  {SHELVES[key].note} ({count(shelfOf(key).length)})
                </p>
              </div>
            </div>
            <div className="st-grid">
              {shelfOf(key).map((book) => (
                <BookCard book={book} key={book.slug} />
              ))}
            </div>
          </section>
        ))}

        <section className="st-how" aria-labelledby="st-how-title">
          <h2 className="st-shelf__title" id="st-how-title">
            كيف تشتري في أربع خطوات
          </h2>
          {salesClosed ? (
            <p className="st-honest st-honest--tight">
              <strong>المتجر لا يستقبل مالًا بعد.</strong> الأرقام أدناه أرقام تحويل معلنة، لكن
              البيع مغلق: لا تحوّل شيئًا الآن. يُفتح البيع بقرار صاحبه، وتقول هذه الصفحة ذلك
              وقتها.
            </p>
          ) : null}
          <ol className="st-how__list">
            <li>
              <strong>افتح صفحة الكتاب</strong> واقرأ فصلًا كاملًا منه، والفهرس، وما فيه. لا تحتاج
              حسابًا ولا بريدًا.
            </li>
            <li>
              <strong>اكتب اسمك ورقم هاتفك</strong> في خانة الشراء، فيظهر لك المبلغ وكود الطلب.
            </li>
            <li>
              {WALLET.number || INSTAPAY.number ? (
                <>
                  <strong>حوّل المبلغ</strong> على {WALLET.rail}{" "}
                  <span className="st-num" dir="ltr">
                    {WALLET.number}
                  </span>
                  {INSTAPAY.number ? (
                    <>
                      {" "}
                      أو {INSTAPAY.rail}{" "}
                      <span className="st-num" dir="ltr">
                        {INSTAPAY.number}
                      </span>
                    </>
                  ) : null}
                  ، وضع كود الطلب في الملاحظات إن كان تطبيقك يسمح بها.
                </>
              ) : (
                <strong>{PAY_PENDING}</strong>
              )}
            </li>
            <li>
              <strong>أرفق صورة التحويل في نفس الصفحة</strong>، فيُفتح التحميل في الحال بلا انتظار
              أحد. احفظ الرابط.
            </li>
          </ol>
          <p className="st-honest">
            بصراحة: التحويل على المحفظة لا يراه الموقع، ولا يستطيع أن يتأكد منه آليًا. التحميل
            يُفتح بالإيصال، والإيصال ادّعاء لا تأكيد: يُراجَع بعد ذلك، وإن تبيّن أنه ليس تحويلًا
            حقيقيًا يُلغى الرابط. هذا هو سبب السعر المنخفض، ولا أخفيه.
          </p>
        </section>

        <section className="st-faq" aria-labelledby="st-faq-title">
          <h2 className="st-shelf__title" id="st-faq-title">
            أسئلة تُسأل قبل الدفع
          </h2>
          {[
            {
              q: "ما الصيغة التي أستلمها؟",
              a: "ملف EPUB واحد لكل كتاب، بلا حماية DRM، يفتح على تطبيق الكتب في الهاتف، وعلى Kindle أو Calibre أو أي قارئ على الحاسوب. لا يوجد ملف PDF.",
            },
            {
              q: "هل أستطيع القراءة قبل الشراء؟",
              a: "نعم. كل صفحة كتاب فيها فصل كامل مفتوح بلا تسجيل، وفهرس الكتاب كله. لا تشترِ كتابًا قبل أن تقرأ منه.",
            },
            {
              q: "كم ينتظر رابط التحميل؟",
              a: "لا تنتظر أحدًا: يُفتح التحميل بمجرد إرسال صورة التحويل في صفحة الطلب، والرابط صالح ٣٠ يومًا. الإيصال يُراجَع بعد ذلك لا قبله، فإن كان غير صحيح أُلغي الرابط.",
            },
            {
              q: "هل يمكنني استرجاع المال؟",
              a: "إن كان الملف لا يفتح عندك، أو أرسلت المبلغ ولم يُفتح لك شيء، احفظ كود الطلب وتواصل مع صاحب المتجر به. لا يُرجَع المال بعد تحميل الملف، لأنه نسخة لا تُسترد.",
            },
            {
              q: "هل أستطيع شراء الحزمة بدل كتاب واحد؟",
              a: `نعم، الحزمة فيها ${count(BOOKS.length)} بسعر ${money(BUNDLE.price)} بدل ${money(totalPrice)}. تصل كملف مضغوط واحد فيه الكتب كلها، أو ملفات منفصلة إن طلبت ذلك.`,
            },
          ].map((item) => (
            <details className="st-faq__item" key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </section>

        <section className="st-cross">
          <p>
            تبحث عن جهاز أو كتاب قبل أن تشتري؟ اقرأ{" "}
            <Link to="/picks">صفحات الترشيحات</Link>: ما يهم فعلًا في لابتوب البرمجة، وكيف تختار
            كتابًا لا يُضيع وقتك.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
};

// ------------------------------------------------------------- صندوق الشراء

// قراءة الملف في المتصفح: الصورة تُرسل كـ data URL، والخادم يفكّها ويحفظها.
const readFile = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("read_failed"));
    reader.readAsDataURL(file);
  });

const OrderBox = ({ slug, title, price }) => {
  const [step, setStep] = useState("form");
  // حالة البيع: حتى يصل الجواب من الخادم نفترضه مغلقًا، فيكون الزر معطّلًا من
  // أول لحظة بدل أن يبدو مفتوحًا. التعطيل هنا للعرض فقط؛ الإغلاق الحقيقي في
  // الخادم: order و claim و file كلها ترفض والبيع مغلق.
  const [sales, setSales] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [order, setOrder] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const [delivery, setDelivery] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch("/api/store?a=state")
      .then((response) => response.json())
      .then((data) => {
        if (alive) setSales(Boolean(data && data.ok && data.sales === true));
      })
      .catch(() => {
        if (alive) setSales(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    if (form.name.trim().length < 2) {
      setError("اكتب اسمك، ولو كلمة واحدة.");
      return;
    }
    if (form.phone.replace(/\D/g, "").length < 10) {
      setError("رقم الهاتف ناقص. اكتبه بالكامل مع مفتاح الشبكة.");
      return;
    }
    setBusy(true);
    try {
      const response = await fetch("/api/store?a=order", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ book: slug, amount: price, ...form }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.message || "تعذّر إنشاء الطلب الآن. جرّب مرة أخرى بعد قليل.");
      } else {
        setOrder(data);
        setStep("pay");
      }
    } catch (fetchError) {
      setError("تعذّر الوصول إلى الخادم. تحقّق من الاتصال وحاول مرة أخرى.");
    } finally {
      setBusy(false);
    }
  };

  // الإيصال ادّعاء لا تأكيد: يُخزَّن ويُفتح له التحميل، ويُسجَّل أنه غير مُتحقَّق
  // منه. لا شيء هنا يقول إن المال وصل.
  const claim = async (event) => {
    event.preventDefault();
    setError("");
    if (!receipt) {
      setError("أرفق صورة التحويل أولًا.");
      return;
    }
    if (receipt.size > 3000000) {
      setError("الملف أكبر من ٣ ميجابايت. صوّر الإيصال بدقة أقل.");
      return;
    }
    setBusy(true);
    try {
      const data = await readFile(receipt);
      const response = await fetch("/api/store?a=claim", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          code: order.code,
          book: slug,
          name: form.name,
          phone: form.phone,
          receipt: { type: receipt.type, data },
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        setError(result.message || "تعذّر استلام الإيصال. جرّب مرة أخرى.");
      } else {
        setDelivery(result);
        setStep("done");
      }
    } catch (uploadError) {
      setError("تعذّر رفع الملف. جرّب صورة أصغر.");
    } finally {
      setBusy(false);
    }
  };

  if (step === "done" && delivery) {
    const ready = Boolean(delivery.url);
    return (
      <section className="st-order st-order--pay" id="buy" aria-labelledby="st-done-title">
        <div className="st-order__head">
          <p className="st-order__eyebrow">الخطوة الثالثة</p>
          <h2 className="st-order__title" id="st-done-title">
            {ready ? "الطلب مُصدَر، والرابط جاهز" : "وصل إيصالك، والطلب عند المراجعة"}
          </h2>
          <p className="st-order__sub">
            {delivery.code} · الكتاب: {order.book.title}
          </p>
        </div>

        {ready ? (
          <>
            <div className="st-pay">
              <div className="st-pay__row st-pay__row--code">
                <span className="st-pay__label">رابط التحميل (صالح {delivery.days} يومًا)</span>
                <span className="st-pay__value st-pay__value--code" dir="ltr">
                  {delivery.url}
                </span>
                <Copy text={delivery.url} label="انسخ الرابط" />
              </div>
            </div>

            <a className="st-btn st-btn--big" href={delivery.url}>
              حمّل الملف الآن
            </a>
          </>
        ) : (
          <div className="st-pay">
            <div className="st-pay__row st-pay__row--code">
              <span className="st-pay__label">كود الطلب</span>
              <span className="st-pay__value st-pay__value--code" dir="ltr">
                {delivery.code}
              </span>
              <Copy text={delivery.code} label="انسخ الكود" />
            </div>
          </div>
        )}

        <p className="st-honest st-honest--tight">
          {ready
            ? "الرابط مُصدَر بعد مراجعة الطلب. إن تبيّن أن التحويل ليس حقيقيًا يُلغى الرابط ويتوقف عن العمل."
            : "التحميل لا يُفتح الآن: يُراجع التحويل أولًا، ويصلك الرابط على رقمك بعد التأكد منه. الموقع لا يرى المحفظة ولا يتأكد من المال آليًا، ولهذا لا رابط قبل المراجعة. احفظ الكود، فهو ما يُستدلّ به على طلبك."}
        </p>

        <div className="st-order__keep">
          <p>
            مشكلة في الطلب؟ احفظ الكود <strong dir="ltr">{delivery.code}</strong>؛ هو ما يُستدلّ به
            على طلبك.
          </p>
        </div>
      </section>
    );
  }

  if (step === "pay" && order) {
    const uploadOpen = order.receipt;
    const salesClosed = order.sales === false;
    return (
      <section className="st-order st-order--pay" id="buy" aria-labelledby="st-pay-title">
        <div className="st-order__head">
          <p className="st-order__eyebrow">الخطوة الثانية</p>
          <h2 className="st-order__title" id="st-pay-title">
            {salesClosed ? "الدفع مغلق الآن" : `حوّل ${money(order.amount)} ثم أرفق صورة التحويل`}
          </h2>
          <p className="st-order__sub">
            الكتاب: {order.book.title} · الاسم: {form.name}
          </p>
        </div>

        <div className="st-pay">
          <div className="st-pay__row">
            <span className="st-pay__label">المبلغ</span>
            <span className="st-pay__value">{money(order.amount)}</span>
          </div>
          {order.pay && order.pay.length ? (
            order.pay.map((option) => (
              <div className="st-pay__row" key={option.rail}>
                <span className="st-pay__label">{option.rail}</span>
                <span className="st-pay__value st-pay__value--num" dir="ltr">
                  {option.number}
                </span>
                <Copy text={option.number} label="انسخ الرقم" />
              </div>
            ))
          ) : (
            <div className="st-pay__row">
              <span className="st-pay__label">وسيلة الدفع</span>
              <span className="st-pay__value">{PAY_PENDING}</span>
            </div>
          )}
          <div className="st-pay__row st-pay__row--code">
            <span className="st-pay__label">كود الطلب (ضعه في الملاحظات)</span>
            <span className="st-pay__value st-pay__value--code" dir="ltr">
              {order.code}
            </span>
            <Copy text={order.code} label="انسخ الكود" />
          </div>
        </div>

        <p className="st-pay__note">
          إن لم يكن في تطبيق المحفظة خانة ملاحظات، اكتب كود الطلب واحتفظ به.
          الكود هو الشيء الوحيد الذي يربط تحويلك بالكتاب.
        </p>

        {salesClosed ? (
          <div className="st-fallback">
            <p className="st-honest st-honest--tight">
              <strong>المتجر لا يستقبل مالًا بعد.</strong> الأرقام أعلاه معلنة، لكن البيع مغلق:
              لا تحوّل، ولا يُستلم إيصال، ولا يُفتح تحميل. يُفتح البيع بقرار صاحبه، وتقول هذه
              الصفحة ذلك وقتها.
            </p>
          </div>
        ) : uploadOpen ? (
          <form className="st-form st-form--receipt" onSubmit={claim} noValidate>
            <label className="st-field">
              <span>صورة التحويل</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,application/pdf"
                onChange={(event) => {
                  setError("");
                  setReceipt(event.target.files && event.target.files[0] ? event.target.files[0] : null);
                }}
              />
            </label>
            {receipt ? (
              <p className="st-form__note">
                {receipt.name} · {Math.round(receipt.size / 1024)} كيلوبايت
              </p>
            ) : null}
            {error ? <p className="st-error">{error}</p> : null}
            <button className="st-btn st-btn--big st-btn--full" type="submit" disabled={busy}>
              {busy ? "جارٍ الرفع…" : "أرسل الإيصال وافتح التحميل"}
            </button>
            <p className="st-form__note">
              يُفتح التحميل بمجرد وصول الإيصال. الإيصال ادّعاء لا تأكيد: يُراجَع لاحقًا، وإن تبيّن
              أنه ليس تحويلًا حقيقيًا يُلغى الرابط. هذا ما بُني عليه السعر المنخفض.
            </p>
          </form>
        ) : (
          <div className="st-fallback">
            <p className="st-honest st-honest--tight">
              البيع مفتوح، لكن استلام الإيصال على الموقع غير مفعّل بعد. لا تحوّل الآن: يُفتح
              الاستلام والتحميل عندما يفعّله صاحب المتجر، وتقول هذه الصفحة ذلك وقتها.
            </p>
          </div>
        )}

        <div className="st-order__keep">
          <p>
            احفظ هذا الكود: <strong dir="ltr">{order.code}</strong>. لو أغلقت الصفحة، فهو ما يربط
            طلبك بالكتاب.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="st-order" id="buy" aria-labelledby="st-order-title">
      <div className="st-order__head">
        <p className="st-order__eyebrow">الشراء</p>
        <h2 className="st-order__title" id="st-order-title">
          {title}
        </h2>
        <p className="st-order__price">
          {money(price)} <span>دفعة واحدة، بلا اشتراك</span>
        </p>
      </div>

      <form className="st-form" onSubmit={submit} noValidate>
        <label className="st-field">
          <span>الاسم</span>
          <input
            type="text"
            value={form.name}
            autoComplete="name"
            placeholder="اسمك كما تريد أن يظهر"
            onChange={(event) => setForm({ ...form, name: event.target.value })}
          />
        </label>
        <label className="st-field">
          <span>رقم هاتفك</span>
          <input
            type="tel"
            value={form.phone}
            autoComplete="tel"
            dir="ltr"
            placeholder="01xxxxxxxxx"
            onChange={(event) => setForm({ ...form, phone: event.target.value })}
          />
        </label>
        <label className="st-field">
          <span>
            بريد إلكتروني <em>(اختياري)</em>
          </span>
          <input
            type="email"
            value={form.email}
            autoComplete="email"
            dir="ltr"
            placeholder="you@example.com"
            onChange={(event) => setForm({ ...form, email: event.target.value })}
          />
        </label>
        {error ? <p className="st-error">{error}</p> : null}
        {sales !== true ? (
          <p className="st-honest st-honest--tight">
            <strong>البيع مغلق الآن:</strong> المتجر لا يستقبل مالًا، والزر معطّل حتى يُفتح.
            الأرقام المعلنة للتحويل لا تُستعمل قبل ذلك.
          </p>
        ) : null}
        <button className="st-btn st-btn--big st-btn--full" type="submit" disabled={busy || sales !== true}>
          {busy ? "جارٍ إنشاء الطلب…" : `أنشئ الطلب · ${money(price)}`}
        </button>
        <p className="st-form__note">
          الرقم يُستخدم لمرة واحدة: للتحقق إن احتجت، وإرسال الملف إن تعطّل الرابط. لا حساب، ولا
          بريد تسويقي.
        </p>
      </form>
    </section>
  );
};

// ------------------------------------------------------------- صفحة الكتاب

const BookPage = () => {
  const { slug } = useParams();
  const book = bySlug(slug);
  const bundle = slug === BUNDLE.slug;

  if (!book && !bundle) {
    return (
      <>
        <Top />
        <main className="st-wrap st-missing">
          <h1>لا يوجد كتاب بهذا الرابط</h1>
          <p>ربما تغيّر اسمه. كل الكتب في صفحة واحدة.</p>
          <Link className="st-btn" to="/store">
            إلى المتجر
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  if (bundle) return <BundlePage />;

  const title = `${book.title} | متجر ${SITE_NAME}`;
  const description = book.blurb.slice(0, 180);
  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={absolute(`/store/${book.slug}`)} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={absolute(`/store/${book.slug}`)} />
        <meta property="og:image" content={absolute(book.cover)} />
        <meta property="og:type" content="book" />
        <script type="application/ld+json">
          {ld({
            "@context": "https://schema.org",
            "@type": "Book",
            name: book.title,
            alternateName: book.subtitle,
            author: { "@type": "Person", name: book.author },
            inLanguage: "ar",
            bookFormat: "https://schema.org/EBook",
            numberOfPages: undefined,
            description: book.blurb,
            image: absolute(book.cover),
            url: absolute(`/store/${book.slug}`),
            offers: {
              "@type": "Offer",
              price: book.price,
              priceCurrency: "EGP",
              availability: "https://schema.org/InStock",
              url: absolute(`/store/${book.slug}`),
            },
          })}
        </script>
        <script type="application/ld+json">
          {ld(
            breadcrumbList([
              { name: SITE_NAME, path: "/" },
              { name: "المتجر", path: "/store" },
              { name: book.title, path: `/store/${book.slug}` },
            ])
          )}
        </script>
      </Helmet>
      <Top />
      <main className="st-wrap">
        <nav className="st-crumbs" aria-label="مسار الصفحة">
          <Link to="/">{SITE_NAME}</Link>
          <span aria-hidden="true">/</span>
          <Link to="/store">المتجر</Link>
          <span aria-hidden="true">/</span>
          <span>{book.title}</span>
        </nav>

        <article className="st-book">
          <div className="st-book__head">
            <div className="st-book__cover">
              <img src={book.cover} alt={`غلاف ${book.title}`} width="800" height="1280" />
            </div>
            <div className="st-book__info">
              <p className="st-card__kick">{book.kicker}</p>
              <h1 className="st-book__title">{book.title}</h1>
              <p className="st-book__sub">{book.subtitle}</p>
              <ul className="st-meta">
                {book.chapters ? <li>{book.chapters} قسمًا</li> : null}
                {book.words ? <li>{words(book.words)}</li> : null}
                <li>EPUB بلا DRM</li>
                <li>لغة عربية</li>
              </ul>
              <p className="st-book__blurb">{book.blurb || book.subtitle}</p>
              <ul className="st-bullets">
                {book.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="st-book__buy">
                <span className="st-book__price">{money(book.price)}</span>
                <BuyLink slug={book.slug} big>
                  اشترِ واقرأ الآن
                </BuyLink>
              </div>
              <p className="st-book__fine">
                تدفع بفودافون كاش أو إنستاباي، وتحمل الكتاب من صفحة الطلب بعد الإيصال.
              </p>
            </div>
          </div>

          <div className="st-cols">
            <section className="st-panel" aria-labelledby="st-toc">
              <h2 className="st-panel__title" id="st-toc">
                الفهرس
              </h2>
              {book.toc && book.toc.length ? (
                <ol className="st-toc">
                  {book.toc.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              ) : (
                <p className="st-form__note">
                  الفهرس الكامل داخل الملف. هذا الكتاب نُشر للتوّ، وفصله للمعاينة قيد الإضافة.
                </p>
              )}
            </section>

            {book.sample && book.sample.blocks ? (
            <section className="st-panel st-panel--sample" aria-labelledby="st-sample">
              <div className="st-sample__head">
                <h2 className="st-panel__title" id="st-sample">
                  اقرأ فصلًا كاملًا قبل أن تدفع
                </h2>
                <p className="st-sample__note">{book.sample.title}</p>
              </div>
              <Blocks blocks={book.sample.blocks} dir="rtl" lang="ar" />
              <div className="st-sample__end">
                <p>
                  هذا فصل كامل من الكتاب، بلا قطع ولا تسجيل. بقية الكتاب {book.chapters} قسمًا
                  بنفس الطريقة.
                </p>
                <BuyLink slug={book.slug} big>
                  اشترِ الكتاب · {money(book.price)}
                </BuyLink>
              </div>
            </section>
            ) : null}
          </div>

          <OrderBox slug={book.slug} title={`اطلب: ${book.title}`} price={book.price} />
        </article>
      </main>
      <Footer />
    </>
  );
};

const BundlePage = () => (
  <>
    <Helmet>
      <title>{`${BUNDLE.title} | متجر ${SITE_NAME}`}</title>
      <meta
        name="description"
        content={`الكتب السبعة كلها بسعر ${BUNDLE.price} جنيهًا بدل ${totalPrice}. ملف واحد أو سبعة روابط، والدفع بفودافون كاش.`}
      />
      <link rel="canonical" href={absolute(`/store/${BUNDLE.slug}`)} />
    </Helmet>
    <Top />
    <main className="st-wrap">
      <nav className="st-crumbs" aria-label="مسار الصفحة">
        <Link to="/">{SITE_NAME}</Link>
        <span aria-hidden="true">/</span>
        <Link to="/store">المتجر</Link>
        <span aria-hidden="true">/</span>
        <span>الحزمة</span>
      </nav>
      <article className="st-book">
        <div className="st-book__head st-book__head--bundle">
          <div className="st-bundle-covers">
            {BOOKS.map((item) => (
              <img key={item.slug} src={item.cover} alt={`غلاف ${item.title}`} loading="lazy" />
            ))}
          </div>
          <div className="st-book__info">
            <p className="st-card__kick">أفضل سعر</p>
            <h1 className="st-book__title">الحزمة الكاملة</h1>
            <p className="st-book__sub">
              {count(BOOKS.length)} من المتجر في طلب واحد: {SHELVES.career.title} و
              {SHELVES.tech.title}.
            </p>
            <ul className="st-meta">
              <li>{count(BOOKS.length)}</li>
              {BOOKS.reduce((sum, item) => sum + (item.chapters || 0), 0) ? (
                <li>{BOOKS.reduce((sum, item) => sum + (item.chapters || 0), 0)} قسمًا</li>
              ) : null}
              <li>ملف ZIP أو سبعة روابط</li>
            </ul>
            <ul className="st-bullets">
              {BOOKS.map((item) => (
                <li key={item.slug}>
                  <Link to={`/store/${item.slug}`}>{item.title}</Link> — {item.subtitle}
                </li>
              ))}
            </ul>
            <div className="st-book__buy">
              <span className="st-book__price">{money(BUNDLE.price)}</span>
              <span className="st-book__was">بدل {money(totalPrice)}</span>
              <BuyLink slug={BUNDLE.slug} big>
                اشترِ الحزمة
              </BuyLink>
            </div>
          </div>
        </div>
        <OrderBox slug={BUNDLE.slug} title="اطلب: الحزمة الكاملة" price={BUNDLE.price} />
      </article>
    </main>
    <Footer />
  </>
);

// ------------------------------------------------------- صفحة إصدار الروابط

// هذه الصفحة ليست للزائر: من يملك المحفظة يفتحها بعد أن يرى التحويل، فيصدر
// رابط تحميل موقّعًا لصاحب الطلب. المفتاح يُدخل هنا ويُتحقق منه على الخادم،
// ولا يوجد مفتاح مكتوب في هذه الصفحة.
const ReleasePage = () => {
  const [form, setForm] = useState({ key: "", book: "programming", label: "", code: "" });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [state, setState] = useState(null);
  const [busy, setBusy] = useState(false);
  const [revokeForm, setRevokeForm] = useState({ code: "" });
  const [revokeNote, setRevokeNote] = useState("");
  const [seedSlug, setSeedSlug] = useState("programming");
  const [seedFile, setSeedFile] = useState(null);
  const [seedNote, setSeedNote] = useState("");
  const [receiptCode, setReceiptCode] = useState("");
  const [receiptView, setReceiptView] = useState("");
  const [receiptNote, setReceiptNote] = useState("");
  const [orders, setOrders] = useState([]);
  const [ordersNote, setOrdersNote] = useState("");

  useEffect(() => {
    let alive = true;
    fetch("/api/store?a=state")
      .then((response) => response.json())
      .then((data) => {
        if (alive) setState(data);
      })
      .catch(() => {
        if (alive) setState({ ok: false });
      });
    return () => {
      alive = false;
    };
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setResult(null);
    setBusy(true);
    try {
      const response = await fetch("/api/store?a=release", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.message || "تعذّر إصدار الرابط.");
      } else {
        setResult(data);
        await loadOrders();
      }
    } catch (fetchError) {
      setError("تعذّر الوصول إلى الخادم.");
    } finally {
      setBusy(false);
    }
  };

  const revoke = async (event) => {
    event.preventDefault();
    setRevokeNote("");
    setBusy(true);
    try {
      const response = await fetch("/api/store?a=revoke", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ key: form.key, code: revokeForm.code }),
      });
      const data = await response.json();
      setRevokeNote(data.ok ? `أُلغي الرابط: ${data.code}` : data.message || "تعذّر الإلغاء.");
    } catch (error) {
      setRevokeNote("تعذّر الوصول إلى الخادم.");
    } finally {
      setBusy(false);
    }
  };

  // الطلبات: القائمة التي تُقرأ منها المراجعة. مفتاح فقط، ولا رابط عام لها.
  const loadOrders = async (event) => {
    if (event) event.preventDefault();
    setOrdersNote("");
    setBusy(true);
    try {
      const response = await fetch("/api/store?a=orders", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ key: form.key }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setOrdersNote(data.message || "تعذّر جلب الطلبات.");
      } else {
        const rows = data.orders || [];
        const pending = rows.filter((row) => row.status === "awaiting_review").length;
        setOrders(rows);
        setOrdersNote(
          rows.length ? `${rows.length} طلبًا، منها ${pending} بانتظار المراجعة.` : "لا توجد طلبات بعد."
        );
      }
    } catch (error) {
      setOrdersNote("تعذّر الوصول إلى الخادم.");
    } finally {
      setBusy(false);
    }
  };

  // إصدار رابط لطلب من القائمة: يحمل كوده، فيقبل الإلغاء.
  const releaseOrder = async (order) => {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/store?a=release", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ key: form.key, book: order.book, code: order.code, label: order.name }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.message || "تعذّر إصدار الرابط.");
      } else {
        setResult(data);
        await loadOrders();
      }
    } catch (error) {
      setError("تعذّر الوصول إلى الخادم.");
    } finally {
      setBusy(false);
    }
  };

  const revokeOrder = async (code) => {
    setBusy(true);
    try {
      const response = await fetch("/api/store?a=revoke", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ key: form.key, code }),
      });
      const data = await response.json();
      setOrdersNote(data.ok ? `أُلغي: ${code}` : data.message || "تعذّر الإلغاء.");
      await loadOrders();
    } catch (error) {
      setOrdersNote("تعذّر الوصول إلى الخادم.");
    } finally {
      setBusy(false);
    }
  };

  // الإيصال ليس له رابط يُفتح: يُطلب هنا بالمفتاح ويعود صورةً إلى هذه الصفحة وحدها.
  const viewReceipt = async (event, code) => {
    if (event) event.preventDefault();
    const target = code || receiptCode;
    if (code) setReceiptCode(code);
    setReceiptNote("");
    setReceiptView("");
    setBusy(true);
    try {
      const response = await fetch("/api/store?a=receipt", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ key: form.key, code: target }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setReceiptNote(data.message || "تعذّر عرض الإيصال.");
      } else {
        const blob = await response.blob();
        setReceiptView(URL.createObjectURL(blob));
        setReceiptNote("الإيصال كما رفعه المشتري.");
      }
    } catch (error) {
      setReceiptNote("تعذّر الوصول إلى الخادم.");
    } finally {
      setBusy(false);
    }
  };

  // رفع ملفات الكتب مرة واحدة إلى التخزين، فيعمل رابط التحميل بلا قرص ولا مستودع
  // عام. الملف الواحد يُرفع بمفتاحه، والاسم يحدد أي كتاب هو.
  const seed = async (event) => {
    event.preventDefault();
    setSeedNote("");
    if (!seedFile) {
      setSeedNote("اختر ملف EPUB أولًا.");
      return;
    }
    setBusy(true);
    try {
      const dataUrl = await readFile(seedFile);
      const response = await fetch("/api/store?a=seed", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ key: form.key, slug: seedSlug, file: { type: "application/epub+zip", data: dataUrl } }),
      });
      const data = await response.json();
      setSeedNote(data.ok ? `رُفع: ${data.slug} (${Math.round(data.bytes / 1024)} كيلوبايت)` : data.message || "تعذّر الرفع.");
    } catch (error) {
      setSeedNote("تعذّر رفع الملف. جرّب ملفًا أصغر.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>إصدار رابط تحميل | ByPen</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <Top />
      <main className="st-wrap st-release">
        <h1 className="st-hero__title">إصدار رابط تحميل بعد تحويل مؤكَّد</h1>
        <p className="st-hero__sub">
          هذه الصفحة لمن يرى المحفظة. لا تُصدر رابطًا قبل أن ترى التحويل بمبلغه في المحفظة، لأن
          الرابط هو الكتاب نفسه.
        </p>

        {state && state.ok === false ? (
          <p className="st-error">تعذّر قراءة حالة الخادم. تحقّق من الاتصال.</p>
        ) : null}
        {state && state.ok && state.delivery === false ? (
          <p className="st-honest st-honest--tight">
            التسليم غير مهيّأ: أضف <code>STORE_SECRET</code> (أي نص طويل عشوائي) و
            <code>BOOKS_DIR</code> (مسار مجلد فيه ملفات EPUB) في Vercel ثم أعد النشر. قبل ذلك
            أرسل الملف من جهازك بالطريقة التي تختارها.
          </p>
        ) : null}

        <form className="st-form st-form--release" onSubmit={submit} noValidate>
          <label className="st-field">
            <span>المفتاح</span>
            <input
              type="password"
              value={form.key}
              dir="ltr"
              autoComplete="off"
              onChange={(event) => setForm({ ...form, key: event.target.value })}
            />
          </label>
          <label className="st-field">
            <span>الكتاب</span>
            <select value={form.book} onChange={(event) => setForm({ ...form, book: event.target.value })}>
              {BOOKS.map((item) => (
                <option value={item.slug} key={item.slug}>
                  {item.title} — {money(item.price)}
                </option>
              ))}
              <option value="bundle">الحزمة الكاملة — {money(BUNDLE.price)}</option>
            </select>
          </label>
          <label className="st-field">
            <span>كود الطلب</span>
            <input
              type="text"
              dir="ltr"
              value={form.code}
              placeholder="BYP-XXXXX"
              onChange={(event) => setForm({ ...form, code: event.target.value.toUpperCase() })}
            />
          </label>
          <p className="st-form__note">
            الرابط يُربط بكود الطلب، فيقبل الإلغاء من نفس الصفحة. رابط بلا كود ينجو من الإلغاء،
            فلا يُصدر.
          </p>
          <label className="st-field">
            <span>
              اسم صاحب الطلب أو رقمه <em>(اختياري، للتوثيق)</em>
            </span>
            <input
              type="text"
              value={form.label}
              onChange={(event) => setForm({ ...form, label: event.target.value })}
            />
          </label>
          {error ? <p className="st-error">{error}</p> : null}
          <button className="st-btn st-btn--big" type="submit" disabled={busy}>
            {busy ? "جارٍ الإصدار…" : "أصدر رابط التحميل"}
          </button>
        </form>

        <form className="st-form st-form--release st-form--revoke" onSubmit={loadOrders} noValidate>
          <p className="st-form__note">
            الطلبات: كل طلب وصل إيصاله، مع حالته. من هنا يُصدر الرابط بعد المراجعة، ويُلغى.
            القائمة لا تُفتح إلا بالمفتاح.
          </p>
          <button className="st-btn st-btn--ghost" type="submit" disabled={busy}>
            {busy ? "جارٍ الجلب…" : "اعرض الطلبات"}
          </button>
          {ordersNote ? <p className="st-form__note">{ordersNote}</p> : null}
          {orders.length ? (
            <ul className="st-orders">
              {orders.map((order) => (
                <li className="st-orders__row" key={order.code}>
                  <div className="st-orders__head">
                    <strong dir="ltr">{order.code}</strong>
                    <span>{order.title || order.book}</span>
                    <span>{money(order.amount)}</span>
                  </div>
                  <p className="st-orders__meta">
                    {order.name ? `${order.name} · ` : ""}
                    <span dir="ltr">{order.phone || "بلا رقم"}</span> ·{" "}
                    {order.status === "revoked"
                      ? "ملغى"
                      : order.status === "awaiting_review"
                      ? "بانتظار المراجعة"
                      : order.status === "released"
                      ? "مُصدَر"
                      : order.status === "receipt_received"
                      ? "إيصال مستلَم"
                      : order.status === "created"
                      ? "طلب جديد بلا إيصال"
                      : order.status || "—"}
                    {order.at ? ` · ${order.at.slice(0, 16).replace("T", " ")}` : ""}
                  </p>
                  <div className="st-orders__actions">
                    {order.hasReceipt ? (
                      <button
                        className="st-btn st-btn--ghost st-btn--mini"
                        type="button"
                        onClick={() => viewReceipt(null, order.code)}
                      >
                        الإيصال
                      </button>
                    ) : null}
                    <button
                      className="st-btn st-btn--ghost st-btn--mini"
                      type="button"
                      onClick={() => releaseOrder(order)}
                      disabled={busy || !order.book}
                    >
                      أصدر الرابط
                    </button>
                    <button
                      className="st-btn st-btn--ghost st-btn--mini"
                      type="button"
                      onClick={() => revokeOrder(order.code)}
                      disabled={busy}
                    >
                      ألغِ
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : null}
        </form>

        <form className="st-form st-form--release st-form--revoke" onSubmit={revoke} noValidate>
          <p className="st-form__note">
            إلغاء رابط أُصدر بإيصال: يُقرأ عند كل تنزيل، فيتوقف الرابط عن العمل في الحال.
          </p>
          <label className="st-field">
            <span>كود الطلب</span>
            <input
              type="text"
              dir="ltr"
              value={revokeForm.code}
              placeholder="BYP-XXXXX"
              onChange={(event) => setRevokeForm({ ...revokeForm, code: event.target.value.toUpperCase() })}
            />
          </label>
          <button className="st-btn st-btn--ghost" type="submit" disabled={busy}>
            ألغِ الرابط
          </button>
          {revokeNote ? <p className="st-form__note">{revokeNote}</p> : null}
        </form>

        <form className="st-form st-form--release st-form--revoke" onSubmit={viewReceipt} noValidate>
          <p className="st-form__note">
            الإيصالات محفوظة مشفّرة ولا تُفتح من أي رابط: تُعرض من هنا بكود الطلب والمفتاح.
          </p>
          <label className="st-field">
            <span>كود الطلب</span>
            <input
              type="text"
              dir="ltr"
              value={receiptCode}
              placeholder="BYP-XXXXX"
              onChange={(event) => setReceiptCode(event.target.value.toUpperCase())}
            />
          </label>
          <button className="st-btn st-btn--ghost" type="submit" disabled={busy}>
            اعرض الإيصال
          </button>
          {receiptNote ? <p className="st-form__note">{receiptNote}</p> : null}
          {receiptView ? (
            <img className="st-release__receipt" src={receiptView} alt="إيصال التحويل" />
          ) : null}
        </form>

        <form className="st-form st-form--release st-form--revoke" onSubmit={seed} noValidate>
          <p className="st-form__note">
            رفع ملفات الكتب إلى التخزين (مرة واحدة عند التجهيز): اختر الكتاب وملف EPUB الخاص به،
            فيصير رابط التحميل يسلّم الملف فعليًا. لا يقبل الملفات إلا بالمفتاح أعلاه.
          </p>
          <label className="st-field">
            <span>الكتاب</span>
            <select value={seedSlug} onChange={(event) => setSeedSlug(event.target.value)}>
              {BOOKS.map((item) => (
                <option value={item.slug} key={item.slug}>
                  {item.title}
                </option>
              ))}
            </select>
          </label>
          <label className="st-field">
            <span>ملف EPUB</span>
            <input
              type="file"
              accept="application/epub+zip"
              onChange={(event) => {
                setSeedNote("");
                setSeedFile(event.target.files && event.target.files[0] ? event.target.files[0] : null);
              }}
            />
          </label>
          <button className="st-btn st-btn--ghost" type="submit" disabled={busy}>
            ارفع الملف
          </button>
          {seedNote ? <p className="st-form__note">{seedNote}</p> : null}
        </form>

        {result ? (
          <div className="st-release__result">
            <p className="st-pay__label">الرابط ({result.book.title})</p>
            <p className="st-release__url" dir="ltr">
              {result.url}
            </p>
            <div className="st-release__actions">
              <Copy text={result.url} label="انسخ الرابط" />
            </div>
            <p className="st-form__note">
              صالح {result.days} يومًا من الآن. بعد ذلك أعد إصداره من نفس الصفحة.
            </p>
          </div>
        ) : null}
      </main>
      <Footer />
    </>
  );
};

// ------------------------------------------------------------ صفحات الترشيحات

const Disclosure = () => (
  <p className="st-picks-note">
    في هذه الصفحة روابط إلى أمازون مصر. إن اشتريت من رابط منها فقد أحصل على عمولة، والسعر الذي
    تدفعه لا يتغير. لا يوجد في الصفحة سعر مكتوب، لأن الأسعار تتغير كل شهر: الرابط يفتح السعر
    الحالي.
  </p>
);

const PicksIndex = () => (
  <>
    <Helmet>
      <title>{`ترشيحات: جهاز وكتاب قبل أن تبدأ | ${SITE_NAME}`}</title>
      <meta
        name="description"
        content="أربع صفحات قرار: لابتوب البرمجة الأول، كتب جافاسكريبت، تعلّم الشبكات، وقوالب السيرة الذاتية. معايير واضحة وما لا يستحق دفعك."
      />
      <link rel="canonical" href={absolute("/picks")} />
    </Helmet>
    <Top />
    <main className="st-wrap">
      <header className="st-hero">
        <p className="st-hero__eyebrow">ترشيحات</p>
        <h1 className="st-hero__title">قبل أن تشتري جهازًا أو كتابًا، اعرف ما يُقاس عليه</h1>
        <p className="st-hero__sub">
          أربع صفحات لكل قرار يقع فيه المبتدئ في مصر: لابتوب البرمجة الأول، كتاب جافاسكريبت، طريق
          تعلّم الشبكات، وقوالب السيرة الذاتية. كل صفحة تشرح المعيار أولًا، ثم تقترح ما تشتريه.
        </p>
      </header>
      <Disclosure />
      <div className="st-grid st-grid--picks">
        {PICKS.map((pick) => (
          <Link className="st-pick-card" to={`/picks/${pick.slug}`} key={pick.slug}>
            <p className="st-card__kick">{pick.kicker}</p>
            <h2>{pick.title}</h2>
            <p>{pick.description}</p>
            <span className="st-pick-card__more">اقرأ الصفحة</span>
          </Link>
        ))}
      </div>
    </main>
    <Footer />
  </>
);

const PickPage = () => {
  const { slug } = useParams();
  const pick = useMemo(() => PICKS.find((item) => item.slug === slug), [slug]);

  if (!pick) {
    return (
      <>
        <Top />
        <main className="st-wrap st-missing">
          <h1>لا توجد صفحة بهذا الرابط</h1>
          <Link className="st-btn" to="/picks">
            إلى الترشيحات
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{`${pick.title} | ${SITE_NAME}`}</title>
        <meta name="description" content={pick.description} />
        <link rel="canonical" href={absolute(`/picks/${pick.slug}`)} />
        <meta property="og:title" content={pick.title} />
        <meta property="og:description" content={pick.description} />
        <script type="application/ld+json">
          {ld(
            breadcrumbList([
              { name: SITE_NAME, path: "/" },
              { name: "ترشيحات", path: "/picks" },
              { name: pick.title, path: `/picks/${pick.slug}` },
            ])
          )}
        </script>
      </Helmet>
      <Top />
      <main className="st-wrap st-pick">
        <nav className="st-crumbs" aria-label="مسار الصفحة">
          <Link to="/">{SITE_NAME}</Link>
          <span aria-hidden="true">/</span>
          <Link to="/picks">ترشيحات</Link>
          <span aria-hidden="true">/</span>
          <span>{pick.kicker}</span>
        </nav>
        <article>
          <header className="st-pick__head">
            <p className="st-hero__eyebrow">{pick.kicker}</p>
            <h1>{pick.title}</h1>
            <p className="st-pick__lead">{pick.lead}</p>
            <p className="st-pick__meta">آخر مراجعة: {pick.updated}</p>
          </header>

          {pick.sections.map((section) => (
            <section className="st-pick__section" key={section.h}>
              <h2>{section.h}</h2>
              {section.p.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.list ? (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <section className="st-pick__section">
            <h2>ما أرشّحه</h2>
            <div className="st-pick__grid">
              {pick.picks.map((item) => (
                <div className="st-pick__item" key={item.name}>
                  <h3>{item.name}</h3>
                  <p>{item.why}</p>
                  <a
                    className="st-btn st-btn--ghost"
                    href={amazonSearch(item.query)}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                  >
                    شوف السعر على أمازون مصر
                  </a>
                </div>
              ))}
            </div>
          </section>

          {pick.faq ? (
            <section className="st-pick__section">
              <h2>أسئلة سريعة</h2>
              {pick.faq.map((item) => (
                <details className="st-faq__item" key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </section>
          ) : null}

          <section className="st-pick__section st-pick__section--honest">
            <h2>ما لا أستطيع أن أضمنه</h2>
            <p>{pick.honest}</p>
          </section>

          {pick.bypen ? (
            <section className="st-cross st-cross--tight">
              <p>
                وإن أردت أن تبدأ من كتاب عربي مكتوب لهذا الغرض:{" "}
                <Link to={`/store/${pick.bypen}`}>اقرأ فصلًا كاملًا قبل أن تشتري</Link>.
              </p>
            </section>
          ) : null}

          <Disclosure />
        </article>
      </main>
      <Footer />
    </>
  );
};


// ------------------------------------------------------- صفحة المراجع

// سطح ضيق لمن يراجع الطلبات: يقرأ القائمة، يرى الإيصال، ويصدر طلبًا واحدًا.
// لا مفتاح إدارة هنا ولا خانات له: مفتاح المراجع لا يرفع كتبًا ولا يلغي روابط،
// وتدويره في بيئة الخادم يقطع هذا الوصول وحده.
const ReviewPage = () => {
  const [key, setKey] = useState("");
  const [orders, setOrders] = useState([]);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState({ code: "", url: "" });
  const [released, setReleased] = useState(null);

  const post = async (action, body) => {
    const response = await fetch(`/api/store?a=${action}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ key, ...body }),
    });
    const data = await response.json().catch(() => ({}));
    return { ok: response.ok && data.ok, data };
  };

  const load = async (event) => {
    if (event) event.preventDefault();
    setNote("");
    setReleased(null);
    setBusy(true);
    try {
      const { ok, data } = await post("review-orders", {});
      if (!ok) {
        setNote(data.message || "تعذّر جلب الطلبات.");
        setOrders([]);
      } else {
        const rows = data.orders || [];
        setOrders(rows);
        const pending = rows.filter((row) => row.status === "awaiting_review").length;
        setNote(rows.length ? `${rows.length} طلبًا، منها ${pending} بانتظار المراجعة.` : "لا توجد طلبات بعد.");
      }
    } catch (error) {
      setNote("تعذّر الوصول إلى الخادم.");
    } finally {
      setBusy(false);
    }
  };

  const showReceipt = async (code) => {
    setNote("");
    setBusy(true);
    try {
      const response = await fetch("/api/store?a=review-receipt", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ key, code }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setNote(data.message || "تعذّر عرض الإيصال.");
      } else {
        const blob = await response.blob();
        setReceipt({ code, url: URL.createObjectURL(blob) });
      }
    } catch (error) {
      setNote("تعذّر الوصول إلى الخادم.");
    } finally {
      setBusy(false);
    }
  };

  const release = async (code) => {
    setNote("");
    setBusy(true);
    try {
      const { ok, data } = await post("review-release", { code });
      if (!ok) setNote(data.message || "تعذّر إصدار الطلب.");
      else {
        setReleased(data);
        await load();
      }
    } catch (error) {
      setNote("تعذّر الوصول إلى الخادم.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>{`مراجعة الطلبات | ${SITE_NAME}`}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <main className="st-wrap st-release">
        <h1 className="st-release__title">مراجعة الطلبات</h1>
        <p className="st-release__lead">
          تُقرأ الطلبات هنا، ويُرى الإيصال، ويُصدَر الطلب بعد التأكد من التحويل. هذه الصفحة لا ترفع
          كتبًا ولا تلغي روابط: لذلك لها مفتاحها الخاص.
        </p>

        <form className="st-form st-form--release" onSubmit={load} noValidate>
          <label className="st-field">
            <span>مفتاح المراجع</span>
            <input
              type="password"
              value={key}
              dir="ltr"
              autoComplete="off"
              onChange={(event) => setKey(event.target.value)}
            />
          </label>
          <button className="st-btn st-btn--big" type="submit" disabled={busy}>
            {busy ? "جارٍ الجلب…" : "اعرض الطلبات"}
          </button>
          {note ? <p className="st-form__note">{note}</p> : null}
        </form>

        {orders.length ? (
          <ul className="st-orders">
            {orders.map((order) => (
              <li className="st-orders__row" key={order.code}>
                <div className="st-orders__head">
                  <strong dir="ltr">{order.code}</strong>
                  <span>{order.title || order.book}</span>
                  <span>{money(order.amount)}</span>
                  {order.demo ? <span className="st-orders__demo">تجريبي</span> : null}
                </div>
                <p className="st-orders__meta">
                  {order.name ? `${order.name} · ` : ""}
                  {order.status === "awaiting_review"
                    ? "بانتظار المراجعة"
                    : order.status === "released"
                    ? "مُصدَر"
                    : order.status === "revoked"
                    ? "ملغى"
                    : order.status === "created"
                    ? "طلب جديد بلا إيصال"
                    : order.status || "—"}
                  {order.at ? ` · ${order.at.slice(0, 16).replace("T", " ")}` : ""}
                </p>
                <div className="st-orders__actions">
                  {order.hasReceipt ? (
                    <button className="st-btn st-btn--ghost st-btn--mini" type="button" onClick={() => showReceipt(order.code)} disabled={busy}>
                      الإيصال
                    </button>
                  ) : null}
                  <button
                    className="st-btn st-btn--ghost st-btn--mini"
                    type="button"
                    onClick={() => release(order.code)}
                    disabled={busy || order.status === "revoked"}
                  >
                    أرسل الكتاب
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : null}

        {receipt.url ? (
          <div className="st-release__result">
            <p className="st-pay__label">إيصال {receipt.code}</p>
            <img className="st-release__receipt" src={receipt.url} alt="إيصال التحويل" />
          </div>
        ) : null}

        {released ? (
          <div className="st-release__result">
            <p className="st-pay__label">
              {released.demo ? `رابط تجريبي — ${released.book.title}` : `رابط ${released.book.title}`}
            </p>
            {released.demo ? (
              <p className="st-form__note">
                هذا طلب تجريبي: الرابط يسلّم ملفًا تجريبيًا صغيرًا، لا الكتاب. الغرض تدريب خطوة
                الإصدار.
              </p>
            ) : null}
            <p className="st-release__url" dir="ltr">
              {released.url}
            </p>
            <div className="st-release__actions">
              <Copy text={released.url} label="انسخ الرابط" />
            </div>
          </div>
        ) : null}
      </main>
      <Footer />
    </>
  );
};

export { StoreIndex, BookPage, ReleasePage, ReviewPage, PicksIndex, PickPage };
