const u = 'https://tiaralamal-default-rtdb.firebaseio.com';
(async () => {
  for (const c of ['articles', 'novels', 'posts']) {
    const r = await fetch(`${u}/${c}.json`);
    const text = await r.text();
    const j = JSON.parse(text);
    const keys = Object.keys(j);
    const rows = Object.values(j);
    const noTitle = rows.filter(x => !x.title).length;
    const withImg = rows.filter(x => x.img).length;
    const withUserData = rows.filter(x => x.userData).length;
    const hidden = rows.filter(x => x.hidden).length;
    console.log(c, 'count', keys.length, 'bytes', text.length, 'avg', Math.round(text.length / keys.length));
    console.log('  keys sample first/last', keys.slice(0, 3), keys.slice(-3));
    console.log('  noTitle', noTitle, 'img', withImg, 'userData', withUserData, 'hidden', hidden);
  }
  // posts key ordering: is key order chronological?
  const p = await (await fetch(`${u}/posts.json`)).json();
  const pk = Object.keys(p);
  const tsByKey = pk.map(k => [k, Number(p[k].timestamp || 0)]);
  let asc = 0, desc = 0;
  for (let i = 1; i < tsByKey.length; i++) {
    if (tsByKey[i][1] >= tsByKey[i - 1][1]) asc++; else desc++;
  }
  console.log('posts key-order monotonic asc steps', asc, 'desc steps', desc);
  console.log('posts timestamps', tsByKey.map(x => x[1]).slice(0, 30).join(','));
  // check timestamp field on posts and pages of key-based query
  const q = await fetch(`${u}/posts.json?orderBy=%22%24key%22&limitToLast=5`).then(r => r.json());
  console.log('posts limitToLast=5 keys', Object.keys(q));
  const qa = await fetch(`${u}/articles.json?orderBy=%22%24key%22&limitToLast=5`).then(r => r.json());
  console.log('articles limitToLast=5 keys', Object.keys(qa));
  const qn = await fetch(`${u}/novels.json?orderBy=%22%24key%22&limitToLast=5`).then(r => r.json());
  console.log('novels limitToLast=5 keys', Object.keys(qn));
})();
