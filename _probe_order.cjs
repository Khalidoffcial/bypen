const u = 'https://tiaralamal-default-rtdb.firebaseio.com';
(async () => {
  for (const c of ['articles', 'novels', 'posts']) {
    const all = await (await fetch(`${u}/${c}.json?shallow=true`)).json();
    const keys = Object.keys(all);
    // check the timestamp suffix ordering vs numerical suffix pushed through firebase push (lexicographic key order)
    const sortedLex = [...keys].sort();
    const legacy = sortedLex.filter(k => !/\d{10,}$/.test(k));
    // where do legacy keys land in lexicographic order?
    const last50 = sortedLex.slice(-50);
    const legacyInLast = last50.filter(k => !/\d{10,}$/.test(k));
    console.log(c, 'total', keys.length, 'legacy', legacy.length, 'legacy in lexicographic tail50:', legacyInLast.length, legacyInLast.slice(0, 5));
  }
})();
