/**
 * Adds the Static Edition i18n keys to every locale file.
 * Existing keys are never overwritten. Keys are flat "a.b.c" strings,
 * matching the existing locale format and key-parity test.
 */
const fs = require('fs');
const path = require('path');

const DIR = 'D:/bayan/bayan/src/i18n/locales';

const EN = {
  // navigation additions (books/categories)
  'nav.books': 'Books',
  'nav.categories': 'Categories',

  // feed additions
  'feed.count': '{count} items',
  'feed.loadMore': 'Load more',
  'feed.end': "You've reached the end",
  'feed.emptyTitle': 'No published content yet',
  'feed.emptyDesc': 'New articles, novels and posts will appear here once they are published.',
  'feed.emptyCategoryTitle': 'No content in "{category}" yet',
  'feed.emptyCategoryDesc': 'Try another category or browse everything.',
  'feed.by': 'by',

  // categories filter
  'categories.label': 'Categories',
  'categories.all': 'All',

  // content states / errors
  'error.loadTitle': 'Could not load content',
  'error.loadDesc': 'Something went wrong while reading content. Check your connection and try again.',
  'error.offlineTitle': 'You are offline',
  'error.offlineDesc': 'We could not reach the content service. Previously viewed pages remain available offline.',
  'error.permissionTitle': 'Content is not available',
  'error.permissionDesc': 'The content service refused access for this request.',
  'error.notFoundTitle': 'Content not found',
  'error.notFoundDesc': 'This content may have been removed or the link is incorrect.',
  'error.invalidIdTitle': 'Invalid link',
  'error.invalidIdDesc': 'The content address in the link is not valid.',

  // offline / cache honesty
  'offline.cachedNotice': 'Showing cached copy — last updated {time}',
  'offline.backOnline': 'Back online',
  'reading.lastUpdated': 'Last updated {time}',
  'reading.related': 'Related content',
  'reading.backToFeed': 'Back to content',
  'reading.categories': 'Categories',

  // SEO
  'seo.siteName': 'Bayan Space',
  'seo.homeTitle': 'Bayan Space — Articles, Novels & Posts',
  'seo.home': 'Read articles, novels, posts, free books and knowledge challenges on Bayan Space.',
  'seo.homeDesc': 'Read articles, novels, posts, free books and knowledge challenges on Bayan Space.',
  'seo.postsDesc': 'Browse published posts on Bayan Space.',
  'seo.articlesDesc': 'Read published articles on Bayan Space.',
  'seo.novelsDesc': 'Read published novels on Bayan Space.',
  'seo.categoryDesc': 'Read {category} content on Bayan Space.',
  'seo.booksTitle': 'Books — Bayan Space',
  'seo.booksDesc': 'Browse the curated free-books catalogue on Bayan Space.',
  'seo.examsTitle': 'Knowledge Challenges — Bayan Space',
  'seo.examsDesc': 'Play self-graded knowledge quizzes on Bayan Space.',
  'seo.settingsTitle': 'Settings — Bayan Space',
  'seo.settingsDesc': 'Appearance and language settings.',

  // settings additions (static edition)
  'settings.theme.light': 'Light',
  'settings.theme.dark': 'Dark',
  'settings.theme.system': 'System',
  'settings.theme.switch': 'Switch theme',
  'settings.appearance': 'Appearance',
  'settings.language': 'Language',
  'settings.localNote': 'Settings are saved on this device only.',
  'settings.resetAll': 'Reset all settings',

  // exams (static self-graded)
  'exams.intro': 'Test your knowledge with self-graded quizzes. Choose a quiz to begin.',
  'exams.question': 'Question {n} of {total}',
  'exams.next': 'Next',
  'exams.previous': 'Previous',
  'exams.finish': 'Show result',
  'exams.restart': 'Try again',
  'exams.correct': 'Correct',
  'exams.wrong': 'Incorrect',
  'exams.yourScore': 'Your score: {correct} / {total}',
  'exams.pickOne': 'Choose an answer',
  'exams.questionsCount': '{count} questions',
};

