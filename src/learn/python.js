// مسار Python: كتابة أصلية لـ ByPen. أحد عشر فصلًا، كل مثال مكتوب كما يُشغَّل على جهازك مع ناتجه المتوقع.
const python = {
  id: "python",
  exampleKind: "python",
  title: { ar: "Python", en: "Python" },
  subtitle: { ar: "لغة للمبتدئين وللعمل اليومي", en: "A language for beginners and daily work" },
  summary: {
    ar: "أحد عشر فصلًا تبدأ من أول سطر وتنتهي بالملفات والمكتبات. أمثلة بايثون لا تعمل داخل المتصفح، لذلك كل مثال هنا مكتوب كما تشغّله على جهازك ومعه ناتجه المتوقع بالضبط.",
    en: "Eleven chapters from your first line to files and modules. Python cannot run in the browser, so each example is written exactly as you would run it on your machine, with its expected output.",
  },
  chapters: [
    {
      id: "what-is-python",
      minutes: 4,
      title: { ar: "ما هي بايثون؟", en: "What Python is" },
      blocks: [
        { kind: "p", text: "بايثون لغة برمجة عامة، تُقرأ كالجملة الإنجليزية تقريبًا، وتُستخدم في الأتمتة وتحليل البيانات والمواقع. شهرتها في التعلم سببها أن السطر الواحد فيها يفعل شيئًا مفيدًا فعلًا." },
        { kind: "p", text: "بايثون تعمل على جهازك لا داخل المتصفح، لذلك في هذا المسار لن ترى معاينة تعمل هنا. كل مثال مكتوب كما تكتبه في ملف، ومعه الناتج الذي ستراه عند تشغيله." },
        { kind: "list", items: ["لا أقواس معقوفة لتعريف الكتل: المسافة البادئة هي الكتلة.", "الحساسية لحالة الحروف قائمة: Name وname مختلفان.", "التعليق يبدأ بعلامة #.", "المكتبات القياسية تأتي معها، فلا تُثبّت شيئًا للبدء."] },
        { kind: "tip", text: "لا تنسخ الأمثلة فقط. اكتبها بيدك، فالأصابع تحفظ الأخطاء قبل أن تحفظ الصواب." },
      ],
      example: {
        code: "print(\"السلام عليكم\")\nprint(2 + 3)",
        note: "أول برنامج: سطران يطبعان شيئًا. احفظه باسم hello.py وشغّله.",
        output: "السلام عليكم\n5",
      },
      exercise: {
        task: "اطبع اسمك ثم ناتج 7 × 6.",
        answer: "print(\"خالد\")\nprint(7 * 6)",
      },
    },
    {
      id: "running",
      minutes: 5,
      title: { ar: "التشغيل والأدوات", en: "Running it and the tools" },
      blocks: [
        { kind: "p", text: "تحتاج شيئين: بايثون مثبّتة، ومحرر نصوص. من python.org نزّل الإصدار 3، وعند التثبيت على ويندوز فعّل خيار Add Python to PATH، وإلا لن يعرف الطرفية اسم python." },
        { kind: "list", items: ["python hello.py يشغّل ملفًا.", "python وحدها تفتح الواجهة التفاعلية (REPL) لتجربة سطر واحد.", "pip install package-name يثبّت مكتبة خارجية.", "python --version تتأكد من الإصدار المثبّت."] },
        { kind: "p", text: "الواجهة التفاعلية مفيدة للتجربة السريعة، لكن الكود الحقيقي يُكتب في ملف. الملف يحفظ ما فعلته، ويعيد تشغيله، ويمكن مشاركته." },
        { kind: "tip", text: "عند أي خطأ: اقرأ آخر سطر أولًا. فيه نوع الخطأ، وقبله رقم السطر الذي وقع فيه." },
      ],
      example: {
        code: "# ملف: greet.py\nname = \"خالد\"\nprint(f\"أهلًا {name}\")\nprint(\"عدد الحروف:\", len(name))",
        note: "شغّله بـ python greet.py من نفس المجلد الذي حفظت فيه الملف.",
        output: "أهلًا خالد\nعدد الحروف: 5",
      },
      exercise: {
        task: "اكتب ملفًا فيه متغير باسم city ثم اطبع جملة ترحيب به.",
        answer: "city = \"القاهرة\"\nprint(f\"أهلًا بك في {city}\")",
      },
    },
    {
      id: "variables-and-types",
      minutes: 6,
      title: { ar: "المتغيرات والأنواع", en: "Variables and types" },
      blocks: [
        { kind: "p", text: "المتغير في بايثون اسم يُسند إليه شيء بعلامة =. لا تكتب نوعه، فبايثون تعرف النوع من القيمة نفسها." },
        { kind: "code", text: "name = \"خالد\"\nage = 20\nheight = 1.75\nis_student = True" },
        { kind: "p", text: "الأنواع الأساسية: str للنص، int للعدد الصحيح، float للعدد العشري، bool للصواب والخطأ، وNone للعدم. تعرف نوع أي قيمة بـ type(value)." },
        { kind: "list", items: ["تحويل صريح: int(\"5\") وstr(5) وfloat(\"1.5\").", "الجمع + يجمع الأرقام ويلصق النصوص.", "القسمة / تعطي float دائمًا، و// قسمة صحيحة.", "** للأس، و% لبقية القسمة."] },
        { kind: "tip", text: "أسماء المتغيرات بحروف صغيرة وبينها شرطة سفلية: total_price لا TotalPrice." },
      ],
      example: {
        code: "name = \"خالد\"\nage = 20\nprint(type(name), type(age))\nprint(age + 1)\nprint(7 / 2)\nprint(7 // 2)\nprint(2 ** 10)\nprint(int(\"42\") + 8)",
        note: "لاحظ الفرق بين القسمة العادية والقسمة الصحيحة.",
        output: "<class 'str'> <class 'int'>\n21\n3.5\n3\n1024\n50",
      },
      exercise: {
        task: "عرّف متغيرين: سعر 120 وكمية 3، ثم اطبع المجموع مع ضريبة 14%.",
        answer: "price = 120\nqty = 3\ntotal = price * qty\nprint(total + total * 0.14)",
      },
    },
    {
      id: "strings",
      minutes: 6,
      title: { ar: "النصوص", en: "Strings" },
      blocks: [
        { kind: "p", text: "النص بين علامتي تنصيص مفردة أو مزدوجة، ولا فرق بينهما. النص في بايثون غير قابل للتغيير: كل عملية تعيد نصًا جديدًا." },
        { kind: "code", text: "text = \"ByPen\"\nprint(text.upper())\nprint(text.lower())\nprint(len(text))" },
        { kind: "list", items: ["strip تحذف المسافات من الطرفين.", "split تقسم إلى قائمة.", "join توصل قائمة بنص فاصل.", "replace تبدل جزءًا بنص آخر.", "in تفحص وجود نص داخل نص."] },
        { kind: "p", text: "f-string هي أنظف طريقة لبناء نص فيه قيم: f\"أهلًا {name}\". ضع التعبير بين قوسين معقوفين، وستُحسب قيمته وتوضع في مكانه." },
        { kind: "tip", text: "نظّف أي نص يأتي من مستخدم بـ strip قبل المقارنة أو التخزين." },
      ],
      example: {
        code: "text = \"  ByPen  \"\nclean = text.strip()\nprint(clean, len(clean))\nprint(clean.lower())\nprint(\"By\" in clean)\nprint(\"a,b,c\".split(\",\"))\nprint(\"-\".join([\"x\", \"y\"]))\nprint(f\"{clean} فيه {len(clean)} حروف\")",
        note: "المسافات اختفت في clean، والنص الأصلي بقي كما هو.",
        output: "ByPen 5\nbypen\nTrue\n['a', 'b', 'c']\nx-y\nByPen فيه 5 حروف",
      },
      exercise: {
        task: "من النص \"  مبرمج  \" اطبع نسخة بلا مسافات وعدد حروفها في جملة واحدة.",
        answer: "text = \"  مبرمج  \"\nclean = text.strip()\nprint(f\"{clean}: {len(clean)} حروف\")",
      },
    },
    {
      id: "conditions",
      minutes: 6,
      title: { ar: "الشروط", en: "Conditions" },
      blocks: [
        { kind: "p", text: "الشرط في بايثون يبدأ بـ if وينتهي بنقطتين، والكتلة تحته تُزاح للداخل بأربع مسافات. لا أقواس معقوفة، والمسافة البادئة جزء من اللغة لا تنسيق." },
        { kind: "code", text: "score = 72\nif score >= 90:\n    print(\"ممتاز\")\nelif score >= 60:\n    print(\"جيد\")\nelse:\n    print(\"يحتاج مراجعة\")" },
        { kind: "p", text: "المعاملات: == للمساواة، و!= للمخالفة، وand وor وnot. وبايثون تسمح بالكتابة الطبيعية: 60 <= score < 90." },
        { kind: "list", items: ["لا تخلط = مع ==: الأول إسناد والثاني مقارنة.", "المسافة البادئة يجب أن تكون متساوية في الكتلة كلها.", "القيم التي تُعدّ خطأ: 0 و\"\" و[] وNone وFalse.", "in تفحص وجود عنصر داخل قائمة أو نص."] },
        { kind: "tip", text: "لا تستخدم المسافات في بعض الأسطر والتاب في أخرى. اختر أربع مسافات والتزم بها في المشروع كله." },
      ],
      example: {
        code: "score = 72\nif 60 <= score < 90:\n    print(\"جيد\")\nelse:\n    print(\"خارج النطاق\")\nname = \"\"\nif not name:\n    print(\"الاسم فارغ\")\nprint(\"س\" in \"سلام\")",
        note: "المقارنة المزدوجة والشروط المنطقية كما تكتبها بايثون.",
        output: "جيد\nالاسم فارغ\nTrue",
      },
      exercise: {
        task: "عرّف متغير age واطبع \"بالغ\" إذا كان 18 أو أكثر و\"صغير\" فيما عدا ذلك.",
        answer: "age = 20\nif age >= 18:\n    print(\"بالغ\")\nelse:\n    print(\"صغير\")",
      },
    },
    {
      id: "loops",
      minutes: 6,
      title: { ar: "الحلقات", en: "Loops" },
      blocks: [
        { kind: "p", text: "for في بايثون تمر على عناصر شيء: قائمة، أو نص، أو نطاق أرقام من range. لا تحتاج عدّادًا تصنعه بنفسك." },
        { kind: "code", text: "for i in range(1, 4):\n    print(i)" },
        { kind: "p", text: "range(1, 4) تعطي 1 و2 و3، لا 4. النهاية غير مشمولة. وrange(5) تعني من 0 إلى 4." },
        { kind: "list", items: ["while تستمر ما دام الشرط صحيحًا.", "break يخرج من الحلقة فورًا.", "continue يتخطى الدورة الحالية.", "enumerate تعطي الرقم والعنصر معًا.", "range(start, stop, step) تحدد الخطوة."] },
        { kind: "tip", text: "إذا احتجت حلقة while بلا نهاية واضحة، فغالبًا تحتاج for على مجموعة معروفة." },
      ],
      example: {
        code: "for i in range(1, 6):\n    if i == 3:\n        continue\n    print(\"رقم\", i)\ntotal = 0\nfor n in range(1, 11):\n    total += n\nprint(\"المجموع\", total)\nfor index, name in enumerate([\"سارة\", \"عمر\"]):\n    print(index, name)",
        note: "الحلقة الأولى تخطت 3، والثانية جمعت من 1 إلى 10، والثالثة أضافت الرقم.",
        output: "رقم 1\nرقم 2\nرقم 4\nرقم 5\nالمجموع 55\n0 سارة\n1 عمر",
      },
      exercise: {
        task: "اطبع الأرقام الزوجية من 1 إلى 10 باستخدام for وشرط.",
        answer: "for i in range(1, 11):\n    if i % 2 == 0:\n        print(i)",
      },
    },
    {
      id: "lists",
      minutes: 7,
      title: { ar: "القوائم", en: "Lists" },
      blocks: [
        { kind: "p", text: "القائمة تحمل عدة قيم بالترتيب، وتكتب بين قوسين مربعين. فهرستها تبدأ من الصفر، ويمكن أن تحمل أنواعًا مختلفة." },
        { kind: "code", text: "fruits = [\"تفاح\", \"موز\", \"عنب\"]\nprint(fruits[0])\nfruits.append(\"مانجو\")" },
        { kind: "list", items: ["append تضيف في النهاية، وinsert في موضع.", "remove تحذف بالقيمة، وpop بالموضع.", "len تعطي العدد، وin تفحص الوجود.", "sort ترتب، وsorted تعيد قائمة مرتبة جديدة.", "الفهرسة السالبة من النهاية: fruits[-1] العنصر الأخير."] },
        { kind: "p", text: "قوائم الفهم (list comprehension) صيغة قصيرة لبناء قائمة من قائمة: [n * 2 for n in nums if n > 2]. هي أوضح من حلقة تملأ قائمة فارغة، وتُقرأ في سطر واحد." },
        { kind: "tip", text: "لا تعدّل قائمة أثناء المرور عليها. ابنِ قائمة جديدة، أو مر على نسخة منها." },
      ],
      example: {
        code: "nums = [3, 8, 12, 5]\nprint(nums[0], nums[-1])\nprint(len(nums))\nprint(nums[1:3])\nprint(sum(nums))\nprint(sorted(nums))\ndoubled = [n * 2 for n in nums]\nprint(doubled)\nbig = [n for n in nums if n > 5]\nprint(big)",
        note: "التقطيع والجمع والترتيب وقوائم الفهم في مثال واحد.",
        output: "3 5\n4\n[8, 12]\n28\n[3, 5, 8, 12]\n[6, 16, 24, 10]\n[8, 12]",
      },
      exercise: {
        task: "من القائمة [5, 10, 15, 20] اطبع الأكبر من 10 ومجموع الكل.",
        answer: "nums = [5, 10, 15, 20]\nprint([n for n in nums if n > 10])\nprint(sum(nums))",
      },
    },
    {
      id: "dictionaries",
      minutes: 7,
      title: { ar: "القواميس", en: "Dictionaries" },
      blocks: [
        { kind: "p", text: "القاموس يجمع قيمًا مسماة: لكل قيمة مفتاح. هو أقرب شيء إلى بطاقة تعريف لشيء له خصائص." },
        { kind: "code", text: "user = {\"name\": \"خالد\", \"age\": 20}\nprint(user[\"name\"])\nprint(user.get(\"city\", \"غير محدد\"))" },
        { kind: "p", text: "القراءة بمفتاح غير موجود ترفع خطأ KeyError، لذلك get أأمن: تعيد None أو القيمة الاحتياطية التي تمررها. عند الإضافة استخدم الإسناد المباشر، وعند الحذف del أو pop." },
        { kind: "list", items: ["keys وvalues وitems للمرور.", "in تفحص وجود المفتاح لا القيمة.", "update تدمج قاموسًا آخر.", "المفاتيح يجب أن تكون غير قابلة للتغيير، مثل النص أو الرقم."] },
        { kind: "p", text: "قائمة القواميس هي شكل البيانات الأشهر في بايثون: نتيجة قراءة ملف، أو رد واجهة برمجية. تمر عليها بحلقة وتعرض كل قاموس." },
        { kind: "tip", text: "عند المرور على المفاتيح والقيم معًا استخدم items()، ولا تبحث عن كل قيمة بمفتاحها داخل الحلقة." },
      ],
      example: {
        code: "post = {\"title\": \"أول مقال\", \"views\": 12}\npost[\"views\"] += 1\nprint(post[\"title\"], post[\"views\"])\nprint(post.get(\"author\", \"مجهول\"))\nfor key, value in post.items():\n    print(key, \"=\", value)\nprint(\"title\" in post)",
        note: "التعديل والإضافة الآمنة والمرور على المفاتيح والقيم.",
        output: "أول مقال 13\nمجهول\ntitle = أول مقال\nviews = 13\nTrue",
      },
      exercise: {
        task: "أنشئ قاموسًا لكتاب فيه title وpages، اطبع العنوان، أضف read بالقيمة True واطبع القاموس.",
        answer: "book = {\"title\": \"مقدمة في البرمجة\", \"pages\": 220}\nprint(book[\"title\"])\nbook[\"read\"] = True\nprint(book)",
      },
    },
    {
      id: "functions",
      minutes: 7,
      title: { ar: "الدوال", en: "Functions" },
      blocks: [
        { kind: "p", text: "الدالة كتلة كود لها اسم تُعرَّف بـ def، تستقبل معاملات وتعيد ناتجًا بـ return. تعريفها مرة واستخدامها كثيرًا هو أول خطوة من الكتابة العشوائية إلى البرنامج." },
        { kind: "code", text: "def add(a, b):\n    return a + b\n\nprint(add(2, 3))" },
        { kind: "p", text: "المعاملات يمكن أن تكون لها قيم افتراضية: def greet(name=\"زائر\"). والدالة التي لا تعيد شيئًا تعيد None تلقائيًا." },
        { kind: "list", items: ["اسم الدالة فعل واضح: get_total.", "return تُنهي الدالة فورًا.", "المتغير داخل الدالة محلي ولا يظهر خارجها.", "*args لعدد غير محدد من القيم، **kwargs لقيم مسماة.", "docstring بين ثلاث علامات تنصيص يشرح الدالة."] },
        { kind: "tip", text: "الدالة التي تطبع لا تعيد. اجعل دوالك تعيد القيمة، واطبع في مكان واحد." },
      ],
      example: {
        code: "def price_with_tax(price, rate=0.14):\n    \"\"\"تعيد السعر بعد الضريبة.\"\"\"\n    return price + price * rate\n\nprint(price_with_tax(100))\nprint(price_with_tax(100, 0.1))\n\ndef stats(nums):\n    return min(nums), max(nums), sum(nums) / len(nums)\n\nprint(stats([4, 8, 15]))",
        note: "الدالة الثانية تعيد ثلاث قيم معًا، وتُقرأ بالتفكيك.",
        output: "114.0\n110.00000000000001\n(4, 15, 9.0)",
      },
      exercise: {
        task: "اكتب دالة max_of_two تعيد الأكبر من رقمين، واطبع ناتجها لـ 4 و9.",
        answer: "def max_of_two(a, b):\n    return a if a > b else b\n\nprint(max_of_two(4, 9))",
      },
    },
    {
      id: "files",
      minutes: 6,
      title: { ar: "الملفات", en: "Files" },
      blocks: [
        { kind: "p", text: "القراءة والكتابة في الملفات تتم داخل with، وهو يغلق الملف تلقائيًا حتى لو وقع خطأ في المنتصف. هذه العادة تنجيك من ملفات تبقى مقفلة." },
        { kind: "code", text: "with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"أول سطر\\n\")" },
        { kind: "list", items: ["\"r\" للقراءة، و\"w\" للكتابة (يمسح القديم)، و\"a\" للإضافة.", "encoding=\"utf-8\" ضروري للنص العربي.", "read تقرأ الكل، وreadlines قائمة أسطر.", "المرور على الملف سطرًا سطرًا هو الأوفر للذاكرة."] },
        { kind: "p", text: "المسار النسبي يُحسب من مكان تشغيل الأمر، لا من مكان الملف. إن ضاع ملفك فاطبع os.getcwd() لترى من أين تبحث بايثون." },
        { kind: "tip", text: "لا تكتب فوق ملف بلا نسخة احتياطية. جرّب كودك على ملف تجريبي أولًا." },
      ],
      example: {
        code: "with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"سطر أول\\n\")\n    f.write(\"سطر ثانٍ\\n\")\n\nwith open(\"notes.txt\", \"r\", encoding=\"utf-8\") as f:\n    for line in f:\n        print(line.strip())",
        note: "الكتابة ثم القراءة في نفس البرنامج، والناتج ثلاثة أسطر.",
        output: "سطر أول\nسطر ثانٍ",
      },
      exercise: {
        task: "اكتب اسمين في ملف names.txt كل واحد في سطر، ثم اقرأ الملف واطبع عدد الأسطر.",
        answer: "with open(\"names.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"سارة\\nعمر\\n\")\n\nwith open(\"names.txt\", encoding=\"utf-8\") as f:\n    lines = f.readlines()\nprint(len(lines))",
      },
    },
    {
      id: "errors-and-modules",
      minutes: 6,
      title: { ar: "الأخطاء والمكتبات", en: "Errors and modules" },
      blocks: [
        { kind: "p", text: "الخطأ في بايثون يظهر كأثر (traceback) ينتهي بنوع الخطأ ورسالته. اقرأ آخر سطر أولًا: هو الخلاصة. وما فوقه يخبرك بالمسار الذي أوصلك إليه." },
        { kind: "list", items: ["SyntaxError خطأ كتابة قبل التشغيل.", "NameError اسم غير معرّف.", "TypeError عملية لا تناسب النوع.", "KeyError مفتاح غير موجود في قاموس.", "ValueError قيمة صحيحة النوع خاطئة المعنى."] },
        { kind: "p", text: "try وexcept تلتقطان الخطأ وتتعاملان معه بدل أن يتوقف البرنامج. لا تلتقط كل خطأ بـ except وحده: حدد النوع الذي تتوقعه، وإلا أخفيت عيبًا حقيقيًا." },
        { kind: "p", text: "المكتبة القياسية تأتي مع بايثون: math وrandom وdatetime وjson وos. تكفي لأشياء كثيرة قبل أن تحتاج pip." },
        { kind: "tip", text: "الخطأ رسالة لا عيب فيك. من يقرأ آخر سطر ويعيد التجربة يتعلم أسرع من يحفظ." },
      ],
      example: {
        code: "import json\nimport math\n\ntry:\n    value = int(\"abc\")\nexcept ValueError:\n    print(\"ليست قيمة رقمية\")\n\nprint(round(math.sqrt(16)))\ndata = {\"name\": \"خالد\", \"age\": 20}\ntext = json.dumps(data, ensure_ascii=False)\nprint(text)\nprint(json.loads(text)[\"name\"])",
        note: "التقاط خطأ متوقع، ثم استخدام مكتبتين من المكتبة القياسية.",
        output: "ليست قيمة رقمية\n4\n{\"name\": \"خالد\", \"age\": 20}\nخالد",
      },
      exercise: {
        task: "اطلب من الكود تحويل النص \"12x\" إلى رقم داخل try، واطبع رسالة واضحة عند الفشل.",
        answer: "try:\n    n = int(\"12x\")\nexcept ValueError:\n    print(\"النص ليس رقمًا صحيحًا\")",
      },
    },
  ],
  cheatsheet: [
    {
      group: { ar: "الأساسيات", en: "Basics" },
      items: [
        { code: "print(value)", note: { ar: "طباعة", en: "Print" } },
        { code: "# تعليق", note: { ar: "تعليق سطر", en: "A line comment" } },
        { code: "name = \"خالد\"", note: { ar: "إسناد متغير", en: "Assign a variable" } },
        { code: "type(value)", note: { ar: "نوع القيمة", en: "The type of a value" } },
        { code: "f\"أهلًا {name}\"", note: { ar: "نص فيه قيمة", en: "Text with a value inside" } },
      ],
    },
    {
      group: { ar: "الأرقام والنصوص", en: "Numbers and strings" },
      items: [
        { code: "7 / 2  # 3.5", note: { ar: "قسمة عادية", en: "True division" } },
        { code: "7 // 2  # 3", note: { ar: "قسمة صحيحة", en: "Floor division" } },
        { code: "2 ** 10", note: { ar: "الأس", en: "Power" } },
        { code: "text.strip().lower()", note: { ar: "تنظيف نص", en: "Clean a string" } },
        { code: "\",\".join(items)", note: { ar: "وصل قائمة بنص", en: "Join a list into text" } },
      ],
    },
    {
      group: { ar: "الشروط", en: "Conditions" },
      items: [
        { code: "if x > 0:\n    ...", note: { ar: "شرط وإزاحة أربع مسافات", en: "A condition, indented four spaces" } },
        { code: "elif / else", note: { ar: "بقية الحالات", en: "The remaining cases" } },
        { code: "60 <= score < 90", note: { ar: "مقارنة مزدوجة", en: "A chained comparison" } },
        { code: "x if cond else y", note: { ar: "تعبير شرطي", en: "A conditional expression" } },
      ],
    },
    {
      group: { ar: "الحلقات", en: "Loops" },
      items: [
        { code: "for i in range(1, 4):", note: { ar: "تكرار على نطاق", en: "Loop over a range" } },
        { code: "for item in items:", note: { ar: "تكرار على قائمة", en: "Loop over a list" } },
        { code: "for i, v in enumerate(items):", note: { ar: "الرقم والعنصر", en: "Index and item" } },
        { code: "while cond:", note: { ar: "تكرار بشرط", en: "Loop while a condition holds" } },
        { code: "break / continue", note: { ar: "خروج أو تخطي", en: "Exit or skip" } },
      ],
    },
    {
      group: { ar: "القوائم والقواميس", en: "Lists and dictionaries" },
      items: [
        { code: "items.append(x) / items.pop()", note: { ar: "إضافة وسحب", en: "Add and remove" } },
        { code: "items[0] / items[-1]", note: { ar: "الأول والأخير", en: "First and last" } },
        { code: "[n * 2 for n in nums if n > 2]", note: { ar: "قائمة فهم", en: "A list comprehension" } },
        { code: "d.get(\"key\", \"افتراضي\")", note: { ar: "قراءة آمنة", en: "A safe read" } },
        { code: "for k, v in d.items():", note: { ar: "المرور على قاموس", en: "Walk a dictionary" } },
      ],
    },
    {
      group: { ar: "الدوال", en: "Functions" },
      items: [
        { code: "def f(a, b=2):\n    return a + b", note: { ar: "تعريف دالة بقيمة افتراضية", en: "Define a function with a default" } },
        { code: "return a, b", note: { ar: "إعادة أكثر من قيمة", en: "Return more than one value" } },
        { code: "\"\"\"شرح الدالة\"\"\"", note: { ar: "docstring", en: "A docstring" } },
      ],
    },
    {
      group: { ar: "الملفات والأخطاء", en: "Files and errors" },
      items: [
        { code: "with open(\"f.txt\", \"w\", encoding=\"utf-8\") as f:", note: { ar: "كتابة ملف", en: "Write a file" } },
        { code: "for line in f:", note: { ar: "قراءة سطرًا سطرًا", en: "Read line by line" } },
        { code: "try:\n    ...\nexcept ValueError:", note: { ar: "التقاط خطأ محدد", en: "Catch a specific error" } },
        { code: "import json / math / random", note: { ar: "مكتبات جاهزة", en: "Built-in modules" } },
      ],
    },
  ],
};

export default python;
