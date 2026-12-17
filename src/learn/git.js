// مسار Git وGitHub: كتابة أصلية لـ ByPen. اثنا عشر فصلًا من أول مستودع إلى سير عمل فريق.
const git = {
  id: "git",
  exampleKind: "text",
  title: {
    ar: "Git و GitHub",
    en: "Git and GitHub"
  },
  subtitle: {
    ar: "تاريخ عملك محفوظ ومشترك",
    en: "A history of your work, kept and shared"
  },
  summary: {
    ar: "اثنا عشر فصلًا من أول مستودع إلى سير عمل فريق كامل: الالتزامات والفروع والدمج والتعارض والدفع والتراجع والأسرار. أوامر حقيقية مع ناتجها المتوقع.",
    en: "Twelve chapters from your first repository to a full team workflow: commits, branches, merging, conflicts, remotes, undo and secrets. Real commands with the output to expect."
  },
  chapters: [
    {
      id: "what-is-version-control",
      minutes: 5,
      title: {
        ar: "ما هو التحكم في الإصدارات",
        en: "What version control is"
      },
      blocks: [
        {
          kind: "p",
          text: "التحكم في الإصدارات يحفظ تاريخ الملفات: من غيّر ماذا ومتى ولماذا. بدونه تعيش على نسخ بأسماء مثل «مشروع-نهائي-2» وتفقد القدرة على معرفة ما الذي كسر شيئًا يوم أمس."
        },
        {
          kind: "p",
          text: "Git يحفظ صورة كاملة لكل حالة التزمتها، لا فرقًا بينها وبين ما قبلها فقط. من أي صورة تستطيع الرجوع إلى أي صورة أخرى، والعمل في مسار موازٍ لا يمسّ الأصل."
        },
        {
          kind: "list",
          items: [
            "الالتزام commit صورة للتاريخ في لحظة.",
            "الفرع branch مسار عمل مستقل يبدأ من التزام.",
            "المستودع repository مجلد فيه تاريخ كامل داخل مجلد مخفي اسمه .git.",
            "GitHub موقع يستضيف مستودعات Git، وليس Git نفسه."
          ]
        },
        {
          kind: "p",
          text: "الفرق بين Git وGitHub يخلط على كثيرين: Git الأداة التي تعمل على جهازك بلا إنترنت، وGitHub خدمة تضع فيها نسخة يعمل عليها فريقك. لو توقف GitHub بقي عملك كاملًا على جهازك."
        },
        {
          kind: "tip",
          text: "التزم كثيرًا وبخطوات صغيرة. الالتزام الصغير يسهل فهمه وتراجعه، والالتزام الضخم بعد أسبوع عمل لا يفهمه أحد ولا يمكن التراجع عنه بأمان."
        }
      ],
      example: {
        code: "mkdir mashroo3\ncd mashroo3\ngit init\ngit status",
        note: "الأمر الأخير يخبرك دائمًا بما تفعله Git الآن: ما تغيّر، وما التُزم، وما لم يُتتبّع بعد.",
        output: "Initialized empty Git repository in /home/you/mashroo3/.git/\nOn branch main\n\nNo commits yet\n\nnothing to commit (create/copy files and use \"git add\" to track)"
      },
      exercise: {
        task: "اذكر الفرق بين Git وGitHub في سطرين.",
        answer: "Git أداة تحكم في الإصدارات تعمل على جهازك بلا إنترنت وتحفظ التاريخ محليًا. GitHub خدمة استضافة تعرض مستودع Git وتتيح العمل المشترك عليه."
      }
    },
    {
      id: "setup",
      minutes: 6,
      title: {
        ar: "التثبيت والإعداد",
        en: "Install and configure"
      },
      blocks: [
        {
          kind: "p",
          text: "ثبّت Git مرة واحدة، ثم عرّف نفسك: كل التزام يحمل اسمك وبريدك، وهما ما يظهر في تاريخ المشروع وفي GitHub."
        },
        {
          kind: "code",
          text: "git config --global user.name \"اسمك\"\ngit config --global user.email \"you@example.com\"\ngit config --global init.defaultBranch main"
        },
        {
          kind: "list",
          items: [
            "--global يعني لكل مستودعاتك، وبدونها للإعداد داخل المستودع الحالي فقط.",
            "init.defaultBranch يحدد اسم الفرع الأول main بدل master.",
            "git config --list يعرض كل الإعدادات الحالية.",
            "البريد يجب أن يطابق بريد حسابك على GitHub حتى تُنسب التزاماتك إليك."
          ]
        },
        {
          kind: "p",
          text: "الإعدادات محفوظة في ملف نصي على جهازك، ولا تُرفع إلى المستودع. لذلك كل جهاز جديد يحتاج الإعداد مرة أخرى."
        },
        {
          kind: "tip",
          text: "لو ظهرت التزاماتك في GitHub باسم مجهول، فالسبب بريد مختلف عن بريد الحساب. صحّحه ثم استخدم git commit --amend لأول التزام قبل الدفع."
        }
      ],
      example: {
        code: "git config --global user.name \"Khalid\"\ngit config --global user.email \"khalid@example.com\"\ngit config user.name",
        note: "السطر الأخير يطبع القيمة المحفوظة، وهي أسرع تحقق من أن الإعداد نجح.",
        output: "Khalid"
      },
      exercise: {
        task: "ما الفرق بين git config --global user.email وgit config user.email؟",
        answer: "الأولى تحفظ البريد لكل المستودعات على الجهاز، والثانية تحفظه لهذا المستودع فقط وتتغلب على القيمة العامة داخله."
      }
    },
    {
      id: "first-repository",
      minutes: 7,
      title: {
        ar: "أول مستودع وأول التزام",
        en: "Your first repository and commit"
      },
      blocks: [
        {
          kind: "p",
          text: "سير العمل الأساسي ثلاثة أوامر: تعدّل ملفًا، تضعه في منطقة التجهيز بـ git add، ثم تثبّت الحالة بـ git commit. وبينها git status يخبرك أين أنت."
        },
        {
          kind: "code",
          text: "git init\necho \"# مشروعي\" > README.md\ngit status\ngit add README.md\ngit commit -m \"Add README\""
        },
        {
          kind: "list",
          items: [
            "git add ملف يجهّز ملفًا، وgit add -A يجهّز كل التغييرات.",
            "git commit -m \"رسالة\" يحفظ الصورة المنجزة.",
            "git status يعرض المراحل الثلاث: معدّل، مجهّز، ملتزم.",
            "git log --oneline يعرض التاريخ سطرًا لكل التزام."
          ]
        },
        {
          kind: "p",
          text: "منطقة التجهيز ليست خطوة زائدة: هي التي تتيح لك أن تختار ما يدخل الالتزام. تعديلان في ملفين مختلفين يمكن أن يصيرا التزامين منفصلين لهما معنيان مختلفان."
        },
        {
          kind: "tip",
          text: "git add -p يجعل Git يسألك عن كل مقطع تغيير على حدة، فتدخل الإصلاح وحده وتترك ما ليس له علاقة به."
        }
      ],
      example: {
        code: "git add README.md\ngit commit -m \"Add README\"\ngit log --oneline",
        note: "رسالة الالتزام تصف الفعل في صيغة الأمر وباختصار، لا «تعديلات».",
        output: "[main (root-commit) 3f2a1c9] Add README\n 1 file changed, 1 insertion(+)\n3f2a1c9 Add README"
      },
      exercise: {
        task: "غيّرت ملفين لسببين مختلفين. كيف تجعلهما التزامين منفصلين؟",
        answer: "git add الأول ثم git commit -m \"سبب أول\"، ثم git add الثاني ثم git commit -m \"سبب ثانٍ\". التجهيز الانتقائي هو ما يجعل ذلك ممكنًا."
      }
    },
    {
      id: "commits-and-history",
      minutes: 7,
      title: {
        ar: "الالتزامات والتاريخ",
        en: "Commits and history"
      },
      blocks: [
        {
          kind: "p",
          text: "الالتزام رسالة إلى من سيقرأ التاريخ بعدك، وغالبًا هو أنت بعد شهر. رسالة «إصلاح» لا تقول شيئًا، ورسالة «إصلاح حساب الضريبة في الفاتورة» تقول كل شيء."
        },
        {
          kind: "list",
          items: [
            "git log --oneline --graph يعرض التاريخ والفروع بشكل مقروء.",
            "git show الالتزام يعرض ما تغيّر فيه بالتفصيل.",
            "git diff يعرض التغييرات غير المجهّزة، وgit diff --staged المجهّزة.",
            "git log -p -- ملف يعرض تاريخ ملف واحد وحده."
          ]
        },
        {
          kind: "p",
          text: "قاعدة الالتزام الجيد: تغيير واحد بمعنى واحد. الالتزام الذي يخلط إصلاح خطأ مع إعادة تنسيق مئة سطر لا يمكن مراجعته ولا التراجع عنه بأمان."
        },
        {
          kind: "p",
          text: "رسالة جيدة تبدأ بفعل في صيغة الأمر، وتقول السبب لا الشكل: «Make the search wait for input» أوضح من «Update search.js»."
        },
        {
          kind: "tip",
          text: "git blame يعرض من كتب كل سطر ومتى، وهو أول ما تحتاجه حين يتصرف سطر غامض بشكل غريب."
        }
      ],
      example: {
        code: "git log --oneline\ngit show 3f2a1c9 --stat",
        note: "--stat يلخّص الملفات التي تغيّرت وحجم التغيير في كل ملف.",
        output: "3f2a1c9 Add README\n\n README.md | 1 +\n 1 file changed, 1 insertion(+)"
      },
      exercise: {
        task: "أي الرسالتين أفضل ولماذا: «تعديل» أم «Fix the total so it includes tax»؟",
        answer: "الثانية، لأنها تقول ما تغيّر ولماذا. الأولى لا تعطي القارئ أي معلومة عن محتوى الالتزام."
      }
    },
    {
      id: "branches",
      minutes: 7,
      title: {
        ar: "الفروع",
        en: "Branches"
      },
      blocks: [
        {
          kind: "p",
          text: "الفرع مسار عمل يبدأ من التزام معيّن. تنشئ فرعًا لتجرب ميزة، فإن نجحت دمجته، وإن فشلت حذفته ولم يتأثر الفرع الأساسي بشيء."
        },
        {
          kind: "code",
          text: "git switch -c feature/search\ngit add .\ngit commit -m \"Add search box\"\ngit switch main\ngit merge feature/search"
        },
        {
          kind: "list",
          items: [
            "git switch -c اسم ينشئ فرعًا وينتقل إليه.",
            "git branch يعرض الفروع، والنجمة على الحالي.",
            "git switch اسم ينقلك إلى فرع موجود.",
            "git branch -d اسم يحذف فرعًا دُمج بالفعل."
          ]
        },
        {
          kind: "p",
          text: "في Git الفرع مجرد مؤشر إلى التزام، ولهذا إنشاء الفرع فوري ولا ينسخ ملفات. هذا سبب أن الفروع رخيصة، فيجدر أن تنشئها لكل مهمة."
        },
        {
          kind: "tip",
          text: "سمّ الفرع بما يفعله: fix-login-redirect أوضح من branch2، ويظهر ذلك في طلبات الدمج وفي تاريخ المشروع."
        }
      ],
      example: {
        code: "git switch -c fix-typo\ngit branch",
        note: "السطر الثاني يطبع الفروع، والنجمة تدل على الفرع الحالي.",
        output: "  main\n* fix-typo"
      },
      exercise: {
        task: "أنشئ فرعًا اسمه add-footer وانتقل إليه، ثم ارجع إلى main.",
        answer: "git switch -c add-footer ثم git switch main. في الإصدارات الأقدم: git checkout -b add-footer ثم git checkout main."
      }
    },
    {
      id: "merging",
      minutes: 8,
      title: {
        ar: "الدمج والتعارض",
        en: "Merging and conflicts"
      },
      blocks: [
        {
          kind: "p",
          text: "الدمج يجمع عمل فرعين. إن لم يتغيّر الفرع الأساسي منذ تفرّعت، فالدمج تقدّم سريع: المؤشر يتحرك إلى الأمام فقط بلا التزام جديد."
        },
        {
          kind: "p",
          text: "إن تغيّر الفرعان في الملف نفسه والسطر نفسه، فـ Git لا يخمّن: يوقف الدمج ويطلب منك أن تختار. هذا هو التعارض، وهو حدث عادي لا خطأ."
        },
        {
          kind: "code",
          text: "<<<<<<< HEAD\nنص الفرع الحالي\n=======\nنص الفرع الآخر\n>>>>>>> feature/search"
        },
        {
          kind: "list",
          items: [
            "git merge اسم يدمج الفرع المذكور في الفرع الحالي.",
            "git status بعد التعارض يعرض الملفات التي تحتاج حسمًا.",
            "تحذف علامات التعارض وتترك النص الصحيح ثم git add ثم git commit.",
            "git merge --abort يلغي الدمج ويعيدك كما كنت."
          ]
        },
        {
          kind: "tip",
          text: "احسم التعارض بالنظر إلى نية الطرفين لا إلى أيهما أحدث. أحيانًا الحل الصحيح مزيج من السطرين، وأحيانًا حذف كليهما."
        }
      ],
      example: {
        code: "git merge feature/search\n# Auto-merging src/search.js\n# CONFLICT (content): Merge conflict in src/search.js\n# Automatic merge failed; fix conflicts and then commit the result.",
        note: "بعد هذه الرسالة افتح الملف، احسم السطور المعلّمة، ثم أضف الملف والتزم.",
        output: "Auto-merging src/search.js\nCONFLICT (content): Merge conflict in src/search.js\nAutomatic merge failed; fix conflicts and then commit the result."
      },
      exercise: {
        task: "ظهر تعارض وأنت في منتصف الدمج. ما الخطوات بالترتيب؟",
        answer: "افتح الملفات التي ذكرها git status، احذف علامات <<<<<<< و======= و>>>>>>> واترك النص الصحيح، ثم git add للملفات، ثم git commit لإكمال الدمج. أو git merge --abort للتراجع."
      }
    },
    {
      id: "remotes",
      minutes: 7,
      title: {
        ar: "المستودع البعيد",
        en: "Working with a remote"
      },
      blocks: [
        {
          kind: "p",
          text: "المستودع البعيد نسخة من مشروعك على خادم مثل GitHub. تربطه مرة واحدة باسم، والاسم الشائع origin، ثم تدفع إليه وتسحب منه."
        },
        {
          kind: "code",
          text: "git remote add origin https://github.com/user/repo.git\ngit push -u origin main\ngit fetch origin\ngit pull"
        },
        {
          kind: "list",
          items: [
            "git remote -v يعرض العناوين المرتبطة.",
            "git push يرفع التزاماتك إلى البعيد.",
            "git fetch ينزّل الجديد ولا يمسّ ملفاتك.",
            "git pull يساوي fetch ثم merge.",
            "-u في أول دفع يحفظ الربط فيصبح git push وحده كافيًا."
          ]
        },
        {
          kind: "p",
          text: "الفرق بين fetch وpull مهم: fetch يعرض ما وصل، فتراجعه قبل الدمج؛ وpull يدمج فورًا وقد يفاجئك بتعارض في منتصف عملك. في الفرق الكبيرة استخدم fetch أولًا."
        },
        {
          kind: "tip",
          text: "git pull --rebase يجعل التزاماتك المحلية تُعاد فوق الجديد بدل التزام دمج، فيبقى التاريخ خطًا مستقيمًا مقروءًا."
        }
      ],
      example: {
        code: "git remote add origin https://github.com/Khalidoffcial/bypen.git\ngit push -u origin main",
        note: "بعد -u يصبح git push وحده كافيًا لأنه يعرف الفرع المقصود.",
        output: "Enumerating objects: 5, done.\nTo https://github.com/Khalidoffcial/bypen.git\n * [new branch]      main -> main\nbranch 'main' set up to track 'origin/main'."
      },
      exercise: {
        task: "ما الفرق بين git fetch وgit pull؟",
        answer: "fetch ينزّل التغييرات إلى الفرع البعيد المحلي فقط ولا يغيّر ملفاتك، وpull ينزّلها ثم يدمجها في فرعك الحالي مباشرة."
      }
    },
    {
      id: "pull-requests",
      minutes: 7,
      title: {
        ar: "طلبات الدمج على GitHub",
        en: "Pull requests"
      },
      blocks: [
        {
          kind: "p",
          text: "طلب الدمج مساحة مراجعة: تدفع فرعًا، وتطلب دمجه في main، فيقرأ غيرك الفرق قبل أن يصل إلى الفرع الأساسي. هو أهم مكسب من GitHub وليس مجرد زر."
        },
        {
          kind: "list",
          items: [
            "ادفع فرعًا باسم واضح: git push -u origin fix-login.",
            "افتح Pull Request من الفرع إلى main.",
            "الوصف يقول ماذا تغيّر ولماذا وكيف اختبرته.",
            "المراجعة تعليقات على السطور، والإصلاح التزامات إضافية على الفرع نفسه.",
            "الدمج بعد الموافقة، ثم احذف الفرع."
          ]
        },
        {
          kind: "p",
          text: "في المشاريع المفتوحة لا تملك صلاحية الدفع إلى المستودع الأصلي. تعمل على نسخة fork عندك، ثم تطلب الدمج من فرعك إلى مستودع المشروع."
        },
        {
          kind: "p",
          text: "طلب دمج صغير يُراجع في دقائق، وطلب فيه ألف سطر يُترك أسابيع. قسّم العمل قبل أن تطلب الدمج لا بعده."
        },
        {
          kind: "tip",
          text: "اكتب في الوصف خطوات الاختبار: ماذا ضغطت وماذا توقعت أن يحدث. هذا يوفر على المراجع نصف الوقت."
        }
      ],
      example: {
        code: "git switch -c fix-login\ngit commit -am \"Stop the login form from clearing on error\"\ngit push -u origin fix-login\n# ثم من GitHub: Compare & pull request",
        note: "عنوان الطلب ووصفه هما ما يقرأه المراجع أولًا، فاكتبهما كما تكتب رسالة إلى زميل.",
        output: "remote:\nremote: Create a pull request for 'fix-login' on GitHub by visiting:\nremote:      https://github.com/user/repo/pull/new/fix-login"
      },
      exercise: {
        task: "لماذا يُفضل طلب دمج صغير على طلب دمج ضخم؟",
        answer: "لأن المراجعة الفعلية تحدث حين يكون الفرق صغيرًا بما يكفي للقراءة، والطلب الضخم يُقبل شكليًا أو يُترك، فيضيع الغرض كله."
      }
    },
    {
      id: "undoing",
      minutes: 8,
      title: {
        ar: "التراجع",
        en: "Undoing things"
      },
      blocks: [
        {
          kind: "p",
          text: "أكثر ما يخيف المبتدئ هو الخطأ الذي لا رجعة فيه. في Git معظم الأخطاء قابلة للتراجع، والشرط أن تعرف أي أمر يخصّ أي مرحلة."
        },
        {
          kind: "list",
          items: [
            "git restore ملف يلغي تعديلاتك غير الملتزمة في الملف.",
            "git restore --staged ملف يخرجه من التجهيز ويبقي تعديلاته.",
            "git commit --amend يعدّل آخر التزام قبل دفعه.",
            "git revert الالتزام يصنع التزامًا جديدًا يعكس أثره، وهو الآمن في التاريخ المشترك.",
            "git reset --soft HEAD~1 يفكّ آخر التزام ويبقي تغييراته مجهّزة.",
            "git reflog يعرض كل ما تحرّك من مؤشرات، وهو شبكة الأمان الأخيرة."
          ]
        },
        {
          kind: "p",
          text: "reset --hard يحذف التغييرات فعلًا، وrevert لا يحذف شيئًا بل يضيف عكسًا. في فرع يعمل عليه غيرك استخدم revert دائمًا، لأن reset يعيد كتابة تاريخ موجود عندهم."
        },
        {
          kind: "p",
          text: "git stash يحفظ عملك غير المكتمل جانبًا لتنقل إلى مهمة عاجلة، ثم git stash pop يعيده. مفيد حين يطلب منك أحد إصلاحًا وأنت في منتصف شيء آخر."
        },
        {
          kind: "tip",
          text: "إن شعرت أنك فقدت التزامًا، اكتب git reflog قبل أي شيء آخر. فيه كل الحركات الأخيرة، ومنه تستعيد ما ظننته ضاع."
        }
      ],
      example: {
        code: "git restore src/app.js      # إلغاء تعديل غير ملتزم\ngit revert a1b2c3d           # عكس التزام ملتزم بأمان\ngit reflog                   # كل حركات المؤشر",
        note: "الأول للملفات غير الملتزمة، والثاني للتاريخ المشترك، والثالث للاستعادة بعد خطأ.",
        output: "a1b2c3d HEAD@{0}: revert: Revert \"Add search box\"\n9f8e7d6 HEAD@{1}: commit: Add search box"
      },
      exercise: {
        task: "التزمت خطأً في فرع يعمل عليه زميلك ودفعت. ما الأمر الصحيح للتراجع؟",
        answer: "git revert الالتزام ثم دفع الالتزام الجديد. لا تستخدم reset ولا rebase على تاريخ مشترك، لأنهما يعيدان كتابة ما لدى زميلك."
      }
    },
    {
      id: "gitignore-and-secrets",
      minutes: 7,
      title: {
        ar: "ملف التجاهل والأسرار",
        en: "Ignoring files and secrets"
      },
      blocks: [
        {
          kind: "p",
          text: "ليس كل ملف في مجلدك يجب أن يدخل التاريخ: ملفات الحزم المبنية، ومجلد node_modules، وملفات المحرر، وأهمها ملفات الأسرار. ملف .gitignore يقول لـ Git ما يتجاهله."
        },
        {
          kind: "code",
          text: "node_modules/\nbuild/\n.env\n.env.local\n*.log\n.DS_Store"
        },
        {
          kind: "list",
          items: [
            "كل سطر نمط، والمجلد ينتهي بشرطة مائلة.",
            "الملف المتجاهَل لا يظهر في git status ولا يدخل git add.",
            "الملف الذي التُزم سابقًا يبقى متتبّعًا حتى لو أضفته للتجاهل: git rm --cached ملف.",
            "git check-ignore -v ملف يشرح أي سطر تجاهله."
          ]
        },
        {
          kind: "p",
          text: "المفتاح الذي دخل التاريخ مرة واحدة يبقى فيه إلى الأبد، ولو حذفته في التزام لاحق. من يقرأ المستودع يجد الالتزام القديم. لذلك القاعدة: إن انكشف مفتاح، بدّله فورًا؛ حذفه من الملف ليس إصلاحًا."
        },
        {
          kind: "tip",
          text: "قبل أول دفع، شغّل git status واقرأ القائمة كأنك تنشرها على الإنترنت. هذا الفحص دقيقة واحدة تمنع أسوأ تسريب."
        }
      ],
      example: {
        code: "echo \".env\" >> .gitignore\ngit status --short\ngit check-ignore -v .env",
        note: "الملف لم يظهر في الحالة، والأمر الأخير يقول أي سطر في .gitignore هو السبب.",
        output: ".gitignore:3:.env\t.env"
      },
      exercise: {
        task: "التزمت ملف .env فيه مفتاح ثم أضفته إلى .gitignore. هل انتهت المشكلة؟",
        answer: "لا. المفتاح موجود في الالتزام القديم، وأي شخص يقرأ التاريخ يجده. الخطوة الصحيحة تبديل المفتاح عند مزوّده فورًا، ثم تنظيف التاريخ إن لزم."
      }
    },
    {
      id: "tags-and-releases",
      minutes: 6,
      title: {
        ar: "الوسوم والإصدارات",
        en: "Tags and releases"
      },
      blocks: [
        {
          kind: "p",
          text: "الوسم علامة ثابتة على التزام معيّن، تستخدمها لتمييز الإصدارات: v1.0.0، v1.1.0. الفرق بينه وبين الفرع أن الفرع يتحرك، والوسم لا يتحرك أبدًا."
        },
        {
          kind: "code",
          text: "git tag -a v1.0.0 -m \"First public release\"\ngit push origin v1.0.0\ngit tag"
        },
        {
          kind: "list",
          items: [
            "-a يصنع وسمًا مشروحًا يحمل تاريخًا ورسالة.",
            "git push origin الوسم يرفع وسمًا واحدًا.",
            "git push origin --tags يرفع كل الوسوم.",
            "git tag -d اسم يحذف وسمًا محليًا.",
            "على GitHub يصبح الوسم إصدارًا Release بصفحة وتنزيلات."
          ]
        },
        {
          kind: "p",
          text: "الترقيم الدلالي ثلاثة أرقام: الأول لتغيير يكسر التوافق، والثاني لميزة جديدة متوافقة، والثالث لإصلاح. الاتفاق على هذا المعنى يجعل رقم الإصدار معلومة لا زينة."
        },
        {
          kind: "tip",
          text: "أنشئ الوسم من الالتزام الذي اختبرته فعلًا، لا من آخر التزام صدفةً. الوسم وعد بأن هذه الحالة سليمة."
        }
      ],
      example: {
        code: "git tag -a v1.0.0 -m \"First public release\"\ngit push origin v1.0.0",
        note: "بعد الدفع يظهر الوسم في صفحة المستودع، ويمكن تحويله إلى Release.",
        output: "To https://github.com/user/repo.git\n * [new tag]         v1.0.0 -> v1.0.0"
      },
      exercise: {
        task: "ما الفرق بين فرع ووسم؟",
        answer: "الفرع مؤشر يتحرك مع كل التزام جديد، والوسم مؤشر ثابت إلى التزام واحد لا يتغير، ولهذا يستخدم للإصدارات."
      }
    },
    {
      id: "team-workflow",
      minutes: 8,
      title: {
        ar: "العمل مع فريق",
        en: "Working on a team"
      },
      blocks: [
        {
          kind: "p",
          text: "الفريق المنتج يتفق على سير عمل واحد ويكتبه. أشهره: main دائمًا صالح للنشر، وكل مهمة في فرع قصير العمر، وطلب دمج للمراجعة، ثم حذف الفرع."
        },
        {
          kind: "list",
          items: [
            "اسحب آخر main قبل أن تبدأ: git switch main && git pull.",
            "أنشئ فرعًا لكل مهمة، ولا تعمل مباشرة على main.",
            "ادفع مبكرًا لتظهر مساعدتك للآخرين، ولو كان العمل ناقصًا في فرع.",
            "حدّث فرعك من main كل يوم: git fetch ثم git rebase origin/main.",
            "افتح طلب الدمج مبكرًا كمسودة إن أردت رأيًا قبل الإكمال."
          ]
        },
        {
          kind: "p",
          text: "rebase يعيد كتابة التزاماتك فوق آخر main فيبقى التاريخ خطًا مستقيمًا، لكنه يغيّر معرّفات الالتزامات. لذلك لا تعمل rebase لفرع يعمل عليه غيرك، وافعلها على فرعك الشخصي وحده."
        },
        {
          kind: "p",
          text: "حماية main على GitHub تمنع الدفع المباشر وتشترط مراجعة. هذا ليس تعقيدًا إداريًا: هو ما يجعل التاريخ صالحًا دائمًا ويجعل المراجعة ممكنة."
        },
        {
          kind: "tip",
          text: "الفرع الذي يعيش أسابيع يصبح دمجًا مؤلمًا. المهمة الصغيرة المدمجة يوميًا أرحم من المهمة الكبيرة المدمجة مرة في الشهر."
        }
      ],
      example: {
        code: "git switch main\ngit pull\ngit switch -c fix-tax\ngit fetch origin\ngit rebase origin/main\ngit push -u origin fix-tax",
        note: "هذا هو الدور الكامل: ابدأ من آخر main، اعمل في فرع، حدّث فوق الجديد، ثم ادفع واطلب الدمج.",
        output: "Successfully rebased and updated refs/heads/fix-tax."
      },
      exercise: {
        task: "لماذا لا تستخدم rebase على فرع يعمل عليه زميلك؟",
        answer: "لأن rebase يعيد كتابة الالتزامات بمعرّفات جديدة، فيصبح تاريخ زميلك مختلفًا عن البعيد ويتعارض عمله. استخدم merge أو revert في التاريخ المشترك."
      }
    }
  ],
  cheatsheet: [
    {
      group: {
        ar: "الأساسيات",
        en: "Basics"
      },
      items: [
        {
          code: "git init",
          note: {
            ar: "بدء مستودع",
            en: "Start a repository"
          }
        },
        {
          code: "git status",
          note: {
            ar: "ما الذي تغيّر الآن",
            en: "What changed right now"
          }
        },
        {
          code: "git add -A",
          note: {
            ar: "تجهيز كل التغييرات",
            en: "Stage every change"
          }
        },
        {
          code: "git commit -m \"...\"",
          note: {
            ar: "تثبيت صورة من العمل",
            en: "Record a snapshot"
          }
        },
        {
          code: "git log --oneline",
          note: {
            ar: "التاريخ سطرًا لكل التزام",
            en: "History, one line each"
          }
        }
      ]
    },
    {
      group: {
        ar: "الفروع",
        en: "Branches"
      },
      items: [
        {
          code: "git switch -c name",
          note: {
            ar: "فرع جديد والانتقال إليه",
            en: "New branch and switch to it"
          }
        },
        {
          code: "git switch main",
          note: {
            ar: "العودة إلى main",
            en: "Back to main"
          }
        },
        {
          code: "git branch -d name",
          note: {
            ar: "حذف فرع دُمج",
            en: "Delete a merged branch"
          }
        }
      ]
    },
    {
      group: {
        ar: "الدمج",
        en: "Merging"
      },
      items: [
        {
          code: "git merge name",
          note: {
            ar: "دمج فرع في الحالي",
            en: "Merge a branch into this one"
          }
        },
        {
          code: "git merge --abort",
          note: {
            ar: "إلغاء دمج متعثر",
            en: "Abort a merge"
          }
        },
        {
          code: "<<<<<<< / >>>>>>>",
          note: {
            ar: "علامات التعارض تحذف بعد الحسم",
            en: "Conflict markers, removed after you decide"
          }
        }
      ]
    },
    {
      group: {
        ar: "البعيد",
        en: "Remotes"
      },
      items: [
        {
          code: "git remote add origin URL",
          note: {
            ar: "ربط المستودع البعيد",
            en: "Link the remote"
          }
        },
        {
          code: "git push -u origin main",
          note: {
            ar: "أول دفع مع الربط",
            en: "First push with tracking"
          }
        },
        {
          code: "git fetch",
          note: {
            ar: "تنزيل بلا دمج",
            en: "Download without merging"
          }
        },
        {
          code: "git pull --rebase",
          note: {
            ar: "سحب فوق عملك",
            en: "Pull and replay your work"
          }
        }
      ]
    },
    {
      group: {
        ar: "التراجع",
        en: "Undo"
      },
      items: [
        {
          code: "git restore file",
          note: {
            ar: "إلغاء تعديل غير ملتزم",
            en: "Discard uncommitted changes"
          }
        },
        {
          code: "git revert sha",
          note: {
            ar: "عكس التزام بأمان",
            en: "Safely undo a commit"
          }
        },
        {
          code: "git reset --soft HEAD~1",
          note: {
            ar: "فكّ آخر التزام مع الإبقاء على تغييراته",
            en: "Undo the last commit, keep the changes"
          }
        },
        {
          code: "git reflog",
          note: {
            ar: "شبكة الأمان الأخيرة",
            en: "The last safety net"
          }
        },
        {
          code: "git stash / git stash pop",
          note: {
            ar: "حفظ عمل مؤقت ثم إعادته",
            en: "Park work, then bring it back"
          }
        }
      ]
    },
    {
      group: {
        ar: "الفريق",
        en: "Team"
      },
      items: [
        {
          code: "git fetch && git rebase origin/main",
          note: {
            ar: "تحديث فرعك فوق الجديد",
            en: "Replay your branch on the latest"
          }
        },
        {
          code: ".gitignore",
          note: {
            ar: "ما لا يدخل التاريخ",
            en: "What never enters history"
          }
        },
        {
          code: "git tag -a v1.0.0 -m \"...\"",
          note: {
            ar: "وسم إصدار",
            en: "Tag a release"
          }
        }
      ]
    }
  ]
};

export default git;
