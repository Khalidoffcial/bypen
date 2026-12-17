// مسار HTML: كتابة أصلية لـ ByPen، فصول قصيرة مرقّمة، كل فصل شرح ومثال وتمرين.
const html = {
  id: "html",
  exampleKind: "html",
  title: { ar: "HTML", en: "HTML" },
  subtitle: { ar: "بنية صفحة الويب", en: "The structure of a web page" },
  summary: {
    ar: "اثنا عشر فصلًا تبدأ من أول وسم وتنتهي بصفحة سيرة ذاتية كاملة. كل فصل قصير، وفيه مثال تستطيع تشغيله وتمرين بحل مخفي.",
    en: "Twelve chapters from your first tag to a complete CV page. Each chapter is short, with a runnable example and an exercise with a hidden answer.",
  },
  chapters: [
    {
      id: "what-is-html",
      minutes: 4,
      title: { ar: "ما هي HTML؟", en: "What HTML is" },
      blocks: [
        { kind: "p", text: "HTML هي اللغة التي تصف بنية صفحة الويب: أي شيء عنوان، وأي شيء فقرة، وأين تبدأ الصورة وأين ينتهي الجدول. المتصفح يقرأ هذا الوصف ويحوّله إلى صفحة مرئية." },
        { kind: "p", text: "اللغة مبنية من وسوم (tags). الوسم يبدأ بعلامة أصغر من < وينتهي بعلامة أكبر من >، وغالبًا يأتي في زوج: وسم فتح ووسم إغلاق قبله شرطة مائلة." },
        { kind: "list", items: ["<p> فتح فقرة، و</p> إغلاقها.", "ما بين الوسمين يسمى المحتوى.", "الوسم مع محتواه يسمى عنصرًا.", "بعض الوسوم لا تحتاج إغلاقًا مثل <img> و<br>."] },
        { kind: "p", text: "HTML ليست لغة برمجة: لا شروط فيها ولا حلقات. هي وصف للبنية فقط، واللون والشكل يأتيان من CSS، والتفاعل من JavaScript." },
        { kind: "tip", text: "اكتب الوسوم بحروف صغيرة، وضع كل عنصر في سطر عند التطويل، وأغلق الوسم مباشرة بعد كتابته حتى لا تنساه." },
      ],
      example: {
        code: '<h1>مرحبًا بك في ByPen</h1>\n<p>هذه أول صفحة أكتبها بنفسي.</p>',
        note: "اضغط شغّل المثال لترى كيف يفهم المتصفح الوسمين.",
      },
      exercise: {
        task: "اكتب عنوانًا من مستويين: عنوان رئيسي باسمك، وفقرة تحته بسطر واحد عنك.",
        answer: '<h1>خالد</h1>\n<p>أتعلم البرمجة وأكتب ما أتعلمه.</p>',
      },
    },
    {
      id: "page-structure",
      minutes: 5,
      title: { ar: "هيكل الصفحة الكامل", en: "The full page structure" },
      blocks: [
        { kind: "p", text: "كل صفحة HTML تبدأ بتصريح النوع ثم عنصر html الذي يحتوي كل شيء. داخله قسمان: head لبيانات الصفحة التي لا تظهر للزائر، وbody لكل ما يظهر على الشاشة." },
        { kind: "list", items: ["<!DOCTYPE html> يخبر المتصفح أن الملف HTML حديث.", "<html lang=\"ar\"> يحدد لغة الصفحة، ومفيد للبحث وقارئ الشاشة.", "<head> يحمل عنوان التبويب والترميز والملفات المرتبطة.", "<body> يحمل المحتوى المرئي."] },
        { kind: "p", text: "عنوان التبويب يأتي من عنصر title داخل head، وهو أول ما يراه الزائر في نتائج البحث أيضًا. الترميز utf-8 ضروري لظهور العربية بشكل صحيح." },
        { kind: "tip", text: "انسخ هذا الهيكل في كل صفحة جديدة بدل كتابته من الصفر." },
      ],
      example: {
        code: '<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n  <head>\n    <meta charset="utf-8" />\n    <title>صفحتي الأولى</title>\n  </head>\n  <body>\n    <h1>أهلًا</h1>\n    <p>هذا نص داخل الصفحة.</p>\n  </body>\n</html>',
        note: "لاحظ أن كل ما كتبناه سابقًا كان يعيش داخل body.",
      },
      exercise: {
        task: "أنشئ هيكل صفحة كاملًا بعنوان تبويب «تمارين» وفيه فقرة واحدة.",
        answer: '<!DOCTYPE html>\n<html lang="ar">\n  <head>\n    <meta charset="utf-8" />\n    <title>تمارين</title>\n  </head>\n  <body>\n    <p>أول تمرين.</p>\n  </body>\n</html>',
      },
    },
    {
      id: "headings-and-text",
      minutes: 5,
      title: { ar: "العناوين والفقرات والنص", en: "Headings, paragraphs and text" },
      blocks: [
        { kind: "p", text: "العناوين ستة مستويات من h1 إلى h6. المستوى الأول للعنوان الرئيسي في الصفحة، وما بعده للأقسام الفرعية بالتدريج. لا تستخدم العنوان لتكبير خط: الشكل مهمة CSS، والمستوى مهمة البنية." },
        { kind: "p", text: "الفقرة عنصر p. المتصفح يتجاهل أسطرك الفارغة ومسافاتك الزائدة ويجمع النص في فقرة واحدة، فإذا أردت فقرة جديدة فاكتب p جديدة." },
        { kind: "list", items: ["<strong> نص مهم بخط عريض.", "<em> نص تشديد بمائل.", "<br> سطر جديد داخل نفس الفقرة.", "<small> ملاحظة صغيرة.", "<blockquote> اقتباس طويل."] },
        { kind: "p", text: "العربية تكتب من اليمين إلى اليسار، لذلك نضع dir=\"rtl\" على html أو على العنصر نفسه إذا كان النص عربيًا داخل صفحة إنجليزية." },
      ],
      example: {
        code: '<h1>عنوان الصفحة</h1>\n<h2>قسم أول</h2>\n<p>فقرة فيها <strong>كلمة مهمة</strong> وكلمة <em>مشددة</em>.</p>\n<h2>قسم ثانٍ</h2>\n<blockquote>اقتباس قصير.</blockquote>',
        note: "جرّب أن تحذف وسم إغلاق الفقرة وترى كيف يتصرف المتصفح.",
      },
      exercise: {
        task: "اكتب صفحة فيها عنوان رئيسي، وقسمان بعنوانين فرعيين، وفقرة تحت كل قسم فيها كلمة عريضة.",
        answer: '<h1>ملاحظاتي</h1>\n<h2>ما تعلمته اليوم</h2>\n<p>تعلمت أن <strong>العنوان</strong> يصف البنية.</p>\n<h2>سؤالي</h2>\n<p>كيف أضيف <strong>صورة</strong>؟</p>',
      },
    },
    {
      id: "lists",
      minutes: 5,
      title: { ar: "القوائم", en: "Lists" },
      blocks: [
        { kind: "p", text: "ثلاث قوائم في HTML: غير مرقمة ul، ومرقمة ol، وقائمة تعريف dl. العنصر داخل الأولى والثانية هو li." },
        { kind: "p", text: "استخدم ol حين يكون الترتيب مهمًا (خطوات)، وul حين لا يكون (مكونات). لا تكتب أرقامًا بيدك داخل ul." },
        { kind: "list", items: ["ul قائمة نقطية.", "ol قائمة مرقمة، ويمكن تغيير بدايتها بخاصية start.", "dl قائمة مصطلحات: dt للمصطلح وdd لشرحه.", "القوائم تتداخل: قائمة داخل عنصر li."] },
      ],
      example: {
        code: '<h2>خطوات النشر</h2>\n<ol>\n  <li>اكتب الصفحة.</li>\n  <li>احفظ الملف بامتداد .html.</li>\n  <li>افتحه في المتصفح.</li>\n</ol>\n<h2>ما تحتاجه</h2>\n<ul>\n  <li>محرر نصوص</li>\n  <li>متصفح</li>\n</ul>',
        note: "قارن بين النقاط والأرقام في المعاينة.",
      },
      exercise: {
        task: "اكتب قائمة مرقمة بثلاث وجبات تحبها، ثم قائمة غير مرقمة بمكونات واحدة منها.",
        answer: '<ol>\n  <li>كشري</li>\n  <li>ملوخية</li>\n  <li>فطير</li>\n</ol>\n<ul>\n  <li>أرز</li>\n  <li>عدس</li>\n  <li>بصل</li>\n</ul>',
      },
    },
    {
      id: "links",
      minutes: 5,
      title: { ar: "الروابط", en: "Links" },
      blocks: [
        { kind: "p", text: "الرابط عنصر a، وهو أهم عنصر في الويب لأنه يصل الصفحات ببعضها. العنوان يأتي في الخاصية href، والنص بين الوسمين هو ما يضغط عليه الزائر." },
        { kind: "list", items: ["رابط خارجي: href=\"https://example.com\".", "رابط داخلي: href=\"/articles\".", "رابط إلى قسم في نفس الصفحة: href=\"#section-id\".", "بريد: href=\"mailto:name@example.com\".", "تبويب جديد: target=\"_blank\" مع rel=\"noopener noreferrer\"."] },
        { kind: "p", text: "نص الرابط يجب أن يوصف وجهته، فلا تكتب «اضغط هنا» بل «اقرأ دليل النشر». هذا يفيد الزائر وقارئ الشاشة ومحرك البحث." },
        { kind: "tip", text: "عند فتح رابط في تبويب جديد أضف rel=\"noopener\" لأسباب أمنية." },
      ],
      example: {
        code: '<p>اقرأ <a href="https://bypen.vercel.app" target="_blank" rel="noopener noreferrer">موقع ByPen</a>.</p>\n<p><a href="#footer">انتقل إلى أسفل الصفحة</a></p>\n<p><a href="mailto:hello@example.com">راسلنا</a></p>',
        note: "الرابط الداخلي يعمل إذا كان في الصفحة عنصر id=\"footer\".",
      },
      exercise: {
        task: "اكتب فقرة فيها رابط إلى موقع تحبه يفتح في تبويب جديد، ورابط بريد.",
        answer: '<p>أتابع <a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">توثيق MDN</a>.</p>\n<p><a href="mailto:me@example.com">راسلني</a></p>',
      },
    },
    {
      id: "images",
      minutes: 5,
      title: { ar: "الصور", en: "Images" },
      blocks: [
        { kind: "p", text: "الصورة عنصر img، ومسارها في src. ليس لها وسم إغلاق، ولذلك تسمى عنصرًا فارغًا." },
        { kind: "p", text: "الخاصية alt ليست زينة: هي النص البديل الذي يقرأه قارئ الشاشة ويظهر إذا فشل تحميل الصورة. اكتب فيها وصفًا حقيقيًا، واتركها فارغة فقط للصور الزخرفية." },
        { kind: "list", items: ["src مسار الصورة.", "alt وصف بديل.", "width وheight يحجزان مساحة للصورة فلا تقفز الصفحة عند التحميل.", "loading=\"lazy\" يؤجل تحميل الصور البعيدة عن الشاشة."] },
      ],
      example: {
        code: '<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Backlit_Laptop_Keyboard.jpg/500px-Backlit_Laptop_Keyboard.jpg" alt="لوحة مفاتيح مضاءة من الخلف" width="320" height="213" loading="lazy" />',
        note: "هذه الصورة من ويكيميديا كومنز برخصة حرة.",
      },
      exercise: {
        task: "أضف صورة لقطتك مع نص بديل مناسب وعرض 300 بكسل.",
        answer: '<img src="cat.jpg" alt="قطة رمادية تجلس على النافذة" width="300" loading="lazy" />',
      },
    },
    {
      id: "tables",
      minutes: 6,
      title: { ar: "الجداول", en: "Tables" },
      blocks: [
        { kind: "p", text: "الجدول للبيانات فقط، لا لترتيب الصفحة. يتكون من table ثم صفوف tr، وداخل كل صف خلايا th للعناوين وtd للبيانات." },
        { kind: "list", items: ["thead رأس الجدول، وtbody جسمه.", "caption عنوان الجدول، يظهر فوقه ويقرأه قارئ الشاشة.", "colspan وrowspan تدمجان الأعمدة والصفوف.", "لا تستخدم الجداول لعمل أعمدة الصفحة، استخدم CSS."] },
      ],
      example: {
        code: '<table>\n  <caption>درجاتي</caption>\n  <thead>\n    <tr><th>المادة</th><th>الدرجة</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>الرياضيات</td><td>18</td></tr>\n    <tr><td>اللغة</td><td>16</td></tr>\n  </tbody>\n</table>',
        note: "الجدول بلا CSS يبدو بسيطًا، وهذا طبيعي.",
      },
      exercise: {
        task: "أنشئ جدولًا بثلاث مواد ودرجتين لكل مادة (أعمال السنة والامتحان).",
        answer: '<table>\n  <thead>\n    <tr><th>المادة</th><th>أعمال السنة</th><th>الامتحان</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>الرياضيات</td><td>9</td><td>18</td></tr>\n    <tr><td>اللغة</td><td>8</td><td>16</td></tr>\n    <tr><td>العلوم</td><td>7</td><td>15</td></tr>\n  </tbody>\n</table>',
      },
    },
    {
      id: "forms-basics",
      minutes: 6,
      title: { ar: "النماذج: الحقول والأزرار", en: "Forms: fields and buttons" },
      blocks: [
        { kind: "p", text: "النموذج form هو المكان الذي يدخل فيه الزائر بيانات ويرسلها. كل حقل له نوع يحدده input، وكل حقل يحتاج label مرتبطًا به." },
        { kind: "list", items: ["text نص قصير، وemail بريد، وpassword كلمة سر.", "number رقم، وdate تاريخ.", "checkbox مربع اختيار، وradio اختيار واحد من عدة.", "submit زر إرسال.", "for في label يساوي id في input، فالضغط على العنوان ينشّط الحقل."] },
        { kind: "p", text: "required يجعل الحقل إلزاميًا، وplaceholder نص إرشادي يختفي عند الكتابة. لا تعتمد على placeholder بدل label." },
      ],
      example: {
        code: '<form>\n  <label for="name">الاسم</label>\n  <input id="name" name="name" type="text" required />\n\n  <label for="email">البريد</label>\n  <input id="email" name="email" type="email" placeholder="you@example.com" />\n\n  <button type="submit">إرسال</button>\n</form>',
        note: "جرّب الضغط على كلمة الاسم: المؤشر ينتقل إلى الحقل.",
      },
      exercise: {
        task: "أنشئ نموذج تسجيل فيه الاسم والبريد وكلمة سر إلزامية وزر إرسال.",
        answer: '<form>\n  <label for="n">الاسم</label>\n  <input id="n" name="name" type="text" required />\n  <label for="e">البريد</label>\n  <input id="e" name="email" type="email" required />\n  <label for="p">كلمة السر</label>\n  <input id="p" name="password" type="password" required />\n  <button type="submit">تسجيل</button>\n</form>',
      },
    },
    {
      id: "forms-more",
      minutes: 5,
      title: { ar: "النماذج: القوائم والنصوص الطويلة", en: "Forms: selects and long text" },
      blocks: [
        { kind: "p", text: "الاختيار من قائمة يتم بعنصر select، وكل خيار داخله option. النص الطويل في textarea، وعدد أسطره في rows." },
        { kind: "list", items: ["selected تحدد الخيار الافتراضي.", "multiple تسمح باختيار أكثر من خيار.", "textarea له وسم إغلاق، والنص الافتراضي يوضع بين الوسمين.", "fieldset وlegend يجمعان حقولًا مترابطة."] },
      ],
      example: {
        code: '<form>\n  <fieldset>\n    <legend>تفضيلاتك</legend>\n    <label for="city">المدينة</label>\n    <select id="city" name="city">\n      <option value="cairo">القاهرة</option>\n      <option value="giza" selected>الجيزة</option>\n      <option value="alex">الإسكندرية</option>\n    </select>\n\n    <label for="note">ملاحظات</label>\n    <textarea id="note" name="note" rows="3"></textarea>\n  </fieldset>\n</form>',
        note: "fieldset يرسم إطارًا حول المجموعة بعنوان من legend.",
      },
      exercise: {
        task: "أنشئ نموذجًا فيه قائمة بلدين ونص طويل لثلاثة أسطر.",
        answer: '<form>\n  <label for="c">البلد</label>\n  <select id="c" name="country">\n    <option>مصر</option>\n    <option>السعودية</option>\n  </select>\n  <label for="m">رسالتك</label>\n  <textarea id="m" name="message" rows="3"></textarea>\n</form>',
      },
    },
    {
      id: "semantic-html",
      minutes: 6,
      title: { ar: "العناصر الدلالية", en: "Semantic elements" },
      blocks: [
        { kind: "p", text: "قبل HTML الحديث كانت الصفحة تُبنى من div فقط. العناصر الدلالية تعطي كل جزء اسمًا يدل على وظيفته، فيفهمها محرك البحث وقارئ الشاشة قبل أن يراها الزائر." },
        { kind: "list", items: ["header أعلى الصفحة أو القسم.", "nav مجموعة روابط التنقل.", "main المحتوى الأساسي، واحد فقط في الصفحة.", "article محتوى مستقل يمكن نشره وحده.", "section قسم بعنوان.", "aside محتوى جانبي.", "footer أسفل الصفحة."] },
        { kind: "p", text: "القاعدة: لا تستخدم section بلا عنوان، ولا تضع كل شيء داخل main. البنية الجيدة تعني أنك تستطيع رسم خريطة الصفحة من الوسوم وحدها." },
      ],
      example: {
        code: '<header>\n  <h1>مدونتي</h1>\n  <nav><a href="/">الرئيسية</a> <a href="/about">عني</a></nav>\n</header>\n<main>\n  <article>\n    <h2>أول مقال</h2>\n    <p>نص المقال.</p>\n  </article>\n</main>\n<footer><p>جميع الحقوق محفوظة.</p></footer>',
        note: "لاحظ أن كل جزء يحمل اسم وظيفته.",
      },
      exercise: {
        task: "أعد بناء صفحة بسيطة: رأس فيه عنوان وتنقل، محتوى فيه مقالتان، وتذييل.",
        answer: '<header>\n  <h1>صفحتي</h1>\n  <nav><a href="/">الرئيسية</a></nav>\n</header>\n<main>\n  <article><h2>مقال أول</h2><p>نص.</p></article>\n  <article><h2>مقال ثانٍ</h2><p>نص.</p></article>\n</main>\n<footer><p>نهاية الصفحة.</p></footer>',
      },
    },
    {
      id: "attributes-and-accessibility",
      minutes: 6,
      title: { ar: "السمات وإمكانية الوصول", en: "Attributes and accessibility" },
      blocks: [
        { kind: "p", text: "السمة معلومة إضافية على العنصر، تُكتب داخل وسم الفتح بصيغة اسم=\"قيمة\". بعض السمات عامة تعمل على كل العناصر، وبعضها خاص بعنصر واحد." },
        { kind: "list", items: ["id معرف فريد في الصفحة.", "class تصنيف يمكن تكراره، ويستخدمه CSS.", "title نص يظهر عند الوقوف بالمؤشر.", "lang وdir لغة النص واتجاهه.", "hidden يخفي العنصر، وtabindex يغير ترتيب التنقل بلوحة المفاتيح."] },
        { kind: "p", text: "إمكانية الوصول ليست إضافة لاحقة: صورة بلا alt، وزر بلا نص واضح، ورابط مكتوب «اضغط هنا» كلها تجعل الصفحة أسوأ لكل زائر لا يستخدم الفأرة." },
        { kind: "tip", text: "جرّب التنقل في صفحتك بمفتاح Tab فقط. إن ضعت، فالزائر الكفيف سيضيع أيضًا." },
      ],
      example: {
        code: '<p lang="en" dir="ltr">This sentence is in English.</p>\n<p>وهذه فقرة عربية داخل نفس الصفحة.</p>\n<button type="button" aria-label="إغلاق النافذة">×</button>',
        note: "aria-label يشرح زرًا بلا نص مقروء.",
      },
      exercise: {
        task: "اكتب فقرة إنجليزية داخل صفحة عربية مع تحديد اللغة والاتجاه، وزر يحمل رمز × مع شرح نصي.",
        answer: '<p lang="en" dir="ltr">Hello there.</p>\n<button type="button" aria-label="إغلاق">×</button>',
      },
    },
    {
      id: "project-cv-page",
      minutes: 10,
      title: { ar: "مشروع: صفحة سيرة ذاتية", en: "Project: a CV page" },
      blocks: [
        { kind: "p", text: "نجمع كل ما سبق في صفحة واحدة: رأس بالاسم، قسم عني، قائمة مهارات، جدول خبرات، ونموذج تواصل. لا CSS هنا؛ الهدف بنية سليمة." },
        { kind: "p", text: "ابدأ بالبنية الدلالية ثم املأ المحتوى. راجع صفحتك بعد الكتابة: هل كل صورة لها alt؟ هل كل حقل له label؟ هل يوجد main واحد؟" },
      ],
      example: {
        code: '<header>\n  <h1>خالد عبد الحميد</h1>\n  <p>طالب ومتعلم برمجة</p>\n</header>\n<main>\n  <section>\n    <h2>عني</h2>\n    <p>أتعلم تطوير الويب وأكتب ملاحظاتي.</p>\n  </section>\n  <section>\n    <h2>المهارات</h2>\n    <ul>\n      <li>HTML</li>\n      <li>تنظيم الملفات</li>\n    </ul>\n  </section>\n  <section>\n    <h2>تواصل</h2>\n    <form>\n      <label for="msg">رسالتك</label>\n      <textarea id="msg" name="msg" rows="3"></textarea>\n      <button type="submit">إرسال</button>\n    </form>\n  </section>\n</main>\n<footer><p>© 2026</p></footer>',
        note: "هذه الصفحة صالحة للنشر كما هي، وستحسن مظهرها بـ CSS في المسار التالي.",
      },
      exercise: {
        task: "أضف قسمًا للخبرات بجدول فيه السنة والجهة، وقسمًا للغات.",
        answer: '<section>\n  <h2>الخبرات</h2>\n  <table>\n    <thead><tr><th>السنة</th><th>الجهة</th></tr></thead>\n    <tbody>\n      <tr><td>2025</td><td>تدريب صيفي</td></tr>\n    </tbody>\n  </table>\n</section>\n<section>\n  <h2>اللغات</h2>\n  <ul><li>العربية</li><li>الإنجليزية</li></ul>\n</section>',
      },
    },
  ],
  cheatsheet: [
    {
      group: { ar: "هيكل الصفحة", en: "Page structure" },
      items: [
        { code: "<!DOCTYPE html>", note: { ar: "تصريح النوع، أول سطر", en: "doctype, first line" } },
        { code: '<html lang="ar" dir="rtl">', note: { ar: "جذر الصفحة ولغتها", en: "page root, language" } },
        { code: "<head> … </head>", note: { ar: "بيانات لا تظهر", en: "data, not shown" } },
        { code: '<meta charset="utf-8" />', note: { ar: "ترميز عربي سليم", en: "UTF-8 encoding" } },
        { code: "<title>عنوان</title>", note: { ar: "عنوان التبويب", en: "tab title" } },
        { code: "<body> … </body>", note: { ar: "المحتوى المرئي", en: "visible content" } },
      ],
    },
    {
      group: { ar: "النص والعناوين", en: "Text and headings" },
      items: [
        { code: "<h1> … <h6>", note: { ar: "ستة مستويات", en: "six levels" } },
        { code: "<p>فقرة</p>", note: { ar: "فقرة نص", en: "paragraph" } },
        { code: "<strong>", note: { ar: "أهمية", en: "importance" } },
        { code: "<em>", note: { ar: "تشديد", en: "emphasis" } },
        { code: "<br />", note: { ar: "سطر جديد", en: "line break" } },
        { code: "<blockquote>", note: { ar: "اقتباس", en: "quote" } },
      ],
    },
    {
      group: { ar: "القوائم", en: "Lists" },
      items: [
        { code: "<ul><li>", note: { ar: "قائمة نقطية", en: "bulleted list" } },
        { code: "<ol><li>", note: { ar: "قائمة مرقمة", en: "numbered list" } },
        { code: "<dl><dt><dd>", note: { ar: "مصطلح وشرح", en: "term and definition" } },
      ],
    },
    {
      group: { ar: "الروابط والصور", en: "Links and images" },
      items: [
        { code: '<a href="/page">', note: { ar: "رابط داخلي", en: "internal link" } },
        { code: '<a href="https://…">', note: { ar: "رابط خارجي", en: "external link" } },
        { code: 'target="_blank" rel="noopener"', note: { ar: "تبويب جديد", en: "new tab" } },
        { code: '<a href="mailto:…">', note: { ar: "بريد", en: "email" } },
        { code: '<img src="…" alt="…">', note: { ar: "صورة ونص بديل", en: "image and alt" } },
        { code: 'loading="lazy"', note: { ar: "تحميل مؤجل", en: "lazy load" } },
      ],
    },
    {
      group: { ar: "الجداول", en: "Tables" },
      items: [
        { code: "<table>", note: { ar: "الجدول", en: "table" } },
        { code: "<caption>", note: { ar: "عنوان الجدول", en: "caption" } },
        { code: "<thead> <tbody>", note: { ar: "الرأس والجسم", en: "head and body" } },
        { code: "<tr> <th> <td>", note: { ar: "صف وعنوان خلية وخلية", en: "row, header, cell" } },
        { code: 'colspan="2"', note: { ar: "دمج أعمدة", en: "span columns" } },
      ],
    },
    {
      group: { ar: "النماذج", en: "Forms" },
      items: [
        { code: "<form>", note: { ar: "نموذج", en: "form" } },
        { code: '<label for="id">', note: { ar: "عنوان الحقل", en: "field label" } },
        { code: '<input type="text">', note: { ar: "حقل نص", en: "text input" } },
        { code: 'type="email|password|number|date"', note: { ar: "أنواع الحقول", en: "field types" } },
        { code: 'type="checkbox" / "radio"', note: { ar: "اختيار متعدد أو واحد", en: "checkbox / radio" } },
        { code: "<select><option>", note: { ar: "قائمة اختيار", en: "select list" } },
        { code: '<textarea rows="3">', note: { ar: "نص طويل", en: "long text" } },
        { code: "required", note: { ar: "حقل إلزامي", en: "required field" } },
      ],
    },
    {
      group: { ar: "العناصر الدلالية", en: "Semantic elements" },
      items: [
        { code: "<header> <footer>", note: { ar: "رأس وتذييل", en: "header and footer" } },
        { code: "<nav>", note: { ar: "تنقل", en: "navigation" } },
        { code: "<main>", note: { ar: "المحتوى الأساسي", en: "main content" } },
        { code: "<article> <section>", note: { ar: "مقال وقسم", en: "article and section" } },
        { code: "<aside>", note: { ar: "محتوى جانبي", en: "aside" } },
      ],
    },
    {
      group: { ar: "سمات عامة", en: "Global attributes" },
      items: [
        { code: 'id="unique"', note: { ar: "معرف فريد", en: "unique id" } },
        { code: 'class="name"', note: { ar: "تصنيف", en: "class" } },
        { code: 'lang="en" dir="ltr"', note: { ar: "لغة واتجاه", en: "language and direction" } },
        { code: 'aria-label="…"', note: { ar: "وصف لقارئ الشاشة", en: "screen reader label" } },
        { code: "hidden", note: { ar: "إخفاء", en: "hide" } },
      ],
    },
  ],
};

export default html;
