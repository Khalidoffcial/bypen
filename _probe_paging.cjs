const u = 'https://tiaralamal-default-rtdb.firebaseio.com';
(async () => {
  for (const c of ['articles', 'novels', 'posts']) {
    const all = await (await fetch(`${u}/${c}.json?orderBy=%22%24key%22`)).json();
    const keys = Object.keys(all).sort();
    console.log(c, 'total keys', keys.length, 'first', keys[0], 'last', keys[keys.length - 1]);
    // paginate by key windows of 20 from the end
    let end = null, pages = 0, seq = [];
    while (pages < 3) {
      const q = end
        ? `${u}/${c}.json?orderBy=%22%24key%22&endAt=${JSON.stringify(end)}&limitToLast=20`
        : `${u}/${c}.json?orderBy=%22%24key%22&limitToLast=20`;
      const r = await q2(q);
      const ks = Object.keys(r).sort();
      seq.push(...ks);
      pages++;
      if (ks.length < 20) break;
      end = ks[0];
      if (pages >= 3) break;
    }
    console.log('  window keys fetched', seq.length, 'first', seq[0], 'last', seq[seq.length - 1]);
    const ts = seq.map(k => Number(all[k].timestamp || 0));
    console.log('  ts first5', ts.slice(0, 5), 'ts last5', ts.slice(-5));
  }
})();
async function q2(url) { const r = await fetch(url); return r.json(); }
