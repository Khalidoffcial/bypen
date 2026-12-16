const u = 'https://tiaralamal-default-rtdb.firebaseio.com';
(async () => {
  for (const c of ['articles', 'novels', 'posts']) {
    const idx = await (await fetch(`${u}/${c}.json?shallow=true`)).json();
    const keys = Object.keys(idx);
    const legacy = keys.filter(k => !/\d{10,}$/.test(k));
    console.log(c, 'total', keys.length, 'legacy(no ts suffix)', legacy.length, legacy.slice(0, 10));
  }
})();