const AR = {
  'nav.books': 'الكتب',
  'nav.categories': 'التصنيفات',

  'feed.count': '{count} عنصر',
  'feed.loadMore': 'تحميل المزيد',
  'feed.end': 'وصلت إلى نهاية المحتوى',
  'feed.emptyTitle': 'لا يوجد محتوى منشور بعد',
  'feed.emptyDesc': 'ستظهر هنا المقالات والروايات والمنشورات الجديدة عند نشرها.',
  'feed.emptyCategoryTitle': 'لا يوجد محتوى في "{category}" بعد',
  'feed.emptyCategoryDesc': 'جرّب تصنيفًا آخر أو تصفح كل المحتوى.',
  'feed.by': 'بقلم',

  'categories.label': 'التصنيفات',
  'categories.all': 'الكل',

  'error.loadTitle': 'تعذر تحميل المحتوى',
  'error.loadDesc': 'حدث خطأ أثناء قراءة المحتوى. تحقّق من اتصالك وأعد المحاولة.',
  'error.offlineTitle': 'أنت غير متصل بالإنترنت',
  'error.offlineDesc': 'تعذر الوصول إلى خدمة المحتوى. الصفحات التي زرتها سابقًا تبقى متاحة بدون اتصال.',
  'error.permissionTitle': 'المحتوى غير متاح',
  'error.permissionDesc': 'رفضت خدمة المحتوى الوصول لهذا الطلب.',
  'error.notFoundTitle': 'المحتوى غير موجود',
  'error.notFoundDesc': 'ربما أُزيل هذا المحتوى أو أن الرابط غير صحيح.',
  'error.invalidIdTitle': 'رابط غير صالح',
  'error.invalidIdDesc': 'عنوان المحتوى في الرابط غير صالح.',

  'offline.cachedNotice': 'تُعرض نسخة محفوظة — آخر تحديث {time}',
  'offline.backOnline': 'عاد الاتصال',
  'reading.lastUpdated': 'آخر تحديث {time}',
  'reading.related': 'محتوى ذو صلة',
  'reading.backToFeed': 'العودة إلى المحتوى',
  'reading.categories': 'التصنيفات',

  'seo.siteName': 'Bayan Space',
  'seo.homeTitle': 'Bayan Space — مقالات وروايات ومنشورات',
  'seo.home': 'اقرأ المقالات والروايات والمنشورات والكتب المجانية وتحديات المعرفة على Bayan Space.',
  'seo.homeDesc': 'اقرأ المقالات والروايات والمنشورات والكتب المجانية وتحديات المعرفة على Bayan Space.',
  'seo.postsDesc': 'تصفح المنشورات المنشورة على Bayan Space.',
  'seo.articlesDesc': 'اقرأ المقالات المنشورة على Bayan Space.',
  'seo.novelsDesc': 'اقرأ الروايات المنشورة على Bayan Space.',
  'seo.categoryDesc': 'اقرأ محتوى {category} على Bayan Space.',
  'seo.booksTitle': 'الكتب — Bayan Space',
  'seo.booksDesc': 'تصفح فهرس الكتب المجانية المختارة على Bayan Space.',
  'seo.examsTitle': 'تحديات المعرفة — Bayan Space',
  'seo.examsDesc': 'العب اختبارات معرفية بتصحيح ذاتي على Bayan Space.',
  'seo.settingsTitle': 'الإعدادات — Bayan Space',
  'seo.settingsDesc': 'إعدادات المظهر واللغة.',

  'settings.theme.light': 'فاتح',
  'settings.theme.dark': 'داكن',
  'settings.theme.system': 'النظام',
  'settings.theme.switch': 'تبديل المظهر',
  'settings.appearance': 'المظهر',
  'settings.language': 'اللغة',
  'settings.localNote': 'تُحفظ الإعدادات على هذا الجهاز فقط.',
  'settings.resetAll': 'إعادة تعيين كل الإعدادات',

  'exams.intro': 'اختبر معلوماتك باختبارات بتصحيح ذاتي. اختر اختبارًا للبدء.',
  'exams.question': 'السؤال {n} من {total}',
  'exams.next': 'التالي',
  'exams.previous': 'السابق',
  'exams.finish': 'عرض النتيجة',
  'exams.restart': 'حاول مجددًا',
  'exams.correct': 'إجابة صحيحة',
  'exams.wrong': 'إجابة خاطئة',
  'exams.yourScore': 'نتيجتك: {correct} / {total}',
  'exams.pickOne': 'اختر إجابة',
  'exams.questionsCount': '{count} سؤالًا',
};

const FALLBACK_BASE = {};

const escapeStr = (s) => s.replace(/\\/g, '\\\\').replace(/"/g, '\\"');

function patchLocale(file, dict) {
  const p = path.join(DIR, file);
  let src = fs.readFileSync(p, 'utf8');
  const toAdd = [];
  for (const [k, v] of Object.entries(dict)) {
    if (!src.includes(`"${k}"`)) toAdd.push([k, v]);
  }
  if (!toAdd.length) {
    console.log(file, 'no new keys');
    return;
  }
  const block =
    '\n  // ---------- Static Edition additions ----------\n' +
    toAdd.map(([k, v]) => `  "${k}": "${escapeStr(v)}",`).join('\n') +
    '\n';
  // insert before the closing `};` of the object (last occurrence of "\n};")
  const idx = src.lastIndexOf('\n};');
  if (idx === -1) throw new Error('cannot find closing of ' + file);
  src = src.slice(0, idx) + block + src.slice(idx);
  fs.writeFileSync(p, src, 'utf8');
  console.log(file, 'added', toAdd.length, 'keys');
}

for (const lang of ['en', 'ar', 'de', 'es', 'fr', 'ja', 'pt', 'ru', 'tr', 'zh']) {
  patchLocale(lang + '.js', lang === 'ar' ? AR : lang === 'en' ? EN : EN);
}
