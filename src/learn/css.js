// مسار CSS: كتابة أصلية لـ ByPen. اثنا عشر فصلًا قصيرًا، كل فصل شرح ومثال يعمل وتمرين بحل مخفي.
const css = {
  id: "css",
  exampleKind: "css",
  title: { ar: "CSS", en: "CSS" },
  subtitle: { ar: "شكل الصفحة وتنسيقها", en: "The look of a web page" },
  summary: {
    ar: "اثنا عشر فصلًا تبدأ من أول لون وتنتهي بتخطيط متجاوب كامل. كل مثال يعمل أمامك داخل الصفحة، وكل فصل ينتهي بتمرين قصير.",
    en: "Twelve chapters from your first colour to a complete responsive layout. Every example runs in the page, and each chapter ends with a short exercise.",
  },
  chapters: [
    {
      id: "what-is-css",
      minutes: 4,
      title: { ar: "ما هي CSS؟", en: "What CSS is" },
      blocks: [
        { kind: "p", text: "CSS هي اللغة التي تحدد شكل صفحة الويب: اللون والخط والمسافات وترتيب العناصر. HTML تصف البنية، وCSS تصف المظهر. الصفحة نفسها تستطيع أن تظهر بوجهين مختلفين تمامًا بتغيير ملف CSS واحد." },
        { kind: "p", text: "القاعدة في CSS مبنية من ثلاثة أجزاء: محدِّد (selector) يختار العناصر، ثم خاصية (property)، ثم قيمة (value). القاعدة كلها تكتب بين قوسين معقوفين بعد المحدد." },
        { kind: "code", text: "h1 {\n  color: #1b3a6b;\n  font-size: 32px;\n}" },
        { kind: "list", items: ["المحدد h1 يختار كل عناوين المستوى الأول في الصفحة.", "color تغيّر لون النص.", "font-size تغيّر حجم الخط.", "كل تصريح ينتهي بفاصلة منقوطة."] },
        { kind: "tip", text: "اكتب الأنماط في ملف خارجي واربطه بـ link داخل head، ولا تكتب style داخل كل عنصر. الملف الواحد يخدم كل الصفحات." },
      ],
      example: {
        code: "h1 {\n  color: #1b3a6b;\n  font-size: 34px;\n}\np {\n  color: #444;\n  line-height: 1.9;\n}",
        note: "المعاينة تعرض صفحة فيها عنوان وفقرة وزر. لاحظ كيف تغيّر النص وحده دون أن نلمس HTML.",
      },
      exercise: {
        task: "اجعل لون كل الفقرات رماديًا (#555) وحجم خطها 18px.",
        answer: "p {\n  color: #555;\n  font-size: 18px;\n}",
      },
    },
    {
      id: "selectors",
      minutes: 5,
      title: { ar: "المحددات", en: "Selectors" },
      blocks: [
        { kind: "p", text: "المحدد يحدد من يتأثر بالقاعدة. أبسطها اسم الوسم نفسه، ثم الصنف (class) ويبدأ بنقطة، ثم المعرّف (id) ويبدأ بعلامة #." },
        { kind: "list", items: ["p يختار كل الفقرات.", ".card يختار كل عنصر يحمل الصنف card.", "#site-title يختار العنصر الذي معرّفه site-title وحده.", "h1, h2 يختار النوعين معًا في قاعدة واحدة."] },
        { kind: "p", text: "يمكن تركيب المحددات: .card h2 يعني العناوين من المستوى الثاني التي تقع داخل عنصر صنفه card. التركيب هو ما يجعل التنسيق محصورًا في مكانه بدل أن يسري على الصفحة كلها." },
        { kind: "p", text: "الأولوية عند التعارض: المعرّف أقوى من الصنف، والصنف أقوى من اسم الوسم. أسهل طريقة للنجاة من فوضى الأولويات أن تلتزم بالأصناف وحدها." },
        { kind: "tip", text: "لا تستخدم id للتنسيق. احفظه للروابط داخل الصفحة وللاختبارات، واستخدم الأصناف للتنسيق." },
      ],
      example: {
        code: ".box {\n  border: 1px solid #c9d4e3;\n  border-radius: 10px;\n  padding: 14px;\n}\n.box h1 {\n  color: #1b3a6b;\n  font-size: 22px;\n}",
        note: "الصنف box على العنصر الأب جعل القاعدة تصل إلى العنوان داخله فقط.",
      },
      exercise: {
        task: "اكتب قاعدة تعطي كل عنصر صنفه note خلفية صفراء فاتحة (#fff6d5).",
        answer: ".note {\n  background: #fff6d5;\n}",
      },
    },
    {
      id: "colors-and-backgrounds",
      minutes: 5,
      title: { ar: "الألوان والخلفيات", en: "Colours and backgrounds" },
      blocks: [
        { kind: "p", text: "اللون في CSS يكتب بثلاث طرق: اسم مثل navy، أو سادس عشري مثل #1b3a6b، أو rgb(27, 58, 107). الطريقة الثالثة وحدها تسمح بإضافة الشفافية: rgba(27, 58, 107, 0.5)." },
        { kind: "p", text: "color تلوّن النص، وbackground-color تلوّن الخلفية، وborder-color تلوّن الحدود. للخلفية أيضًا background-image لوضع صورة أو تدرّج لوني." },
        { kind: "list", items: ["#000 أسود و#fff أبيض، والباقي بينهما.", "background-repeat يمنع تكرار الصورة.", "background-size: cover يملأ العنصر بالصورة دون تشويه.", "الشفافية عبر rgba أو عبر opacity للعنصر كله."] },
        { kind: "tip", text: "نسبة التباين بين النص والخلفية ليست ذوقًا: النص العادي يحتاج تباينًا لا يقل عن 4.5 إلى 1 ليقرأه الجميع." },
      ],
      example: {
        code: "body {\n  background: #f4f6fa;\n  color: #16233a;\n}\nh1 {\n  color: #1b3a6b;\n}\np {\n  background: rgba(27, 58, 107, 0.08);\n  padding: 10px;\n}",
        note: "خلفية الفقرة شفافة، لذلك يظهر لون الصفحة من تحتها.",
      },
      exercise: {
        task: "أعط جسم الصفحة خلفية #fafafa والنص لون #222.",
        answer: "body {\n  background: #fafafa;\n  color: #222;\n}",
      },
    },
    {
      id: "text-and-fonts",
      minutes: 6,
      title: { ar: "النص والخطوط", en: "Text and fonts" },
      blocks: [
        { kind: "p", text: "الخط يحدد بـ font-family، وتكتب بعده بدائل مفصولة بفواصل: الخط الأول، فإن لم يوجد ينتقل المتصفح إلى الثاني، وينتهي دائمًا بعائلة عامة مثل sans-serif أو serif." },
        { kind: "p", text: "حجم الخط font-size، وسماكته font-weight من 100 إلى 900، والمسافة بين الأسطر line-height. للنص العربي حاجة خاصة: line-height صغير يقصّ التشكيل والحروف النازلة، فاجعلها 1.7 على الأقل." },
        { kind: "list", items: ["text-align: right يضبط محاذاة النص.", "text-decoration: none يزيل خط الرابط.", "letter-spacing يضبط المسافة بين الحروف.", "text-transform: uppercase يحوّل إلى حروف كبيرة، ولا يفيد العربية."] },
        { kind: "p", text: "لا تستخدم rem وpx بلا سبب: rem تتبع حجم خط الجذر، فتكبر مع إعدادات القارئ. اجعل أحجام النص بـ rem والمسافات الدقيقة بـ px." },
        { kind: "tip", text: "خطان فقط في الموقع كله: واحد للعناوين وواحد للنص. كل خط إضافي يبطئ الصفحة ويشتت القارئ." },
      ],
      example: {
        code: "h1 {\n  font-family: Georgia, serif;\n  font-size: 2rem;\n  line-height: 1.3;\n}\np {\n  font-family: system-ui, sans-serif;\n  font-size: 1.0625rem;\n  line-height: 1.9;\n  text-align: right;\n}",
        note: "العنوان بخط مشبّك والنص بخط بسيط، والمسافة بين الأسطر واسعة لأن النص عربي.",
      },
      exercise: {
        task: "اجعل خط الفقرات بلا تشطيب (sans-serif) وحجمه 1.1rem والمسافة بين الأسطر 1.8.",
        answer: "p {\n  font-family: sans-serif;\n  font-size: 1.1rem;\n  line-height: 1.8;\n}",
      },
    },
    {
      id: "box-model",
      minutes: 6,
      title: { ar: "صندوق العنصر", en: "The box model" },
      blocks: [
        { kind: "p", text: "كل عنصر في الصفحة صندوق من أربع طبقات: المحتوى في الوسط، حوله الحشو padding، ثم الحد border، ثم الهامش margin الذي يفصله عن جيرانه." },
        { kind: "p", text: "الحشو يقع داخل الحد ويأخذ لون الخلفية، والهامش يقع خارجه ولا يأخذ شيئًا. هذا الفرق هو أكثر ما يخلط بين المبتدئين." },
        { kind: "list", items: ["padding: 16px يضبط الجهات الأربع.", "padding: 8px 16px يعني رأسيًا 8 وأفقيًا 16.", "margin: 0 auto يوسّط عنصرًا له عرض محدد.", "box-sizing: border-box يجعل العرض يشمل الحشو والحد."] },
        { kind: "p", text: "اجعل box-sizing: border-box على كل العناصر مرة واحدة في أول ملف CSS. بعده يصبح العرض الذي تكتبه هو العرض الذي تراه." },
        { kind: "tip", text: "الهامش بين عنصرين متجاورين رأسيًا يندمج ويأخذ الأكبر منهما، لا مجموعهما. هذا سلوك طبيعي وليس خطأً." },
      ],
      example: {
        code: "* {\n  box-sizing: border-box;\n}\n.box {\n  width: 240px;\n  padding: 16px;\n  border: 2px solid #1b3a6b;\n  margin: 0 auto;\n  background: #fff;\n}",
        note: "العنصر عرضه 240px شاملًا الحشو والحد، وmargin: 0 auto وسّطه.",
      },
      exercise: {
        task: "اجعل كل العناصر border-box، وأعط الصنف card حشوًا 20px وهامشًا 12px.",
        answer: "* {\n  box-sizing: border-box;\n}\n.card {\n  padding: 20px;\n  margin: 12px;\n}",
      },
    },
    {
      id: "display",
      minutes: 5,
      title: { ar: "display: block و inline", en: "display: block and inline" },
      blocks: [
        { kind: "p", text: "display يحدد كيف يجلس العنصر بين جيرانه. block يأخذ سطرًا كاملًا ويقبل العرض والارتفاع، مثل div و p. وinline يجلس داخل السطر ولا يقبل العرض والارتفاع، مثل span و a." },
        { kind: "p", text: "بينهما inline-block: يجلس في السطر لكنه يقبل العرض والحشو الرأسي. أما none فيخفي العنصر تمامًا ويسحب مساحته من الصفحة." },
        { kind: "list", items: ["display: none يخفي ويحذف المساحة.", "visibility: hidden يخفي ويحفظ المساحة.", "display: inline-block للوسوم الصغيرة التي تحتاج حشوًا.", "كل عنصر display له افتراضي من المتصفح، وتغييره لا يغيّر معناه."] },
        { kind: "tip", text: "لا تخفِ عنصرًا بـ display: none إذا كان محتواه مهمًا لقارئ الشاشة. استخدم سمات ARIA المناسبة أو أخرجه من العرض بطريقة صحيحة." },
      ],
      example: {
        code: ".tag {\n  display: inline-block;\n  padding: 4px 10px;\n  border-radius: 999px;\n  background: #e8eefb;\n  color: #1b3a6b;\n  font-size: 13px;\n}",
        note: "الوسم span صار inline-block فقبل الحشو والزوايا المستديرة.",
      },
      exercise: {
        task: "اجعل الصنف pill يعرض كـ inline-block بحشو 6px 12px وخلفية #eef2ff.",
        answer: ".pill {\n  display: inline-block;\n  padding: 6px 12px;\n  background: #eef2ff;\n}",
      },
    },
    {
      id: "flexbox",
      minutes: 7,
      title: { ar: "التوزيع بـ flexbox", en: "Layout with flexbox" },
      blocks: [
        { kind: "p", text: "flexbox يوزّع العناصر في سطر أو عمود. تضعه على الأب بـ display: flex، فيصبح الأب حاوية وأبناءه المباشرون عناصر مرنة تتحرك بأمر واحد." },
        { kind: "list", items: ["flex-direction: row أو column يحدد اتجاه الترتيب.", "justify-content يوزّع على المحور الرئيسي.", "align-items يضبط المحاذاة على المحور المعاكس.", "gap يضع مسافة بين العناصر دون هوامش.", "flex-wrap: wrap ينزل بالعناصر إلى سطر جديد عند الضيق."] },
        { kind: "p", text: "في العربية انتبه: flex-direction: row يتبع اتجاه الكتابة، فيبدأ من اليمين. لا تكتب row-reverse لتحصل على اليمين، فذلك يقلب المعنى في اللغات الأخرى." },
        { kind: "p", text: "flex: 1 على الابن يعني: خذ ما تبقى من المساحة. بهذه السطر الواحد تصنع عمودين متساويين أو شريطًا يتمدد في المنتصف." },
        { kind: "tip", text: "gap أفضل من margin بين العناصر المرنة: لا يترك فراغًا في الأطراف ولا يحتاج استثناءات للأول والأخير." },
      ],
      example: {
        code: ".row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 12px;\n  background: #eef2ff;\n}\n.row button {\n  padding: 8px 14px;\n}",
        note: "العنوان على جهة والزر على الجهة الأخرى، ومحاذاة رأسية في الوسط.",
      },
      exercise: {
        task: "اجعل الصنف bar حاوية flex توزّع أبناءها بمسافة متساوية بينها (space-between) مع gap 10px.",
        answer: ".bar {\n  display: flex;\n  justify-content: space-between;\n  gap: 10px;\n}",
      },
    },
    {
      id: "grid",
      minutes: 7,
      title: { ar: "الشبكة بـ grid", en: "Grid layout" },
      blocks: [
        { kind: "p", text: "grid يبني شبكة صفوف وأعمدة معًا. تضبط الأعمدة بـ grid-template-columns، والمسافات بـ gap، ثم تترك العناصر تسقط في الخلايا بالترتيب." },
        { kind: "p", text: "الوحدة fr تعني جزءًا من المساحة الحرة. grid-template-columns: 1fr 2fr يعني عمودين، الثاني ضعف الأول، ويتقاسمان العرض المتاح بلا حسابات." },
        { kind: "list", items: ["repeat(3, 1fr) يكرر ثلاثة أعمدة متساوية.", "repeat(auto-fill, minmax(220px, 1fr)) يبني شبكة تتجاوب وحدها.", "grid-column: span 2 يجعل العنصر يشغل عمودين.", "grid-template-areas يرسم التخطيط بأسماء المناطق."] },
        { kind: "p", text: "متى تستخدم أيًّا منهما: flexbox لسطر واحد أو عمود واحد، وgrid لتخطيط من بعدين. كثير من الواجهات تستخدم الاثنين معًا، وهذا طبيعي." },
        { kind: "tip", text: "ابدأ بـ auto-fill وminmax للبطاقات. تحصل على شبكة تعمل على الهاتف والحاسوب دون سطر media query واحد." },
      ],
      example: {
        code: ".cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));\n  gap: 12px;\n}\n.cards div {\n  padding: 16px;\n  background: #fff;\n  border: 1px solid #d5ddea;\n  border-radius: 10px;\n}",
        note: "ثلاث بطاقات تصطف تلقائيًا، وتنزل إلى سطر جديد إذا ضاق العرض.",
      },
      exercise: {
        task: "اجعل الصنف grid3 شبكة من ثلاثة أعمدة متساوية مع gap 16px.",
        answer: ".grid3 {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}",
      },
    },
    {
      id: "positioning",
      minutes: 6,
      title: { ar: "التموضع", en: "Positioning" },
      blocks: [
        { kind: "p", text: "position يحدد مرجع العنصر. static هو الافتراضي ويترك العنصر في تدفق الصفحة. relative يزحزحه عن مكانه مع حفظ مساحته. absolute يخرجه من التدفق ويقيس موضعه من أقرب أب له position غير static." },
        { kind: "p", text: "fixed يثبّت العنصر في نافذة المتصفح ولا يتحرك مع التمرير، ومنه تصنع شريطًا علويًا ثابتًا. sticky يبقى في مكانه حتى يصل حدًا معينًا ثم يلتصق، ومنه تصنع رأس جدول يبقى أثناء القراءة." },
        { kind: "list", items: ["top وright وbottom وleft تحدد الإزاحة.", "z-index يرتب الطبقات، ولا يعمل إلا على عنصر غير static.", "absolute يحتاج أبًا relative غالبًا.", "fixed يأخذ مساحة من الشاشة، فتأكد أن المحتوى لا يختبئ تحته."] },
        { kind: "tip", text: "أي عنصر absolute بلا أب relative سيقيس من الصفحة كلها وينتهي في مكان غير متوقع. اربطه بأبيه دائمًا." },
      ],
      example: {
        code: ".wrap {\n  position: relative;\n  padding: 24px;\n  background: #f4f6fa;\n}\n.badge {\n  position: absolute;\n  top: 8px;\n  left: 8px;\n  background: #1b3a6b;\n  color: #fff;\n  padding: 2px 8px;\n  border-radius: 6px;\n  font-size: 12px;\n}",
        note: "الشارة جلست في زاوية الصندوق لأن الأب relative.",
      },
      exercise: {
        task: "اجعل الصنف parent مرجعًا للتموضع، والصنف child absolute في أعلى اليمين (top: 0; right: 0).",
        answer: ".parent {\n  position: relative;\n}\n.child {\n  position: absolute;\n  top: 0;\n  right: 0;\n}",
      },
    },
    {
      id: "responsive",
      minutes: 7,
      title: { ar: "التجاوب مع الشاشات", en: "Responsive layout" },
      blocks: [
        { kind: "p", text: "الصفحة المتجاوبة تتكيف مع عرض الشاشة بدل أن تصنع نسخة لكل جهاز. أساسها ثلاثة أشياء: وسم viewport في HTML، وعرض مرن للعناصر، ونقاط توقف (breakpoints) عندها يتغير التخطيط." },
        { kind: "code", text: '<meta name="viewport" content="width=device-width, initial-scale=1" />' },
        { kind: "p", text: "نقطة التوقف تكتب بـ media query، وتوضع بعد الأنماط الأساسية. اكتب أولًا تخطيط الهاتف، ثم أضف ما يلزم للشاشات الأكبر بـ min-width. هذا الأسلوب يجعل الملف أقصر والنتيجة أنظف." },
        { kind: "list", items: ["@media (min-width: 700px) { ... } للشاشات المتوسطة وما فوق.", "max-width على الحاوية يمنع تمدد النص إلى ما لا يُقرأ.", "width: 100% مع max-width: 100% للصور.", "clamp() لحجم خط يتمدد بين حدين."] },
        { kind: "tip", text: "اختبر بسحب حافة النافذة ببطء، لا بأربعة عروض فقط. المشكلة تظهر بين النقاط غالبًا." },
      ],
      example: {
        code: "body {\n  margin: 0;\n  font-family: system-ui, sans-serif;\n}\n.wrap {\n  max-width: 640px;\n  margin: 0 auto;\n  padding: 16px;\n}\nh1 {\n  font-size: clamp(22px, 5vw, 34px);\n}\n@media (min-width: 700px) {\n  .wrap { padding: 32px; }\n}",
        note: "العنوان يتمدد بين 22 و34px حسب عرض الشاشة، والحاوية لا تتجاوز 640px.",
      },
      exercise: {
        task: "اكتب media query تزيد حشو الصنف wrap إلى 40px عند عرض 900px فأكثر.",
        answer: "@media (min-width: 900px) {\n  .wrap {\n    padding: 40px;\n  }\n}",
      },
    },
    {
      id: "transitions",
      minutes: 5,
      title: { ar: "الانتقالات والتحويلات", en: "Transitions and transforms" },
      blocks: [
        { kind: "p", text: "الانتقال transition يجعل تغيّر قيمة خاصية يحدث تدريجيًا بدل أن يقفز. تكتب الخاصية والمدة ونوع المنحنى: transition: background 200ms ease-out." },
        { kind: "p", text: "التحويل transform يحرك العنصر أو يكبّره أو يدوّره دون أن يزحزح جيرانه: translateY(-2px) أو scale(1.02). ومنه تصنع رفعًا خفيفًا عند مرور المؤشر." },
        { kind: "list", items: ["المدة المعقولة للتفاعلات الصغيرة 150 إلى 250 مللي ثانية.", "ease-out يبدأ سريعًا وينتهي هادئًا، وهو المناسب للعناصر التي تدخل.", "transform وopacity يعملان بسلاسة لأن المتصفح يرسمهما وحدهما.", "لا تحرك عرض العنصر أو ارتفاعه في التفاعلات المتكررة، فهي تسبب إعادة حساب."] },
        { kind: "p", text: "احترم من يطلب حركة أقل: ضع داخل @media (prefers-reduced-motion: reduce) قاعدة تلغي المدة. هذا ليس خيارًا تجميليًا، فبعض الناس يتعبون فعليًا من الحركة." },
        { kind: "tip", text: "الحركة الجيدة لا تُرى. إن لاحظ الزائر أنها حركة فقد طالت أو زادت مسافتها." },
      ],
      example: {
        code: "button {\n  padding: 10px 18px;\n  border: 0;\n  border-radius: 8px;\n  background: #1b3a6b;\n  color: #fff;\n  transition: transform 200ms ease-out, background 200ms ease-out;\n}\nbutton:hover {\n  transform: translateY(-2px);\n  background: #16305a;\n}\n@media (prefers-reduced-motion: reduce) {\n  button { transition: none; }\n}",
        note: "مرّر المؤشر على الزر: يرتفع نقطتين فقط. والحركة تُلغى لمن يطلب ذلك.",
      },
      exercise: {
        task: "أضف للصنف link انتقالًا على اللون مدته 180ms بمنحنى ease-out.",
        answer: ".link {\n  transition: color 180ms ease-out;\n}",
      },
    },
    {
      id: "variables-and-order",
      minutes: 6,
      title: { ar: "المتغيرات وترتيب الملف", en: "Variables and file order" },
      blocks: [
        { kind: "p", text: "متغيرات CSS تُعرَّف على الجذر :root وتُستخدم بـ var(--name). فائدتها أن اللون الواحد يعيش في مكان واحد، فتغييره مرة يغيّر الموقع كله." },
        { kind: "code", text: ":root {\n  --brand: #1b3a6b;\n  --line: #d5ddea;\n  --radius: 10px;\n}\n.card {\n  border: 1px solid var(--line);\n  border-radius: var(--radius);\n  color: var(--brand);\n}" },
        { kind: "p", text: "var() تقبل قيمة احتياطية: var(--brand, #1b3a6b). استخدمها إذا كان المتغير قد لا يكون معرّفًا في سياق ما." },
        { kind: "p", text: "الوضع الليلي يصبح سهلًا بالمتغيرات: أعد تعريف الألوان وحدها داخل محدِّد مثل [data-theme=\"dark\"]، وكل ما يستخدم var() يتبعه تلقائيًا دون أن تكرر قاعدة واحدة." },
        { kind: "list", items: ["رتّب الملف: المتغيرات، ثم الأساس، ثم المكونات، ثم الحالات، ثم media queries.", "لا تكرر القيمة نفسها في عشرين مكانًا.", "أسماء المتغيرات تصف الدور لا اللون: --surface أفضل من --white.", "المتغير المعرّف على عنصر يسري على أبنائه فقط."] },
        { kind: "tip", text: "إذا وجدت نفسك تنسخ لونًا من ملف إلى آخر، فقد حان وقت المتغير." },
      ],
      example: {
        code: ":root {\n  --brand: #1b3a6b;\n  --surface: #f4f6fa;\n}\nbody {\n  background: var(--surface);\n  color: var(--brand);\n}\n.card {\n  background: #fff;\n  border: 1px solid var(--brand);\n  padding: 14px;\n  border-radius: 10px;\n}",
        note: "غيّر --brand مرة واحدة في :root وسيتبعه كل ما يستخدمه.",
      },
      exercise: {
        task: "عرّف متغيرًا --radius قيمته 8px على :root، واستخدمه في الصنف chip.",
        answer: ":root {\n  --radius: 8px;\n}\n.chip {\n  border-radius: var(--radius);\n}",
      },
    },
  ],
  cheatsheet: [
    {
      group: { ar: "الأساسيات", en: "Basics" },
      items: [
        { code: "selector { property: value; }", note: { ar: "شكل القاعدة", en: "The shape of a rule" } },
        { code: "h1, h2 { ... }", note: { ar: "أكثر من محدد في قاعدة واحدة", en: "Several selectors, one rule" } },
        { code: ".card h2 { ... }", note: { ar: "عنصر داخل عنصر", en: "An element inside an element" } },
        { code: "/* ملاحظة */", note: { ar: "تعليق لا يظهر للزائر", en: "A comment, not rendered" } },
      ],
    },
    {
      group: { ar: "الصندوق", en: "The box" },
      items: [
        { code: "box-sizing: border-box;", note: { ar: "العرض يشمل الحشو والحد", en: "Width includes padding and border" } },
        { code: "padding: 8px 16px;", note: { ar: "رأسي ثم أفقي", en: "Vertical, then horizontal" } },
        { code: "margin: 0 auto;", note: { ar: "توسيط عنصر له عرض", en: "Centre an element with a width" } },
        { code: "border: 1px solid var(--line);", note: { ar: "سمك ثم نوع ثم لون", en: "Width, style, colour" } },
        { code: "border-radius: 10px;", note: { ar: "استدارة الزوايا", en: "Rounded corners" } },
      ],
    },
    {
      group: { ar: "النص", en: "Text" },
      items: [
        { code: "font-family: system-ui, sans-serif;", note: { ar: "خط وبدائل", en: "A font and fallbacks" } },
        { code: "font-size: 1.0625rem;", note: { ar: "حجم يتبع إعداد القارئ", en: "Size that follows the reader's setting" } },
        { code: "line-height: 1.9;", note: { ar: "مسافة أسطر مريحة للعربية", en: "Comfortable line spacing for Arabic" } },
        { code: "text-align: right;", note: { ar: "محاذاة النص", en: "Text alignment" } },
        { code: "clamp(22px, 5vw, 34px)", note: { ar: "حجم يتمدد بين حدين", en: "Size that flexes between limits" } },
      ],
    },
    {
      group: { ar: "العرض", en: "Display" },
      items: [
        { code: "display: block;", note: { ar: "سطر كامل ويقبل الأبعاد", en: "Full line, accepts dimensions" } },
        { code: "display: inline-block;", note: { ar: "في السطر ويقبل الحشو", en: "In the line, accepts padding" } },
        { code: "display: none;", note: { ar: "يخفي ويسحب المساحة", en: "Hides and removes the space" } },
        { code: "visibility: hidden;", note: { ar: "يخفي ويحفظ المساحة", en: "Hides but keeps the space" } },
      ],
    },
    {
      group: { ar: "flexbox", en: "flexbox" },
      items: [
        { code: "display: flex;", note: { ar: "الحاوية المرنة", en: "The flex container" } },
        { code: "justify-content: space-between;", note: { ar: "توزيع على المحور الرئيسي", en: "Distribution on the main axis" } },
        { code: "align-items: center;", note: { ar: "محاذاة رأسية في الوسط", en: "Vertical centring" } },
        { code: "flex: 1;", note: { ar: "خذ ما تبقى من المساحة", en: "Take the remaining space" } },
        { code: "gap: 12px;", note: { ar: "مسافة بين العناصر", en: "Space between items" } },
      ],
    },
    {
      group: { ar: "grid", en: "grid" },
      items: [
        { code: "display: grid;", note: { ar: "شبكة صفوف وأعمدة", en: "A grid of rows and columns" } },
        { code: "grid-template-columns: repeat(3, 1fr);", note: { ar: "ثلاثة أعمدة متساوية", en: "Three equal columns" } },
        { code: "repeat(auto-fill, minmax(220px, 1fr))", note: { ar: "شبكة تتجاوب وحدها", en: "A grid that adapts itself" } },
        { code: "grid-column: span 2;", note: { ar: "العنصر يشغل عمودين", en: "Span two columns" } },
      ],
    },
    {
      group: { ar: "التموضع", en: "Positioning" },
      items: [
        { code: "position: relative;", note: { ar: "مرجع للأبناء المطلقين", en: "Reference for absolute children" } },
        { code: "position: absolute;", note: { ar: "يخرج من التدفق", en: "Leaves the flow" } },
        { code: "position: sticky; top: 0;", note: { ar: "يلتصق عند حد", en: "Sticks at a threshold" } },
        { code: "z-index: 2;", note: { ar: "ترتيب الطبقات", en: "Stacking order" } },
      ],
    },
    {
      group: { ar: "التجاوب والمتغيرات", en: "Responsive and variables" },
      items: [
        { code: "@media (min-width: 700px) { ... }", note: { ar: "نقطة توقف", en: "A breakpoint" } },
        { code: "max-width: 640px; margin: 0 auto;", note: { ar: "عمود قراءة لا يتمدد", en: "A reading column that stops growing" } },
        { code: ":root { --brand: #1b3a6b; }", note: { ar: "تعريف متغير", en: "Define a variable" } },
        { code: "color: var(--brand, #1b3a6b);", note: { ar: "استخدام متغير بقيمة احتياطية", en: "Use it with a fallback" } },
        { code: "@media (prefers-reduced-motion: reduce)", note: { ar: "احترام طلب حركة أقل", en: "Respect a request for less motion" } },
      ],
    },
  ],
};

export default css;
