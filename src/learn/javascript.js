// مسار JavaScript: كتابة أصلية لـ ByPen. اثنا عشر فصلًا، كل مثال يعمل داخل الصفحة ويطبع نتيجته.
const javascript = {
  id: "javascript",
  exampleKind: "js",
  title: { ar: "JavaScript", en: "JavaScript" },
  subtitle: { ar: "منطق الصفحة وتفاعلها", en: "The logic and interaction of a page" },
  summary: {
    ar: "اثنا عشر فصلًا من أول متغير إلى الطلبات غير المتزامنة. كل مثال يعمل ويطبع نتيجته أمامك، وكل فصل ينتهي بتمرين.",
    en: "Twelve chapters from your first variable to asynchronous requests. Every example runs and prints its result, and each chapter ends with an exercise.",
  },
  chapters: [
    {
      id: "what-is-js",
      minutes: 4,
      title: { ar: "ما هي JavaScript؟", en: "What JavaScript is" },
      blocks: [
        { kind: "p", text: "JavaScript هي اللغة التي تجعل الصفحة تتفاعل: تحسب، وتقرأ ما يكتبه الزائر، وتغيّر ما يظهر على الشاشة بعد أن تُحمَّل. HTML بنية، وCSS مظهر، وJavaScript سلوك." },
        { kind: "p", text: "المتصفح يشغّل JavaScript داخل الصفحة نفسها. الكود يقرأ من أعلى إلى أسفل، سطرًا بعد سطر، وتنتهي الجملة عادة بفاصلة منقوطة." },
        { kind: "p", text: "أهم أداة عندك هي console.log: تطبع قيمة في الطابعة لتراها. في الأمثلة هنا تُعرض المطبوعات داخل المعاينة، وهي أفضل طريقة لفهم ما يفعله السطر قبل أن تبني واجهة." },
        { kind: "list", items: ["console.log(value) يطبع قيمة.", "// يبدأ تعليقًا حتى نهاية السطر.", "JavaScript حساسة لحالة الحروف: Name وname مختلفان.", "الأخطاء لا توقف الصفحة كلها، لكنها توقف ما بعدها في نفس المقطع."] },
        { kind: "tip", text: "اطبع كثيرًا وأنت تتعلم. من يظن أنه يعرف ما في المتغير دون طبعه غالبًا مخطئ." },
      ],
      example: {
        code: "console.log(\"السلام عليكم\");\nlet year = 2026;\nconsole.log(\"السنة\", year);\nconsole.log(2 + 3);",
        note: "اضغط شغّل المثال لترى النتائج مطبوعة بالترتيب.",
      },
      exercise: {
        task: "اطبع اسمك في سطر، ثم ناتج 7 × 6 في سطر آخر.",
        answer: "console.log(\"خالد\");\nconsole.log(7 * 6);",
      },
    },
    {
      id: "variables",
      minutes: 5,
      title: { ar: "المتغيرات", en: "Variables" },
      blocks: [
        { kind: "p", text: "المتغير اسم يحمل قيمة. تصنعه بـ let إذا كانت القيمة ستتغير، وبـ const إذا لن تتغير. القاعدة العملية: const أولًا، وlet عند الحاجة فقط." },
        { kind: "code", text: "let count = 0;\ncount = count + 1;\nconst site = \"ByPen\";" },
        { kind: "p", text: "var لغة قديمة تسمح بإعادة التصريح وتتسرب خارج الأقواس، فلا تستخدمها في كود جديد. let وconst تحترمان النطاق: المتغير يعيش داخل البلوك الذي كُتب فيه." },
        { kind: "list", items: ["اسم المتغير يبدأ بحرف أو _ أو $ ولا يبدأ برقم.", "استخدم camelCase: userName لا user_name.", "const لا يعني أن الكائن ثابت المحتوى، بل أن الاسم لا يُعاد إسناده.", "التصريح بلا قيمة يعطي undefined."] },
        { kind: "tip", text: "سمِّ المتغير بدوره لا بنوعه. totalPrice أفضل من number2." },
      ],
      example: {
        code: "const site = \"ByPen\";\nlet visits = 3;\nvisits = visits + 1;\nconsole.log(site, visits);\nconst user = { name: \"خالد\" };\nuser.name = \"خالد عبد الحميد\";\nconsole.log(user.name);",
        note: "const يمنع تغيير الاسم نفسه، لكنه لا يمنع تعديل محتوى الكائن.",
      },
      exercise: {
        task: "عرّف ثابتًا باسم city قيمته \"القاهرة\"، ومتغيرًا باسم trips يبدأ من 0 ثم يزيد واحدًا، واطبع الاثنين.",
        answer: "const city = \"القاهرة\";\nlet trips = 0;\ntrips = trips + 1;\nconsole.log(city, trips);",
      },
    },
    {
      id: "types",
      minutes: 6,
      title: { ar: "الأنواع والمعاملات", en: "Types and operators" },
      blocks: [
        { kind: "p", text: "الأنواع الأساسية: النص string، والرقم number، والمنطقي boolean، وnull، وundefined، والكائن object، والمصفوفة array. JavaScript لا تسألك عن النوع، لكنها تتعامل مع كل نوع بطريقتها." },
        { kind: "list", items: ["+ يجمع الأرقام ويلصق النصوص.", "typeof value يخبرك بالنوع.", "\"5\" + 1 يعطي \"51\" لأن أحد الطرفين نص.", "\"5\" - 1 يعطي 4 لأن الطرح يحوّل إلى رقم.", "=== يقارن النوع والقيمة، و== يحوّل قبل المقارنة."] },
        { kind: "p", text: "استخدم === دائمًا. المقارنة المزدوجة == تفاجئك: \"0\" == false صحيحة، و0 == \"\" صحيحة أيضًا. لا سبب لتحمل هذا الغموض." },
        { kind: "p", text: "تحويل الأنواع صريحًا أفضل من تركه للمحرك: Number(text) وString(num) وBoolean(value). وما لا يتحول إلى رقم يعطي NaN، وفحصه يكون بـ Number.isNaN." },
        { kind: "tip", text: "أي قيمة في JavaScript تُعتبر صحيحة في الشرط إلا: false و0 و\"\" وnull وundefined وNaN." },
      ],
      example: {
        code: "console.log(typeof 42);\nconsole.log(typeof \"نص\");\nconsole.log(\"5\" + 1);\nconsole.log(Number(\"5\") + 1);\nconsole.log(0 == \"\");\nconsole.log(0 === \"\");\nconsole.log(Number(\"abc\"));",
        note: "السطران الأخيران يوضحان فرق == و=== ونتيجة تحويل نص غير رقمي.",
      },
      exercise: {
        task: "عرّف نصًا فيه رقم، حوّله إلى رقم حقيقي، واطبع الناتج بعد إضافة 10.",
        answer: "const text = \"15\";\nconst num = Number(text);\nconsole.log(num + 10);",
      },
    },
    {
      id: "conditions",
      minutes: 6,
      title: { ar: "الشروط", en: "Conditions" },
      blocks: [
        { kind: "p", text: "الشرط يختار طريقًا واحدًا من عدة طرق. تكتب if (شرط) ثم بلوك ينفذ إذا كان الشرط صحيحًا، وelse if لشرط آخر، وelse لكل ما تبقى." },
        { kind: "code", text: "if (score >= 50) {\n  console.log(\"ناجح\");\n} else {\n  console.log(\"لم ينجح\");\n}" },
        { kind: "p", text: "المعاملات المنطقية: && تعني و، و|| تعني أو، و! تعني النفي. JavaScript تتوقف عن التقييم مبكرًا: في a && b لا تُقاس b إذا كانت a خاطئة." },
        { kind: "p", text: "عامل الشرط الثلاثي يختصر الحالتين: الشرط ? قيمة_إذا_صح : قيمة_إذا_خطأ. يصلح لسطر واحد، ولا يصلح لخمسة شروط متداخلة." },
        { kind: "list", items: [">= و<= و> و< للمقارنة.", "switch يصلح لمقارنة قيمة واحدة بعدة احتمالات.", "الشروط المتداخلة تُقرأ أفضل إذا رجعت مبكرًا (early return).", "استخدم الأقواس دائمًا حول الشرط."] },
        { kind: "tip", text: "إذا احتجت أكثر من ثلاثة مستويات من التداخل، فالمنطق يحتاج تقسيمًا لا مزيدًا من الأقواس." },
      ],
      example: {
        code: "const score = 72;\nif (score >= 90) {\n  console.log(\"ممتاز\");\n} else if (score >= 60) {\n  console.log(\"جيد\");\n} else {\n  console.log(\"يحتاج مراجعة\");\n}\nconsole.log(score >= 60 && score < 90);",
        note: "النتيجة تقع في النطاق الثاني، لذلك تُطبع \"جيد\".",
      },
      exercise: {
        task: "عرّف متغيرًا age، واطبع \"بالغ\" إذا كان 18 أو أكثر و\"صغير\" فيما عدا ذلك.",
        answer: "const age = 20;\nif (age >= 18) {\n  console.log(\"بالغ\");\n} else {\n  console.log(\"صغير\");\n}",
      },
    },
    {
      id: "loops",
      minutes: 6,
      title: { ar: "الحلقات", en: "Loops" },
      blocks: [
        { kind: "p", text: "الحلقة تكرر عملًا. for تصلح عندما تعرف العدد، وwhile عندما تتوقف على شرط، وfor...of للمرور على عناصر مصفوفة واحدًا واحدًا." },
        { kind: "code", text: "for (let i = 1; i <= 3; i = i + 1) {\n  console.log(i);\n}" },
        { kind: "p", text: "أجزاء for ثلاثة: البداية، والشرط الذي يستمر ما دام صحيحًا، والخطوة بعد كل دورة. الخطأ الأشهر هو شرط لا يصبح خاطئًا أبدًا، فتتوقف الصفحة عن الاستجابة." },
        { kind: "list", items: ["break يخرج من الحلقة فورًا.", "continue يتخطى الدورة الحالية ويكمل.", "for...of يمر على القيم، وfor...in على أسماء الخصائص.", "مع المصفوفات استخدم for...of أو الدوال مثل map وfilter."] },
        { kind: "tip", text: "لا تعدّل المصفوفة التي تمر عليها داخل الحلقة. ابنِ مصفوفة جديدة بدلًا من ذلك." },
      ],
      example: {
        code: "for (let i = 1; i <= 5; i = i + 1) {\n  if (i === 3) continue;\n  console.log(\"رقم\", i);\n}\nconst names = [\"سارة\", \"عمر\", \"ليلى\"];\nfor (const name of names) {\n  console.log(\"مرحبًا\", name);\n}",
        note: "الحلقة الأولى تخطت الرقم 3، والثانية مرّت على كل اسم في المصفوفة.",
      },
      exercise: {
        task: "اطبع الأرقام من 1 إلى 10، ثم اطبع مجموعها.",
        answer: "let total = 0;\nfor (let i = 1; i <= 10; i = i + 1) {\n  console.log(i);\n  total = total + i;\n}\nconsole.log(\"المجموع\", total);",
      },
    },
    {
      id: "functions",
      minutes: 7,
      title: { ar: "الدوال", en: "Functions" },
      blocks: [
        { kind: "p", text: "الدالة كتلة كود لها اسم، تستقبل مدخلات وتعيد ناتجًا. تعريفها مرة واستخدامها عشرين مرة هو أساس كل تنظيم في البرمجة." },
        { kind: "code", text: "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, 3));" },
        { kind: "p", text: "return تُنهي الدالة وتعيد القيمة. الدالة التي لا تعيد شيئًا تعيد undefined. المعاملات (parameters) أسماء داخل الدالة، والقيم التي تمررها (arguments) هي ما يصل إليها فعليًا." },
        { kind: "p", text: "القيم الافتراضية تجعل الدالة تنجو من النقص: function greet(name = \"زائر\"). والدوال السهمية صيغة أقصر: const add = (a, b) => a + b، وهي مناسبة للدوال القصيرة." },
        { kind: "list", items: ["الدالة تفعل شيئًا واحدًا واضحًا.", "الاسم فعل: getUser وcalcTotal.", "لا تعتمد على متغير خارجي إن أمكن تمريره كمعامل.", "الدالة التي تطبع لا تعيد، والعكس؛ لا تخلط بينهما."] },
        { kind: "tip", text: "أفضل اختبار لاسم الدالة: لو احتجت \"و\" في الاسم فهي تعمل عملين." },
      ],
      example: {
        code: "function priceWithTax(price, rate = 0.14) {\n  return price + price * rate;\n}\nconsole.log(priceWithTax(100));\nconsole.log(priceWithTax(100, 0.1));\nconst double = (n) => n * 2;\nconsole.log(double(21));",
        note: "الاستدعاء الأول استخدم النسبة الافتراضية، والثاني مرّر نسبته.",
      },
      exercise: {
        task: "اكتب دالة maxOfTwo تعيد الأكبر من رقمين، واطبع ناتجها لـ 4 و9.",
        answer: "function maxOfTwo(a, b) {\n  return a > b ? a : b;\n}\nconsole.log(maxOfTwo(4, 9));",
      },
    },
    {
      id: "arrays",
      minutes: 7,
      title: { ar: "المصفوفات", en: "Arrays" },
      blocks: [
        { kind: "p", text: "المصفوفة قائمة مرتبة تبدأ فهرستها من الصفر. العنصر الأول index 0، وlength تعطي العدد، وpush تضيف في النهاية، وpop تسحب من النهاية." },
        { kind: "code", text: "const fruits = [\"تفاح\", \"موز\", \"عنب\"];\nconsole.log(fruits.length);\nconsole.log(fruits[0]);\nfruits.push(\"مانجو\");" },
        { kind: "p", text: "أهم ثلاث دوال: map تحوّل كل عنصر إلى عنصر جديد، وfilter تحتفظ بما يوافق شرطًا، وreduce تجمع الكل في قيمة واحدة. كلها تعيد مصفوفة أو قيمة جديدة ولا تلمس الأصل." },
        { kind: "list", items: ["includes تفحص وجود قيمة.", "indexOf تعطي موقع القيمة أو -1.", "slice تنسخ جزءًا، وsplice تعدّل الأصل.", "join تحوّل المصفوفة إلى نص بفاصل."] },
        { kind: "tip", text: "لو وجدت نفسك تكتب حلقة for لبناء مصفوفة جديدة، فغالبًا map أو filter أقصر وأوضح." },
      ],
      example: {
        code: "const nums = [3, 8, 12, 5];\nconst doubled = nums.map((n) => n * 2);\nconst big = nums.filter((n) => n > 5);\nconst total = nums.reduce((sum, n) => sum + n, 0);\nconsole.log(doubled);\nconsole.log(big);\nconsole.log(total);",
        note: "ثلاث دوال، ثلاث نتائج، والمصفوفة الأصلية لم تتغير.",
      },
      exercise: {
        task: "من المصفوفة [5, 10, 15, 20] اطبع مصفوفة بالأرقام الأكبر من 10، ومجموعها.",
        answer: "const nums = [5, 10, 15, 20];\nconst big = nums.filter((n) => n > 10);\nconsole.log(big);\nconsole.log(nums.reduce((s, n) => s + n, 0));",
      },
    },
    {
      id: "objects",
      minutes: 7,
      title: { ar: "الكائنات", en: "Objects" },
      blocks: [
        { kind: "p", text: "الكائن يجمع قيمًا مسماة: كل قيمة لها مفتاح. هو الطريقة التي تصف بها شيئًا له خصائص: مستخدم له اسم وبريد وعمر." },
        { kind: "code", text: "const user = {\n  name: \"خالد\",\n  age: 20,\n  skills: [\"HTML\", \"CSS\"],\n};\nconsole.log(user.name);\nconsole.log(user[\"age\"]);" },
        { kind: "p", text: "النقطة أخف للقراءة، والأقواس المربعة تلزمك عندما يكون اسم المفتاح داخل متغير أو يحتوي مسافة. لإضافة خاصية جديدة اكتب user.city = \"القاهرة\" مباشرة." },
        { kind: "list", items: ["Object.keys تعطي المفاتيح، وObject.values القيم.", "destructuring: const { name } = user.", "النسخ السطحي: { ...user }.", "JSON.stringify يحوّل الكائن إلى نص، وJSON.parse يعيده."] },
        { kind: "p", text: "المصفوفة من الكائنات هي شكل البيانات الأشهر: قائمة مقالات أو طلبات. تمر عليها بـ map وتعرض كل كائن في بطاقة." },
        { kind: "tip", text: "لا تبنِ كائنًا بعشرين مفتاحًا. الكائن الكبير علامة على أنه يجب تقسيمه إلى كائنين." },
      ],
      example: {
        code: "const post = { title: \"أول مقال\", views: 12, tags: [\"بداية\"] };\npost.views = post.views + 1;\nconsole.log(post.title, post.views);\nconst { title } = post;\nconsole.log(title);\nconsole.log(Object.keys(post));\nconst copy = { ...post, views: 0 };\nconsole.log(copy.views, post.views);",
        note: "التعديل أصاب الأصل، والنسخة أخذت قيمة مختلفة دون أن تلمس الأصل.",
      },
      exercise: {
        task: "أنشئ كائنًا book فيه title وpages، اطبع العنوان، ثم أضف خاصية read بالقيمة true واطبع الكائن.",
        answer: "const book = { title: \"مقدمة في البرمجة\", pages: 220 };\nconsole.log(book.title);\nbook.read = true;\nconsole.log(book);",
      },
    },
    {
      id: "strings",
      minutes: 6,
      title: { ar: "النصوص", en: "Strings" },
      blocks: [
        { kind: "p", text: "النص سلسلة حروف بين علامتي تنصيص. يمكنك وصل نصين بـ +، أو بقالب نصي (template literal) بعلامة backtick مع ${} لإدخال قيمة داخل النص." },
        { kind: "code", text: "const name = \"خالد\";\nconsole.log(\"مرحبًا \" + name);\nconsole.log(\"مرحبًا \" + name + \"، عندك 3 رسائل\");" },
        { kind: "list", items: ["length عدد الحروف.", "toUpperCase وtoLowerCase لتغيير حالة الحروف.", "trim تحذف المسافات من الطرفين.", "includes تفحص وجود نص داخله.", "split تقسم النص إلى مصفوفة، وjoin تعكسها."] },
        { kind: "p", text: "النص غير قابل للتغيير: كل دالة تعيد نصًا جديدًا ولا تعدّل الأصل. لذلك اكتب const safe = text.trim() بدل أن تتوقع أن trim وحدها كافية." },
        { kind: "tip", text: "عند مقارنة نصوص يأتيها المستخدم، نظّفها أولًا: trim ثم toLowerCase، وإلا فشلت المقارنة بسبب مسافة." },
      ],
      example: {
        code: "const raw = \"  ByPen  \";\nconst clean = raw.trim();\nconsole.log(clean.length);\nconsole.log(clean.toLowerCase());\nconsole.log(clean.includes(\"By\"));\nconsole.log(\"a,b,c\".split(\",\"));\nconsole.log([\"x\", \"y\"].join(\"-\"));",
        note: "المسافات سقطت في المتغير الجديد، والأصل بقي كما هو.",
      },
      exercise: {
        task: "من النص \"  مبرمج  \" اطبع نسخة بلا مسافات وعدد حروفها.",
        answer: "const text = \"  مبرمج  \";\nconst clean = text.trim();\nconsole.log(clean);\nconsole.log(clean.length);",
      },
    },
    {
      id: "dom",
      minutes: 7,
      title: { ar: "التعامل مع الصفحة", en: "Working with the page" },
      blocks: [
        { kind: "p", text: "DOM هو تمثيل المتصفح لصفحتك كشجرة عناصر. JavaScript تستطيع قراءتها وتعديلها: تجد عنصرًا، تقرأ نصه، تغيّر صنفه، تنشئ عنصرًا جديدًا." },
        { kind: "code", text: "const title = document.querySelector(\"h1\");\ntitle.textContent = \"عنوان جديد\";" },
        { kind: "list", items: ["querySelector يعيد أول عنصر مطابق.", "querySelectorAll يعيد قائمة كل المطابقين.", "textContent يقرأ ويكتب النص وحده، وهو الآمن.", "classList.add وremove وtoggle لتغيير الأصناف.", "createElement ثم append لإنشاء عنصر."] },
        { kind: "p", text: "لا تستخدم innerHTML مع نص يأتي من زائر: هو ينفّذ ما فيه من وسوم وسكربتات. textContent وcreateElement يحفظان الصفحة من ذلك." },
        { kind: "p", text: "الكود الذي يبحث عن عنصر يجب أن يعمل بعد وجوده في الصفحة، ولذلك يوضع السكربت في نهاية body أو داخل حدث DOMContentLoaded." },
        { kind: "tip", text: "اجعل تعديلات الصفحة في دالة واحدة صغيرة، ولا تنثر querySelector في كل سطر من الملف." },
      ],
      example: {
        code: "const box = document.querySelector(\"#out\");\nbox.textContent = \"كتبته JavaScript\";\nbox.style.background = \"#eef2ff\";\nconst item = document.createElement(\"p\");\nitem.textContent = \"فقرة أضافها الكود\";\ndocument.body.appendChild(item);",
        note: "في المعاينة يظهر العنصر الذي عدّلناه والعنصر الجديد الذي أنشأناه.",
      },
      exercise: {
        task: "غيّر نص العنصر #out إلى \"تم\" وأضف إليه الصنف done.",
        answer: "const el = document.querySelector(\"#out\");\nel.textContent = \"تم\";\nel.classList.add(\"done\");",
      },
    },
    {
      id: "events",
      minutes: 6,
      title: { ar: "الأحداث", en: "Events" },
      blocks: [
        { kind: "p", text: "الحدث إشعار يصل عندما يفعل الزائر شيئًا: يضغط، يكتب، يمرر المؤشر. تربط الحدث بعنصر ودالة، فتُنادى الدالة عند وقوعه." },
        { kind: "code", text: "const btn = document.querySelector(\"button\");\nbtn.addEventListener(\"click\", () => {\n  console.log(\"ضغطت الزر\");\n});" },
        { kind: "list", items: ["click وdblclick للضغط.", "input وchange لما يتغير حقل.", "submit لنموذج يُرسل.", "keydown لضغط مفتاح.", "event.preventDefault تمنع السلوك الافتراضي."] },
        { kind: "p", text: "الحدث يمر في ثلاث مراحل: من أعلى الشجرة إلى العنصر ثم يعود. لذلك يمكنك ربط مستمع واحد على الحاوية وتتبع أي ابن ضُغط (event delegation)، وهي طريقة أنظف من ربط مستمع لكل زر." },
        { kind: "tip", text: "إذا تكرر حدث يعمل مرتين، فغالبًا ربطت المستمع مرتين. اربطه مرة واحدة خارج أي دالة تتكرر." },
      ],
      example: {
        code: "const out = document.querySelector(\"#out\");\nconst btn = document.createElement(\"button\");\nbtn.textContent = \"اضغطني\";\ndocument.body.appendChild(btn);\nlet count = 0;\nbtn.addEventListener(\"click\", () => {\n  count = count + 1;\n  out.textContent = \"عدد الضغطات: \" + count;\n});",
        note: "المعاينة تبدأ بصفحة فارغة، فالمثال ينشئ زرّه أولًا ثم يربط الحدث به. اضغط الزر وسترى العد يزيد.",
      },
      exercise: {
        task: "اربط حدث click بزر يطبع \"أهلًا\" في الطابعة.",
        answer: "document.querySelector(\"button\").addEventListener(\"click\", () => {\n  console.log(\"أهلًا\");\n});",
      },
    },
    {
      id: "async",
      minutes: 8,
      title: { ar: "غير المتزامن: الوعود و async/await", en: "Async: promises and async/await" },
      blocks: [
        { kind: "p", text: "بعض العمل لا ينتهي في اللحظة نفسها: طلب إلى خادم، أو قراءة ملف، أو انتظار مؤقت. لو وقفت JavaScript لتنتظره، تجمّدت الصفحة كلها ولم يستجب أي زر. لذلك لا تنتظر: تسلّم العمل، وتُكمل، وتعود إلى النتيجة حين تجهز." },
        { kind: "p", text: "الوعد (Promise) كائن يمثّل نتيجة ستصل لاحقًا. يبدأ pending، وينتهي إما fulfilled بقيمة، أو rejected بسبب. تستهلكه بطريقتين: then مع catch، أو await داخل دالة async، وهي الصيغة الأوضح." },
        { kind: "code", text: "async function loadUser() {\n  try {\n    const res = await fetch(\"/api/user\");\n    if (!res.ok) throw new Error(\"الحالة \" + res.status);\n    const user = await res.json();\n    console.log(user.name);\n  } catch (error) {\n    console.log(\"فشل الطلب:\", error.message);\n  }\n}" },
        { kind: "p", text: "await لا يوقف الصفحة، بل يوقف الدالة التي كُتب فيها فقط. بقية الصفحة تكمل: الأزرار تعمل، والتمرير يعمل، والأحداث تُعالج. هذا هو الفرق بين انتظار يجمّد كل شيء وانتظار يتعاون معه." },
        { kind: "list", items: ["fetch يعيد وعدًا، وawait عليه يعطي كائن الاستجابة.", "fetch لا يرفض عند 404 أو 500، فافحص res.ok بنفسك.", "try/catch حول await يمسك رفض الوعد كما يمسك الخطأ العادي.", "Promise.all([a, b]) يشغّل الطلبات معًا وينتظرها كلها، وهو أسرع من انتظارها واحدة بعد أخرى.", "نسيان await يعطيك وعدًا لا قيمة، فترى [object Promise] حيث تتوقع نصًا."] },
        { kind: "p", text: "الترتيب يبدو معكوسًا في البداية: الكود الذي بعد await يكمل قبل الكود الذي بعد الاستدعاء. هذا ليس خطأ، هذا معنى عدم الانتظار. المثال أدناه يرقّم السطور ليُريك الترتيب الحقيقي." },
        { kind: "tip", text: "ضع await داخل try دائمًا. وللطلبات المستقلة استخدم Promise.all بدل سلسلة await: المدة تصبح مدة أطول طلب، لا مجموع الطلبات." },
      ],
      example: {
        code: "const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));\n\nasync function run() {\n  console.log(\"١ بداية الدالة\");\n  await wait(400);\n  console.log(\"٣ بعد الانتظار داخل الدالة\");\n  try {\n    await Promise.reject(new Error(\"الخادم لم يجب\"));\n  } catch (error) {\n    console.log(\"٤ أمسكنا الخطأ:\", error.message);\n  }\n}\n\nrun();\nconsole.log(\"٢ السطر بعد الاستدعاء لم ينتظر\");",
        note: "الترقيم هو الترتيب الذي سيظهر: ١ ثم ٢ ثم ٣ ثم ٤. السطر ٢ ظهر قبل ٣ لأن الدالة وحدها هي التي انتظرت.",
      },
      exercise: {
        task: "اكتب دالة async تجلب قائمة مقالات من /api/posts وتطبع عددها، وتطبع رسالة واضحة إذا فشل الطلب.",
        answer: "async function countPosts() {\n  try {\n    const res = await fetch(\"/api/posts\");\n    if (!res.ok) throw new Error(\"الحالة \" + res.status);\n    const posts = await res.json();\n    console.log(\"عدد المقالات:\", posts.length);\n  } catch (error) {\n    console.log(\"تعذّر الجلب:\", error.message);\n  }\n}\ncountPosts();",
      },
    },
  ],
  cheatsheet: [
    {
      group: { ar: "الأساسيات", en: "Basics" },
      items: [
        { code: "console.log(value);", note: { ar: "اطبع قيمة لتراها", en: "Print a value to inspect it" } },
        { code: "// تعليق", note: { ar: "تعليق سطر واحد", en: "A one-line comment" } },
        { code: "let x = 1; const y = 2;", note: { ar: "متغير يتغير وثابت لا يتغير", en: "A changing variable and a constant" } },
        { code: "typeof value", note: { ar: "نوع القيمة", en: "The type of a value" } },
      ],
    },
    {
      group: { ar: "الشروط والحلقات", en: "Conditions and loops" },
      items: [
        { code: "if (x > 0) { ... } else { ... }", note: { ar: "اختيار بين طريقين", en: "Choose between two paths" } },
        { code: "x > 0 ? \"موجب\" : \"سالب\"", note: { ar: "شرط مختصر", en: "A short conditional" } },
        { code: "for (let i = 0; i < 5; i++) { ... }", note: { ar: "تكرار بعدد معلوم", en: "Repeat a known number of times" } },
        { code: "for (const item of list) { ... }", note: { ar: "المرور على مصفوفة", en: "Walk an array" } },
        { code: "break / continue", note: { ar: "خروج أو تخطي دورة", en: "Exit or skip an iteration" } },
      ],
    },
    {
      group: { ar: "الدوال", en: "Functions" },
      items: [
        { code: "function name(a, b) { return a + b; }", note: { ar: "تعريف دالة", en: "Define a function" } },
        { code: "const f = (n) => n * 2;", note: { ar: "دالة سهمية قصيرة", en: "A short arrow function" } },
        { code: "function f(x = 1) { ... }", note: { ar: "قيمة افتراضية", en: "A default value" } },
        { code: "return value;", note: { ar: "إعادة ناتج وإنهاء الدالة", en: "Return a result and stop" } },
      ],
    },
    {
      group: { ar: "المصفوفات", en: "Arrays" },
      items: [
        { code: "list.push(x) / list.pop()", note: { ar: "إضافة أو سحب من النهاية", en: "Add or remove at the end" } },
        { code: "list.map(fn)", note: { ar: "تحويل كل عنصر", en: "Transform every item" } },
        { code: "list.filter(fn)", note: { ar: "الاحتفاظ بما يوافق شرطًا", en: "Keep what matches a test" } },
        { code: "list.reduce((s, n) => s + n, 0)", note: { ar: "جمع الكل في قيمة", en: "Fold everything into one value" } },
        { code: "list.length / list[0]", note: { ar: "العدد والعنصر الأول", en: "Count and first item" } },
      ],
    },
    {
      group: { ar: "الكائنات", en: "Objects" },
      items: [
        { code: "{ key: value }", note: { ar: "كائن", en: "An object" } },
        { code: "obj.key / obj[\"key\"]", note: { ar: "قراءة خاصية", en: "Read a property" } },
        { code: "const { name } = obj;", note: { ar: "تفكيك", en: "Destructuring" } },
        { code: "const copy = { ...obj };", note: { ar: "نسخة سطحية", en: "A shallow copy" } },
        { code: "JSON.stringify(obj)", note: { ar: "كائن إلى نص", en: "Object to text" } },
      ],
    },
    {
      group: { ar: "النصوص", en: "Strings" },
      items: [
        { code: "\"نص\" + value", note: { ar: "وصل نص بقيمة", en: "Join text and a value" } },
        { code: "text.trim()", note: { ar: "حذف مسافات الطرفين", en: "Trim both ends" } },
        { code: "text.includes(\"كلمة\")", note: { ar: "فحص وجود نص", en: "Check for a substring" } },
        { code: "text.split(\",\")", note: { ar: "تقسيم إلى مصفوفة", en: "Split into an array" } },
      ],
    },
    {
      group: { ar: "الصفحة والأحداث", en: "Page and events" },
      items: [
        { code: "document.querySelector(\".x\")", note: { ar: "أول عنصر مطابق", en: "First matching element" } },
        { code: "el.textContent = \"نص\";", note: { ar: "كتابة نص بأمان", en: "Write text safely" } },
        { code: "el.classList.add(\"done\")", note: { ar: "تغيير الأصناف", en: "Change classes" } },
        { code: "el.addEventListener(\"click\", fn)", note: { ar: "ربط حدث", en: "Bind an event" } },
        { code: "event.preventDefault()", note: { ar: "منع السلوك الافتراضي", en: "Stop the default behaviour" } },
      ],
    },
    {
      group: { ar: "غير المتزامن", en: "Async" },
      items: [
        { code: "async function f() { await x; }", note: { ar: "دالة تنتظر بلا أن تجمّد الصفحة", en: "A function that waits without freezing the page" } },
        { code: "fetch(url).then(r => r.json())", note: { ar: "طلب شبكة يعيد وعدًا", en: "A network request that returns a promise" } },
        { code: "res.ok / res.status", note: { ar: "فحص نجاح الطلب بنفسك", en: "Check success yourself" } },
        { code: "Promise.all([a, b])", note: { ar: "طلبات متوازية معًا", en: "Run requests in parallel" } },
        { code: "try { await f(); } catch (e) {}", note: { ar: "الإمساك برفض الوعد", en: "Catch a rejected promise" } },
      ],
    },
  ],
};

export default javascript;
