const fs = require('fs');
const en = fs.readFileSync('D:/bayan/bayan/src/i18n/locales/en.js', 'utf8');
const pick = (prefix) => {
  const re = new RegExp('"(' + prefix + '[^"]*)"\\s*:\\s*"([^"]*)"', 'g');
  let m; const out = [];
  while ((m = re.exec(en))) out.push(`${m[1]} = ${m[2]}`);
  return out.join('\n');
};
console.log(pick('exams\\.'));
console.log('----');
console.log(pick('books\\.(title|subtitle|publicDomain|access\\.|sourceLabel|empty|error|loading|quotaNote|readHere|readOnSource|openSource|unknownAuthor|filter\\.(language|author|yearFrom|access))'));
console.log('----');
console.log(pick('article\\.'));
console.log('----');
console.log(pick('post\\.'));
console.log('----');
console.log(pick('error\\.'));
console.log('----');
console.log(pick('nav\\.'));
