const fs = require('fs');
for (const l of ['en', 'ar', 'de', 'es', 'fr', 'ja', 'pt', 'ru', 'tr', 'zh']) {
  const s = fs.readFileSync('D:/bayan/bayan/src/i18n/locales/' + l + '.js', 'utf8');
  const keys = [...s.matchAll(/^\s*"([^"]+)"\s*:/gm)].map((m) => m[1]);
  const dup = keys.filter((k, i) => keys.indexOf(k) !== i);
  console.log(l, 'keys', keys.length, 'dups', [...new Set(dup)].join(','));
}
