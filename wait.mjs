import puppeteer from 'puppeteer';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', args:['--no-sandbox','--disable-dev-shm-usage']});
const p = await b.newPage();
for (let i=0;i<12;i++){
  await p.goto('https://bypen.vercel.app/learn', {waitUntil:'domcontentloaded', timeout:30000});
  const t = await p.evaluate(()=>document.body.innerText);
  const has = ['Excel','Git','SQL','الأمن الرقمي'].map(n=>t.includes(n));
  console.log('try',i,JSON.stringify(has));
  if (has.every(Boolean)) break;
  await new Promise(r=>setTimeout(r,12000));
}
await b.close();
