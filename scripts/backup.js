// نسخة محلية من محتوى Firebase، لصاحب الموقع أو لأي فحص.
// التشغيل: npm run backup
const fs = require("fs");
const path = require("path");

const DB = "https://tiaralamal-default-rtdb.firebaseio.com";

(async () => {
  const response = await fetch(`${DB}/.json`);
  if (!response.ok) {
    console.error(`backup: فشل الاتصال (${response.status})`);
    process.exit(1);
  }
  const data = await response.json();
  const dir = path.join(__dirname, "..", "backups");
  fs.mkdirSync(dir, { recursive: true });
  const day = new Date().toISOString().slice(0, 10);
  const file = path.join(dir, `rtdb-${day}.json`);
  fs.writeFileSync(file, JSON.stringify(data));
  fs.writeFileSync(path.join(dir, "latest.json"), JSON.stringify(data));
  console.log(`backup: ${file} (${Math.round(JSON.stringify(data).length / 1024)}KB)`);
})();
