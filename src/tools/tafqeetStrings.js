// نصوص أداة التفقيط. مفصولة عن نصوص الموقع العامة، على عادة بقية الأدوات.
const TAFQEET = {
  ar: {
    title: "تفقيط الأرقام: تحويل الأرقام إلى كلمات عربية",
    sub: "اكتب المبلغ بالأرقام فيظهر بالحروف كما يُكتب في الشيك: فقط ... لا غير، بعملات الجنيه والريال والدرهم والدينار، مع كسورها.",
    eyebrow: "أداة مجانية",

    amountLabel: "المبلغ بالأرقام",
    amountPlaceholder: "مثال: 2500.75",
    currencyLabel: "العملة",
    miaLabel: "طريقة كتابة المئة",
    miaA: "مائة",
    miaB: "مئة",
    chequeLabel: "صيغة الشيك",
    chequeOn: "فقط ... لا غير",
    chequeOff: "الكلمات وحدها",

    resultTitle: "المبلغ بالحروف",
    copy: "انسخ",
    copied: "نُسخ",
    empty: "اكتب مبلغًا ليظهر بالحروف.",
    invalid: "اكتب رقمًا صحيحًا، بلا حروف ولا فواصل. مثال: 1250 أو 1250.50",
    range: "المبلغ أكبر من نطاق الأداة (تريليون).",

    rulesTitle: "القواعد التي تتبعها الأداة",
    rules: [
      "المثنى: 2000 تُكتب «ألفان» وحدها، و«ألفا جنيه» حين يتبعها المعدود، و«مائتان» وحدها و«مائتا جنيه» مع المعدود. الأداة تفصل بين الحالتين، وهو أشهر موضع تخطئ فيه الأدوات الأخرى.",
      "الأعداد من 3 إلى 10 تخالف المعدود: «ثلاثة جنيهات» لأن الجنيه مذكر، و«ثلاث هللات» لأن الهللة مؤنثة. الأعداد من 11 إلى 99 تأخذ المعدود مفردًا منصوبًا: «أحد عشر جنيهًا»، «خمس وسبعون هللة».",
      "بعد المئة والألف والمليون يعود المعدود مفردًا مجرورًا: «مائة جنيه»، «ألف دينار»، «مليون ريال». والقاعدة تتبع آخر عدد في الجملة: «مائتان وخمسون جنيهًا» لا «جنيه».",
      "واو العطف تُلصق بما بعدها بلا مسافة: «واحد وعشرون»، وهو ما تكتبه البنوك في الشيكات.",
    ],
    limitsTitle: "حدود الأداة وحالات الخلاف",
    limits: [
      "الأداة تتبع القواعد النحوية المعيارية كما تُدرَّس، لا مذهبًا بعينه. وحيث تختلف المدارس لا تخفي الخلاف: صيغة «فلس/فلوس» في جمع الفلس مما تختلف فيه كتابة البنوك، وقد اخترنا «فلوس» للمعدود بـ3-10 لأنها الشائعة في الشيكات الخليجية.",
      "الكسور تُقرأ إلى منزلتين (هللة، قرش، فلس). المبلغ 0.005 لا معنى له في هذه العملات، وتُقرَّب الأرقام الزائدة إلى منزلتين.",
      "الأداة تحوّل الأرقام إلى كلمات عربية فقط. الصفحة الإنجليزية تشرحها وتُظهر النتيجة العربية نفسها، لأن التفقيط نفسه عربي.",
    ],
    faqTitle: "أسئلة متكررة",
    faq: [
      {
        q: "كيف أكتب مبلغ الشيك بالحروف؟",
        a: "اكتب المبلغ بالأرقام، واختر العملة، وأبقِ «صيغة الشيك» مفعّلة، فيظهر: فقط ألفا جنيه وخمسون قرشًا لا غير. انسخ النص كما هو.",
      },
      {
        q: "لماذا تُكتب 2000 «ألفا جنيه» لا «ألفان جنيه»؟",
        a: "لأن المثنى يُنصب بالإضافة: ألفان في الوقف، وألفا حين يتبعه المعدود. وكذلك مائتان تصير مائتا جنيه.",
      },
      {
        q: "هل تدعم عملات أخرى؟",
        a: "الجنيه المصري بالقرش، والريال السعودي بالهللة، والدرهم الإماراتي بالفلس، والدينار الكويتي بالفلس. لا نضيف عملة لم نتحقق من اسم كسرها وصيغتها الرسمية.",
      },
      {
        q: "هل تُحفظ مبالغي؟",
        a: "لا. كل الحساب في متصفحك، ولا يُرسل المبلغ إلى أي خادم.",
      },
    ],
    privacy: "المبلغ يبقى على جهازك: التحويل يجري في المتصفح ولا يُرسل إلى خادم.",
    relatedTitle: "أدوات أخرى",
  },

  en: {
    title: "Arabic number to words (tafqeet)",
    sub: "Type an amount in digits and get it in Arabic words the way a cheque is written, with Egyptian, Saudi, Emirati and Kuwaiti currency wording and their subunits.",
    eyebrow: "Free tool",

    amountLabel: "Amount in digits",
    amountPlaceholder: "e.g. 2500.75",
    currencyLabel: "Currency",
    miaLabel: "Spelling of one hundred",
    miaA: "مائة",
    miaB: "مئة",
    chequeLabel: "Cheque phrasing",
    chequeOn: "Only ... not otherwise",
    chequeOff: "Words only",

    resultTitle: "Amount in words",
    copy: "Copy",
    copied: "Copied",
    empty: "Type an amount to see it in words.",
    invalid: "Enter a plain number with no letters or separators, e.g. 1250 or 1250.50",
    range: "That amount is beyond this tool's range (one trillion).",

    rulesTitle: "The rules this tool applies",
    rules: [
      "The dual: 2000 is ألفان alone but ألفا جنيه before the counted noun, and مائتان alone but مائتا جنيه before it. This is where most implementations get it wrong, and the tool keeps the two cases apart.",
      "Numbers 3 to 10 take the opposite gender of the noun: ثلاثة جنيهات because جنيه is masculine, ثلاث هللات because هللة is feminine. Numbers 11 to 99 take a singular accusative noun: أحد عشر جنيهًا.",
      "After a hundred, thousand or million the noun returns to a singular genitive: مائة جنيه, ألف دينار, مليون ريال. The rule follows the last number in the phrase, so مائتان وخمسون جنيهًا.",
      "The conjunction و is attached to the following word with no space, as banks write it on cheques.",
    ],
    limitsTitle: "Limits and contested cases",
    limits: [
      "The tool follows standard Arabic grammar as it is taught, not one school. Where schools differ it says so rather than hiding it: the plural of فلس is written differently by different Gulf banks, and we use فلوس for 3-10 because that is what cheques commonly use.",
      "Fractions are read to two decimals (halala, piastre, fils). A third decimal has no meaning in these currencies and is rounded away.",
      "The conversion output is Arabic by nature; this English page explains it and shows the same Arabic result.",
    ],
    faqTitle: "Common questions",
    faq: [
      {
        q: "How do I write a cheque amount in Arabic words?",
        a: "Enter the amount, pick the currency, and leave cheque phrasing on: you get فقط ألفا جنيه وخمسون قرشًا لا غير, ready to copy.",
      },
      {
        q: "Why is 2000 ألفا جنيه rather than ألفان جنيه?",
        a: "Because the dual goes into the construct state before the counted noun: ألفان standing alone, ألفا when the noun follows. Likewise مائتان becomes مائتا جنيه.",
      },
      {
        q: "Which currencies are supported?",
        a: "Egyptian pound with piastre, Saudi riyal with halala, UAE dirham with fils, Kuwaiti dinar with fils. We do not add a currency whose subunit and formal wording we have not checked.",
      },
      {
        q: "Is my amount stored?",
        a: "No. The conversion runs in your browser and nothing is sent to a server.",
      },
    ],
    privacy: "The amount stays on your device: the conversion runs in the browser.",
    relatedTitle: "Other tools",
  },
};

export default TAFQEET;
