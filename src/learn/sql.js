// مسار SQL: كتابة أصلية لـ ByPen. اثنا عشر فصلًا من أول جدول إلى المعاملات والصلاحيات.
const sql = {
  id: "sql",
  exampleKind: "text",
  title: {
    ar: "SQL وقواعد البيانات",
    en: "SQL and databases"
  },
  subtitle: {
    ar: "قراءة البيانات وكتابتها بأمان",
    en: "Reading and writing data safely"
  },
  summary: {
    ar: "اثنا عشر فصلًا من أول جدول إلى المعاملات والصلاحيات: SELECT والتصفية والتجميع والربط والكتابة والفهارس. استعلامات حقيقية مع نتيجتها المتوقعة.",
    en: "Twelve chapters from your first table to transactions and permissions: SELECT, filtering, grouping, joins, writing, indexes. Real queries with the result to expect."
  },
  chapters: [
    {
      id: "what-is-a-database",
      minutes: 5,
      title: {
        ar: "ما هي قاعدة البيانات",
        en: "What a database is"
      },
      blocks: [
        {
          kind: "p",
          text: "قاعدة البيانات العلائقية مجموعة جداول، والجدول صفوف وأعمدة مثل ورقة حسابية منظمة. الفرق أنها لا تقبل صفًا بلا شكل محدد، وأن العلاقات بين الجداول جزء من التصميم لا شيء تلاحظه بالعين."
        },
        {
          kind: "p",
          text: "كل صف سجل واحد: مقال، أو طلب، أو مستخدم. وكل عمود حقل له نوع ثابت: رقم، أو نص، أو تاريخ. النوع الثابت هو ما يمنع أن يدخل نص في خانة سعر."
        },
        {
          kind: "list",
          items: [
            "الجدول table مجموعة صفوف من نفس الشكل.",
            "الصف row سجل واحد، والعمود column حقل واحد.",
            "المفتاح الأساسي primary key عمود يميز كل صف تمييزًا فريدًا.",
            "المفتاح الأجنبي foreign key عمود يشير إلى مفتاح أساسي في جدول آخر."
          ]
        },
        {
          kind: "p",
          text: "حين ترى رقم مؤلف في جدول المقالات، فهذا ليس تكرارًا: هو مفتاح أجنبي يشير إلى صف في جدول المؤلفين. هذا الربط هو الذي يجعل تحديث اسم المؤلف في مكان واحد كافيًا."
        },
        {
          kind: "tip",
          text: "قبل أن تكتب أول استعلام، ارسم الجداول وأعمدتها على ورقة. معظم الاستعلامات المعقدة أصلها تصميم جدول غير واضح."
        }
      ],
      example: {
        code: "جدول authors: id, name\nجدول articles: id, title, views, author_id\n\nSELECT id, name FROM authors;",
        note: "الجدولان مرتبطان بعمود author_id في المقالات الذي يشير إلى id في المؤلفين.",
        output: "id | name\n1  | سارة\n2  | عمر"
      },
      exercise: {
        task: "لماذا نضع المؤلف في جدول منفصل بدل كتابة اسمه في كل مقال؟",
        answer: "حتى يتغير الاسم في مكان واحد فقط، وتُمنع الأخطاء المطبعية المتفرقة، ويصبح السؤال «كم مقالًا لسارة» استعلامًا واحدًا لا بحثًا نصيًا في كل صف."
      }
    },
    {
      id: "select",
      minutes: 6,
      title: {
        ar: "قراءة البيانات بـ SELECT",
        en: "Reading data with SELECT"
      },
      blocks: [
        {
          kind: "p",
          text: "كل قراءة تبدأ بـ SELECT: تختار الأعمدة، وتحدد الجدول بـ FROM. النجمة * تعني كل الأعمدة، وهي مقبولة في التجربة ومكلفة في التطبيق الحقيقي."
        },
        {
          kind: "code",
          text: "SELECT title, views FROM articles;\nSELECT * FROM articles;",
          note: "حدد الأعمدة التي تحتاجها فقط."
        },
        {
          kind: "list",
          items: [
            "SELECT أعمدة FROM جدول.",
            "الفاصلة تفصل الأعمدة، و* تعني كلها.",
            "يمكن تغيير اسم العمود في النتيجة بـ AS: SELECT views AS المشاهدات.",
            "الفاصلة المنقوطة تنهي الجملة، وهي إلزامية عند تشغيل عدة جمل معًا."
          ]
        },
        {
          kind: "p",
          text: "لماذا نتجنب *؟ لأنه ينقل أعمدة لا تحتاجها عبر الشبكة، ويكسر كودك حين يُضاف عمود جديد أو يتغير ترتيب الأعمدة. تحديد الأعمدة يجعل الاستعلام عقدًا واضحًا مع ما تعرضه."
        },
        {
          kind: "tip",
          text: "اكتب أسماء الأعمدة بخط صغير وبمسافات منتظمة. SQL لا تفرق بين الحالة، لكن القارئ يفرق."
        }
      ],
      example: {
        code: "SELECT title, views FROM articles;",
        note: "النتيجة عمودان فقط، بترتيب ما طلبته لا بترتيب الجدول.",
        output: "title             | views\nأول مقال         | 120\nكيف تتعلم SQL     | 340\nتنظيم الملفات     | 90"
      },
      exercise: {
        task: "اكتب استعلامًا يعرض عنوان كل مقال وعدد مشاهداته.",
        answer: "SELECT title, views FROM articles;"
      }
    },
    {
      id: "where",
      minutes: 7,
      title: {
        ar: "التصفية بـ WHERE",
        en: "Filtering with WHERE"
      },
      blocks: [
        {
          kind: "p",
          text: "WHERE تختار الصفوف التي تحقق شرطًا. بلا شرط تعود كل الصفوف، وبشرط دقيق تعود الصفوف التي تهمك وحدها."
        },
        {
          kind: "code",
          text: "SELECT title FROM articles WHERE views > 100;\nSELECT title FROM articles WHERE title LIKE \"%SQL%\";\nSELECT title FROM articles WHERE author_id IN (1, 2);\nSELECT title FROM articles WHERE views BETWEEN 50 AND 200;"
        },
        {
          kind: "list",
          items: [
            "= و<> و> و< و>= و<= للمقارنة.",
            "AND يشترط الشرطين، وOR يكفي أحدهما، والأقواس تحدد الأولوية.",
            "LIKE مع % لأي نص، و_ لحرف واحد.",
            "IN قائمة قيم، وBETWEEN نطاق شامل الطرفين.",
            "IS NULL للفراغ، ولا تستخدم = NULL لأنه لا يساوي شيئًا أبدًا."
          ]
        },
        {
          kind: "p",
          text: "الفراغ في SQL قيمة خاصة تعني «لا قيمة»، وأي مقارنة معها تعطي نتيجة غير معروفة لا صحيحة. لذلك فحص الفراغ يكون بـ IS NULL أو IS NOT NULL وحدهما."
        },
        {
          kind: "tip",
          text: "AND أقوى من OR في الأولوية. إذا خلطتهما بلا أقواس فأنت تكتب شيئًا غير الذي تظن، والأقواس تجعل النية صريحة."
        }
      ],
      example: {
        code: "SELECT title, views FROM articles\nWHERE views >= 100 AND author_id = 1;",
        note: "الشرطان معًا: مشاهدات كافية ومؤلف محدد.",
        output: "title        | views\nأول مقال    | 120"
      },
      exercise: {
        task: "اعرض المقالات التي لم تُنشر بعد (عمود published_at فارغ).",
        answer: "SELECT title FROM articles WHERE published_at IS NULL; — ولا تستخدم = NULL لأنها لا تعطي نتيجة أبدًا."
      }
    },
    {
      id: "order-limit",
      minutes: 5,
      title: {
        ar: "الترتيب والحد",
        en: "Sorting and limiting"
      },
      blocks: [
        {
          kind: "p",
          text: "ORDER BY ترتب النتيجة، وLIMIT تقصّها إلى عدد صفوف. معًا يعطيان أشهر سؤال: ما أعلى عشرة صفوف في هذا العمود؟"
        },
        {
          kind: "code",
          text: "SELECT title, views FROM articles\nORDER BY views DESC\nLIMIT 5;",
          note: "DESC من الأعلى إلى الأقل، وASC من الأقل إلى الأعلى وهو الافتراضي."
        },
        {
          kind: "list",
          items: [
            "ORDER BY عمود ASC أو DESC.",
            "يمكن الترتيب بأكثر من عمود: ORDER BY author_id, views DESC.",
            "LIMIT 10 يعيد عشرة صفوف، وLIMIT 10 OFFSET 20 يتخطى عشرين.",
            "بلا ORDER BY لا يوجد ترتيب مضمون، ولو بدت النتيجة مرتبة."
          ]
        },
        {
          kind: "p",
          text: "هذه النقطة الأخيرة تسبب أخطاء غريبة في التطبيقات: قاعدة البيانات لا تعد بترتيب معين إن لم تطلبه، وقد يتغير الترتيب حين تكبر البيانات أو يتغير خطة التنفيذ. اطلب الترتيب دائمًا حين تعتمد عليه."
        },
        {
          kind: "tip",
          text: "للصفحات استخدم مفتاحًا ثابتًا في الترتيب، مثل id، إلى جانب العمود الذي ترتب به، وإلا تكرر صف أو اختفى بين صفحتين."
        }
      ],
      example: {
        code: "SELECT title, views FROM articles ORDER BY views DESC LIMIT 3;",
        note: "أعلى ثلاث مقالات قراءة.",
        output: "title            | views\nكيف تتعلم SQL    | 340\nأول مقال        | 120\nتنظيم الملفات    | 90"
      },
      exercise: {
        task: "اعرض أقدم مقالين بتاريخ نشر.",
        answer: "SELECT title, published_at FROM articles WHERE published_at IS NOT NULL ORDER BY published_at ASC LIMIT 2;"
      }
    },
    {
      id: "aggregate",
      minutes: 8,
      title: {
        ar: "التجميع والحساب",
        en: "Grouping and aggregates"
      },
      blocks: [
        {
          kind: "p",
          text: "دوال التجميع تحوّل صفوفًا كثيرة إلى رقم واحد: COUNT عدد، SUM مجموع، AVG متوسط، MIN وMAX أصغر وأكبر. وحدها تعطي رقمًا للجدول كله."
        },
        {
          kind: "p",
          text: "مع GROUP BY تصبح النتيجة صفًا لكل مجموعة: عدد المقالات لكل مؤلف، أو مجموع المشاهدات لكل شهر. هذا هو الاستعلام الذي يغني عن عشر استعلامات متجاورة."
        },
        {
          kind: "code",
          text: "SELECT author_id, COUNT(*) AS عدد, SUM(views) AS مجموع\nFROM articles\nGROUP BY author_id\nHAVING COUNT(*) > 1;",
          note: "WHERE تفلتر الصفوف قبل التجميع، وHAVING تفلتر المجموعات بعده."
        },
        {
          kind: "list",
          items: [
            "COUNT(*) يعدّ الصفوف، وCOUNT(عمود) يتجاهل الفراغات.",
            "SUM وAVG يعملان على الأرقام فقط.",
            "كل عمود في SELECT يجب أن يكون داخل دالة تجميع أو داخل GROUP BY.",
            "HAVING بعد GROUP BY، وWHERE قبلها."
          ]
        },
        {
          kind: "p",
          text: "الخلط بين WHERE وHAVING من أشهر الأخطاء: «اعرض المؤلفين الذين لديهم أكثر من مقالين» شرط على مجموعة، فمكانه HAVING. أما «اعرض المقالات المنشورة فقط» فشرط على صف، ومكانه WHERE."
        },
        {
          kind: "tip",
          text: "لا تنسَ أن AVG يتجاهل الفراغات ويحسب الأصفار. إن كان الصفر يعني «لا شيء» فالمتوسط الذي تحصل عليه ليس متوسط ما تريد."
        }
      ],
      example: {
        code: "SELECT author_id, COUNT(*) AS articles, SUM(views) AS total\nFROM articles\nGROUP BY author_id\nORDER BY total DESC;",
        note: "صف لكل مؤلف، ومعه عدد مقالاته ومجموع مشاهداتها.",
        output: "author_id | articles | total\n1         | 2        | 460\n2         | 1        | 90"
      },
      exercise: {
        task: "اكتب استعلامًا يعطي عدد المقالات لكل مؤلف، مع إظهار المؤلفين الذين لديهم أكثر من مقال واحد فقط.",
        answer: "SELECT author_id, COUNT(*) FROM articles GROUP BY author_id HAVING COUNT(*) > 1; — الشرط على المجموعة فمكانه HAVING."
      }
    },
    {
      id: "joins",
      minutes: 8,
      title: {
        ar: "ربط الجداول",
        en: "Joining tables"
      },
      blocks: [
        {
          kind: "p",
          text: "البيانات موزعة على جداول، والقراءة تحتاج جمعها. JOIN يربط صفوف جدولين بشرط، وأشهر شرط أن يساوي مفتاح أجنبي مفتاحًا أساسيًا."
        },
        {
          kind: "code",
          text: "SELECT a.title, u.name\nFROM articles a\nJOIN authors u ON u.id = a.author_id;",
          note: "a وu أسماء مختصرة للجدولين، تجعل الشرط والأعمدة مقروءة."
        },
        {
          kind: "list",
          items: [
            "JOIN وحده يعني INNER JOIN: الصفوف التي لها مقابل في الجدولين فقط.",
            "ON يحدد شرط الربط، وهو أهم سطر في الاستعلام.",
            "نسيان ON يعطي ضربًا كاملًا: كل صف مع كل صف.",
            "يمكن ربط أكثر من جدولين بإضافة JOIN آخر."
          ]
        },
        {
          kind: "p",
          text: "الخطأ الكلاسيكي هو نسيان شرط الربط أو كتابته على العمود الخطأ: تحصل على جدول يبدو سليمًا وفيه أضعاف الصفوف المتوقعة. إذا كانت النتيجة أكبر من المتوقع، افحص ON أولًا."
        },
        {
          kind: "tip",
          text: "قبل أن تربط، اعرف أي عمود في أي جدول. اكتب أسماء الأعمدة كاملة في البداية، ثم اختصرها حين تصبح الصورة واضحة."
        }
      ],
      example: {
        code: "SELECT a.title, u.name AS author\nFROM articles a\nJOIN authors u ON u.id = a.author_id\nORDER BY a.views DESC;",
        note: "كل مقال مع اسم مؤلفه، لأن الاسم في جدول آخر.",
        output: "title            | author\nكيف تتعلم SQL    | سارة\nأول مقال        | سارة\nتنظيم الملفات    | عمر"
      },
      exercise: {
        task: "اعرض عنوان كل مقال مع اسم مؤلفه.",
        answer: "SELECT a.title, u.name FROM articles a JOIN authors u ON u.id = a.author_id;"
      }
    },
    {
      id: "outer-joins",
      minutes: 6,
      title: {
        ar: "الربط الخارجي",
        en: "Outer joins"
      },
      blocks: [
        {
          kind: "p",
          text: "JOIN العادي يسقط الصفوف التي لا مقابل لها. LEFT JOIN يحفظ كل صفوف الجدول الأيسر ويعطي فراغًا حيث لا يوجد مقابل، وهو ما تحتاجه لسؤال «من لا يملك شيئًا»."
        },
        {
          kind: "code",
          text: "SELECT u.name, COUNT(a.id) AS articles\nFROM authors u\nLEFT JOIN articles a ON a.author_id = u.id\nGROUP BY u.name;",
          note: "COUNT(a.id) يعطي صفرًا للمؤلف بلا مقالات، لأن a.id فراغ."
        },
        {
          kind: "list",
          items: [
            "INNER JOIN: التقاطع فقط.",
            "LEFT JOIN: كل الأيسر ومعه ما يقابله إن وُجد.",
            "RIGHT JOIN: عكسها، ويُستغنى عنها غالبًا بقلب ترتيب الجدولين.",
            "FULL OUTER JOIN: كل الصفوف من الجانبين.",
            "COUNT(*) لا يعطي صفرًا في الربط الخارجي، بل COUNT(عمود) من الجدول الثاني."
          ]
        },
        {
          kind: "p",
          text: "هذا التفصيل الصغير فرق بين تقرير صحيح وتقرير كاذب: «عدد مقالات كل مؤلف» بـ COUNT(*) يعطي واحدًا للمؤلف الذي لا يكتب، وبـ COUNT(a.id) يعطي صفرًا."
        },
        {
          kind: "tip",
          text: "كل LEFT JOIN تحتاجه لسؤال «كم صفرًا لدينا» يحتاج COUNT على عمود من الجدول الثاني، وإلا اختفى الصفر من التقرير."
        }
      ],
      example: {
        code: "SELECT u.name, COUNT(a.id) AS articles\nFROM authors u LEFT JOIN articles a ON a.author_id = u.id\nGROUP BY u.name;",
        note: "المؤلف بلا مقالات يظهر بصفر لا يُحذف من النتيجة.",
        output: "name | articles\nسارة | 2\nعمر  | 1\nخالد | 0"
      },
      exercise: {
        task: "اعرض كل المؤلفين مع عدد مقالاتهم، بما فيهم من لم يكتب.",
        answer: "SELECT u.name, COUNT(a.id) FROM authors u LEFT JOIN articles a ON a.author_id = u.id GROUP BY u.name;"
      }
    },
    {
      id: "write-data",
      minutes: 7,
      title: {
        ar: "الإضافة والتعديل والحذف",
        en: "Insert, update and delete"
      },
      blocks: [
        {
          kind: "p",
          text: "ثلاث جمل تغيّر البيانات: INSERT تضيف صفًا، UPDATE تعدّل صفوفًا، DELETE تحذف صفوفًا. كلها خطرة بلا WHERE، وكلها تحتاج تفكيرًا قبل التنفيذ لا بعده."
        },
        {
          kind: "code",
          text: "INSERT INTO articles (title, views, author_id) VALUES (\"مقال جديد\", 0, 1);\nUPDATE articles SET views = views + 1 WHERE id = 7;\nDELETE FROM articles WHERE id = 7;"
        },
        {
          kind: "list",
          items: [
            "INSERT يحدد الأعمدة صراحة، فلا يتأثر بإضافة عمود جديد.",
            "UPDATE بلا WHERE يعدّل كل الصفوف في الجدول.",
            "DELETE بلا WHERE يحذف كل الصفوف.",
            "قبل UPDATE أو DELETE اكتب SELECT بنفس WHERE واعرض النتيجة."
          ]
        },
        {
          kind: "p",
          text: "عادة بسيطة تمنع الكوارث: نفّذ SELECT أولًا بنفس الشرط، وتأكد من عدد الصفوف، ثم استبدل SELECT بـ UPDATE أو DELETE. الفرق بين تجربة ومراجعة أنك رأيت الصفوف قبل أن تلمسها."
        },
        {
          kind: "tip",
          text: "BEGIN ثم نفّذ ثم COMMIT يمنحك فرصة التراجع بـ ROLLBACK إن ظهر أن العدد غير متوقع."
        }
      ],
      example: {
        code: "SELECT COUNT(*) FROM articles WHERE author_id = 2;  -- 1\nDELETE FROM articles WHERE author_id = 2;\nSELECT COUNT(*) FROM articles WHERE author_id = 2;  -- 0",
        note: "الفحص قبل الحذف هو الفرق بين حذف صف وحذف جدول بالخطأ.",
        output: "1\n0"
      },
      exercise: {
        task: "تريد زيادة مشاهدات مقال واحد معرفه 7 بمقدار واحد. اكتب الجملة.",
        answer: "UPDATE articles SET views = views + 1 WHERE id = 7; — والشرط WHERE هو ما يمنع تعديل بقية الصفوف."
      }
    },
    {
      id: "schema",
      minutes: 7,
      title: {
        ar: "إنشاء الجداول والقيود",
        en: "Creating tables and constraints"
      },
      blocks: [
        {
          kind: "p",
          text: "إنشاء الجدول يعني تحديد أعمدته وأنواعها وقيوده. القيود ليست تزيينًا: هي التي تمنع البيانات الفاسدة من الدخول أصلًا، وهي أرخص من تنظيفها لاحقًا."
        },
        {
          kind: "code",
          text: "CREATE TABLE articles (\n  id INTEGER PRIMARY KEY,\n  title TEXT NOT NULL,\n  views INTEGER DEFAULT 0,\n  author_id INTEGER REFERENCES authors(id)\n);"
        },
        {
          kind: "list",
          items: [
            "INTEGER وTEXT وREAL وDATE أنواع شائعة.",
            "PRIMARY KEY يميز الصف ويمنع التكرار.",
            "NOT NULL يمنع الفراغ في عمود لا يصح أن يفرغ.",
            "DEFAULT يعطي قيمة حين لا تُذكر.",
            "REFERENCES يمنع الإشارة إلى مؤلف غير موجود."
          ]
        },
        {
          kind: "p",
          text: "المفتاح الأجنبي يحمي العلاقة: لا يمكن إضافة مقال لمؤلف غير موجود، ولا حذف مؤلف له مقالات (بحسب ما تحدده). هذا الحفظ في القاعدة أوثق من حفظ في الكود قد يُنسى."
        },
        {
          kind: "tip",
          text: "اجعل لكل جدول مفتاحًا أساسيًا بسيطًا. الجداول التي لا مفتاح لها تصعب مراجعتها وتعديلها، وتسمح بصفوف مكررة لا يمكن التمييز بينها."
        }
      ],
      example: {
        code: "INSERT INTO articles (views, author_id) VALUES (0, 1);",
        note: "بلا عنوان: القيد NOT NULL يرفض الإدخال بدل أن يحفظ صفًا ناقصًا.",
        output: "ERROR: null value in column \"title\" violates not-null constraint"
      },
      exercise: {
        task: "ما فائدة REFERENCES authors(id) في جدول المقالات؟",
        answer: "يمنع حفظ مقال يشير إلى مؤلف غير موجود، فيبقى الربط بين الجدولين صحيحًا دائمًا بلا فحص في كود التطبيق."
      }
    },
    {
      id: "indexes",
      minutes: 6,
      title: {
        ar: "الفهارس والأداء",
        en: "Indexes and performance"
      },
      blocks: [
        {
          kind: "p",
          text: "الفهرس ترتيب إضافي لعمود يسرّع البحث فيه، مثل فهرس كتاب: بدل قراءة كل الصفحات، تذهب مباشرة إلى الموضع. ثمنه مساحة أكبر وكتابة أبطأ عند الإضافة."
        },
        {
          kind: "code",
          text: "CREATE INDEX idx_articles_author ON articles(author_id);\nEXPLAIN QUERY PLAN SELECT * FROM articles WHERE author_id = 1;",
          note: "EXPLAIN يخبرك هل تستخدم القاعدة الفهرس أم تقرأ الجدول كله."
        },
        {
          kind: "list",
          items: [
            "الفهرس يفيد الأعمدة التي تُبحث بها أو تُربط كثيرًا.",
            "لا تفهرس كل عمود: كل فهرس يبطئ الكتابة.",
            "الفهرس على عمود واحد لا يفيد شرطًا مركبًا على عمودين.",
            "المفتاح الأساسي مفهرس تلقائيًا في معظم القواعد."
          ]
        },
        {
          kind: "p",
          text: "قبل أن تضيف فهرسًا، اعرف أي استعلام بطيء فعلًا. إضافة فهارس بالتخمين تجعل الكتابة أبطأ بلا مكسب، وتستهلك مساحة، وقد لا يستخدمها المحرك أصلًا إن كان الشرط لا يناسبها."
        },
        {
          kind: "tip",
          text: "الاستعلام البطيء غالبًا سببه قراءة جدول كامل أو ربط بلا فهرس. EXPLAIN يقول لك أي السببين في ثانية."
        }
      ],
      example: {
        code: "-- قبل الفهرس\nSCAN TABLE articles\n\n-- بعد CREATE INDEX\nSEARCH TABLE articles USING INDEX idx_articles_author (author_id=?)",
        note: "SCAN يعني قراءة كل الصفوف، وSEARCH USING INDEX يعني الوصول المباشر.",
        output: "SEARCH TABLE articles USING INDEX idx_articles_author (author_id=?)"
      },
      exercise: {
        task: "جدول كبير واستعلام دائم على WHERE author_id = ? بطيء. ما أول خطوة؟",
        answer: "افحص خطة التنفيذ بـ EXPLAIN، فإن ظهر SCAN فأنشئ فهرسًا على author_id وأعد القياس. لا تفهرس قبل أن ترى القراءة الكاملة."
      }
    },
    {
      id: "subqueries-cte",
      minutes: 7,
      title: {
        ar: "الاستعلامات الفرعية وWITH",
        en: "Subqueries and CTEs"
      },
      blocks: [
        {
          kind: "p",
          text: "الاستعلام الفرعي استعلام داخل استعلام، يستخدم نتيجة أحدهما في الآخر. وWITH يعطي اسمًا لنتيجة وسيطة فتصبح القراءة من أعلى إلى أسفل كقصة."
        },
        {
          kind: "code",
          text: "WITH top AS (\n  SELECT author_id, SUM(views) AS total\n  FROM articles GROUP BY author_id\n)\nSELECT u.name, top.total\nFROM top JOIN authors u ON u.id = top.author_id\nWHERE top.total > 300;",
          note: "top نتيجة وسيطة مسمّاة، والاستعلام الخارجي يقرأ منها كأنها جدول."
        },
        {
          kind: "list",
          items: [
            "الاستعلام الفرعي في WHERE يقارن بقيمة: WHERE views > (SELECT AVG(views) FROM articles).",
            "الاستعلام الفرعي في FROM يعمل كجدول مؤقت.",
            "WITH يعطي اسمًا ويجعل الاستعلام الطويل مقروءًا.",
            "EXISTS يفحص وجود صفوف لا قيمًا، وهو أسرع في حالات كثيرة."
          ]
        },
        {
          kind: "p",
          text: "الاستعلام المتداخل أربع مرات يُقرأ من الداخل إلى الخارج، وهذا عكس ما يفكر به الإنسان. WITH يحل هذه المشكلة: كل خطوة لها اسم، وتقرأ الاستعلام بترتيب كتابته."
        },
        {
          kind: "tip",
          text: "حين يتجاوز الاستعلام عشرين سطرًا، قسّمه بـ WITH إلى خطوات مسمّاة. هذا أنفع من أي تعليق."
        }
      ],
      example: {
        code: "SELECT title, views FROM articles\nWHERE views > (SELECT AVG(views) FROM articles);",
        note: "المقالات التي تجاوزت متوسط الجدول كله.",
        output: "title            | views\nكيف تتعلم SQL    | 340"
      },
      exercise: {
        task: "اعرض المقالات التي مشاهداتها أعلى من متوسط مشاهدات الجدول.",
        answer: "SELECT title, views FROM articles WHERE views > (SELECT AVG(views) FROM articles);"
      }
    },
    {
      id: "safety",
      minutes: 7,
      title: {
        ar: "السلامة والحقوق",
        en: "Safety and permissions"
      },
      blocks: [
        {
          kind: "p",
          text: "قاعدة البيانات تحمل ما لا يمكن إعادة صنعه: طلبات، وحسابات، وتاريخ عمل. لذلك تُدار بثلاث قواعد ثابتة: معاملة للخطوات المترابطة، ونسخة احتياطية، وأقل صلاحية ممكنة."
        },
        {
          kind: "code",
          text: "BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE accounts SET balance = balance + 100 WHERE id = 2;\nCOMMIT;"
        },
        {
          kind: "list",
          items: [
            "المعاملة transaction: كل الخطوات تنجح أو لا شيء منها.",
            "ROLLBACK يلغي ما لم يُعتمد بعد.",
            "النسخ الاحتياطي لا قيمة له قبل تجربة الاستعادة.",
            "مستخدم التطبيق يحتاج قراءة وكتابة على جداوله فقط، لا صلاحية إنشاء أو حذف جداول.",
            "الاستعلامات المبنية بجمع النصوص تفتح باب حقن SQL: استخدم المعاملات المرتبطة."
          ]
        },
        {
          kind: "p",
          text: "حقن SQL يحدث حين يوضع ما كتبه المستخدم داخل نص الاستعلام، فيستطيع أن يكتب شرطًا يغيّر معناه. الحل ليس تنظيف النص يدويًا، بل تمرير القيم كمعاملات منفصلة عن نص الاستعلام."
        },
        {
          kind: "tip",
          text: "نسخة احتياطية لم تُجرّب استعادتها ليست نسخة احتياطية. جرّب الاستعادة على قاعدة أخرى مرة واحدة على الأقل."
        }
      ],
      example: {
        code: "-- خطأ شائع\n\"SELECT * FROM users WHERE name = '\" + input + \"'\"\n-- الصواب: معامل مرتبط\nSELECT * FROM users WHERE name = ?;",
        note: "في الثاني لا يستطيع المستخدم تغيير شكل الاستعلام مهما كتب.",
        output: "الاستعلام يبقى استعلامًا واحدًا، والقيمة تبقى قيمة"
      },
      exercise: {
        task: "تحويل مئة ريال من حساب إلى آخر: لماذا تحتاج معاملة؟",
        answer: "لأن الخصم والإضافة خطوتان؛ لو نجحت الأولى وفشلت الثانية ضاع المال. المعاملة تجعلهما تنجحان معًا أو تلغيان معًا."
      }
    }
  ],
  cheatsheet: [
    {
      group: {
        ar: "القراءة",
        en: "Reading"
      },
      items: [
        {
          code: "SELECT title, views FROM articles",
          note: {
            ar: "اختيار أعمدة",
            en: "Pick columns"
          }
        },
        {
          code: "SELECT * FROM articles",
          note: {
            ar: "كل الأعمدة، للتجربة فقط",
            en: "All columns, for experiments only"
          }
        },
        {
          code: "SELECT views AS v",
          note: {
            ar: "اسم آخر للعمود في النتيجة",
            en: "Rename a column in the result"
          }
        }
      ]
    },
    {
      group: {
        ar: "التصفية",
        en: "Filtering"
      },
      items: [
        {
          code: "WHERE views > 100",
          note: {
            ar: "شرط على صف",
            en: "A condition on rows"
          }
        },
        {
          code: "WHERE title LIKE \"%SQL%\"",
          note: {
            ar: "بحث نصي جزئي",
            en: "Partial text match"
          }
        },
        {
          code: "WHERE published_at IS NULL",
          note: {
            ar: "فحص الفراغ",
            en: "Check for emptiness"
          }
        },
        {
          code: "WHERE views BETWEEN 50 AND 200",
          note: {
            ar: "نطاق شامل الطرفين",
            en: "Inclusive range"
          }
        }
      ]
    },
    {
      group: {
        ar: "الترتيب",
        en: "Ordering"
      },
      items: [
        {
          code: "ORDER BY views DESC",
          note: {
            ar: "من الأعلى إلى الأقل",
            en: "Highest first"
          }
        },
        {
          code: "LIMIT 10 OFFSET 20",
          note: {
            ar: "عشرة صفوف بعد العشرين الأول",
            en: "Ten rows after the first twenty"
          }
        }
      ]
    },
    {
      group: {
        ar: "التجميع",
        en: "Aggregates"
      },
      items: [
        {
          code: "COUNT(*) / SUM(x) / AVG(x)",
          note: {
            ar: "عدد ومجموع ومتوسط",
            en: "Count, sum, average"
          }
        },
        {
          code: "GROUP BY author_id",
          note: {
            ar: "صف لكل مجموعة",
            en: "One row per group"
          }
        },
        {
          code: "HAVING COUNT(*) > 1",
          note: {
            ar: "شرط على مجموعة",
            en: "A condition on a group"
          }
        }
      ]
    },
    {
      group: {
        ar: "الربط",
        en: "Joins"
      },
      items: [
        {
          code: "JOIN b ON b.id = a.b_id",
          note: {
            ar: "الصفوف المتقابلة فقط",
            en: "Only matching rows"
          }
        },
        {
          code: "LEFT JOIN b ON ...",
          note: {
            ar: "كل الأيسر ومعه المقابل إن وُجد",
            en: "All of the left side"
          }
        },
        {
          code: "COUNT(b.id)",
          note: {
            ar: "صفر للمجموعة الفارغة",
            en: "Zero for an empty group"
          }
        }
      ]
    },
    {
      group: {
        ar: "التعديل",
        en: "Writing"
      },
      items: [
        {
          code: "INSERT INTO t (a, b) VALUES (1, 2)",
          note: {
            ar: "إضافة صف",
            en: "Add a row"
          }
        },
        {
          code: "UPDATE t SET a = a + 1 WHERE id = 7",
          note: {
            ar: "تعديل صف محدد",
            en: "Change one row"
          }
        },
        {
          code: "DELETE FROM t WHERE id = 7",
          note: {
            ar: "حذف صف محدد",
            en: "Delete one row"
          }
        },
        {
          code: "BEGIN / COMMIT / ROLLBACK",
          note: {
            ar: "معاملة كاملة أو لا شيء",
            en: "All or nothing"
          }
        }
      ]
    }
  ]
};

export default sql;
