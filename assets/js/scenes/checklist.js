Deck.scenes.checklist = S => {
  const { h, pop, draw, TICK, CROSS, BANG, esc } = Deck, d = S.data, tl = S.tl;
  const items = (d.items || []).slice(0, 6), n = items.length;
  const list = h('div', 'ck-list'); list.dataset.fit = '46-32'; S.stage.append(list);
  const COL = { ok: ['#0B7A45', '#DDF5E8', 'Doğru', TICK], warn: ['#8A5A00', '#FFEFC2', 'Bak', BANG], fix: ['#C7332A', '#FFE0DC', 'Düzelt', CROSS] };
  const rows = items.map(it => {
    const c = COL[it.state] || COL.ok;
    const r = h('div', 'ck-row', `<span class="ck-box">${c[3]}</span><span class="tx"></span><span class="ck-tag">${esc(it.tag || c[2])}</span>`);
    r.querySelector('.tx').innerHTML = esc(it.text) + (it.note ? `<small>${esc(it.note)}</small>` : '');
    r.dataset.s = it.state || 'ok'; list.append(r); return { r, c, box: r.querySelector('.ck-box'), tag: r.querySelector('.ck-tag') };
  });
  pop(tl, rows.map(x => x.r), 0.1, { stagger: 0.14, y: 30 });
  const chunk = Math.ceil(n / Math.min(3, Math.max(1, n))), beats = Math.ceil(n / chunk);
  for (let k = 0; k < beats; k++) {
    S.beat(k + 1);
    rows.slice(k * chunk, (k + 1) * chunk).forEach((x, j) => {
      const at = 'b' + (k + 1) + '+=' + (0.15 + j * 0.8);
      tl.to(x.box, { backgroundColor: x.c[0], borderColor: x.c[0], duration: 0.25 }, at);
      tl.to(x.box.firstChild, { opacity: 1, duration: 0.01 }, at);
      draw(tl, [x.box.firstChild], at + '+=0.1', 0.35);
      tl.to(x.r, { backgroundColor: x.c[1], duration: 0.3 }, at + '+=0.2');
      tl.fromTo(x.tag, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.35, ease: 'back.out(1.6)' }, at + '+=0.35');
    });
  }
};
