import puppeteer from 'puppeteer';
const browser = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', args:['--no-sandbox','--disable-dev-shm-usage']});

// 1. the new chapter at 1440
let page = await browser.newPage();
await page.setViewport({width:1440, height:1000});
await page.goto('https://bypen.vercel.app/learn/javascript/async', {waitUntil:'networkidle2', timeout:60000});
const h1 = await page.$eval('h1', el => el.textContent).catch(()=>null);
const bodyText = await page.evaluate(() => document.body.innerText);
console.log('H1:', JSON.stringify(h1));
console.log('has async title:', bodyText.includes('غير المتزامن'));
console.log('has promise text:', bodyText.includes('الوعد (Promise)'));
console.log('has tip:', bodyText.includes('Promise.all بدل سلسلة await'));
console.log('has example code:', bodyText.includes('السطر بعد الاستدعاء لم ينتظر'));
console.log('has exercise:', bodyText.includes('اكتب دالة async تجلب قائمة مقالات'));
console.log('chapter counter:', (bodyText.match(/فصل[^\n]{0,30}/g)||[]).slice(0,3));
await page.screenshot({path:'/downloads/async-1440.png', fullPage:true});

// run the new example and read the preview
const runBtn = await page.$('.chapter__run');
if (runBtn) { await runBtn.click(); await new Promise(r=>setTimeout(r,1200)); }
const frames = page.frames();
let out = null;
for (const f of frames) { try { const t = await f.$eval('#out', el=>el.textContent); if (t) out = t; } catch {} }
console.log('async example preview output:', JSON.stringify(out));
await page.screenshot({path:'/downloads/async-example-run.png', fullPage:true});
await page.close();

// 2. the fixed events example
page = await browser.newPage();
await page.setViewport({width:1440, height:1000});
await page.goto('https://bypen.vercel.app/learn/javascript/events', {waitUntil:'networkidle2', timeout:60000});
const evText = await page.evaluate(() => document.body.innerText);
console.log('events body has createElement:', evText.includes('createElement("button")'));
const btn = await page.$('.chapter__run');
if (btn) { await btn.click(); await new Promise(r=>setTimeout(r,1200)); }
let evOut = null, clicked = null;
for (const f of page.frames()) {
  try {
    const b = await f.$('button');
    if (b) { await b.click(); await b.click(); evOut = await f.$eval('#out', el=>el.textContent); clicked = true; }
  } catch {}
}
console.log('events example after 2 clicks:', JSON.stringify(evOut), 'clicked:', clicked);
await page.screenshot({path:'/downloads/events-example-run.png', fullPage:true});
await page.close();

// 3. track page lists 12 chapters and links the new one
page = await browser.newPage();
await page.setViewport({width:1440, height:1200});
await page.goto('https://bypen.vercel.app/learn/javascript', {waitUntil:'networkidle2', timeout:60000});
const trackText = await page.evaluate(() => document.body.innerText);
console.log('track says twelve:', trackText.includes('اثنا عشر فصلًا'));
const hrefs = await page.$$eval('a[href*="/learn/javascript/"]', as => as.map(a=>a.getAttribute('href')));
console.log('chapter links:', hrefs.length, hrefs.includes('/learn/javascript/async'));
await page.screenshot({path:'/downloads/track-javascript.png', fullPage:true});
await page.close();

// 4. mobile width
page = await browser.newPage();
await page.setViewport({width:390, height:844});
await page.goto('https://bypen.vercel.app/learn/javascript/async', {waitUntil:'networkidle2', timeout:60000});
await page.screenshot({path:'/downloads/async-390.png', fullPage:true});
await page.close();
await browser.close();
