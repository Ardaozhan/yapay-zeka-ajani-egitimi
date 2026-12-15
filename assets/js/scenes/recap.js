Deck.scenes.recap = S => {
  const { h, words, typed, pop, esc } = Deck, d = S.data, tl = S.tl, r = S.root;
  const hd = h('div', 'rc-h', esc(S.def.title)); r.append(hd);
  const BG = ['var(--a)', 'var(--yel)', 'var(--mint)'], FG = ['#fff', '#15162B', '#15162B'];
  const rows = (d.points || []).slice(0, 3).map((p, i) => {
    const el = h('div', 'rc-row', `<b style="background:${BG[i]};color:${FG[i]}">${i + 1}</b><span class="tx"></span>`); el.style.top = (176 + i * 204) + 'px';
    const tx = el.querySelector('.tx'); tx.textContent = p; tx.dataset.fit = '58-38'; tx.style.cssText = 'flex:1;height:150px;display:flex;align-items:center'; r.append(el); return el;
  });
  const nx = h('div', 'rc-next', (window.DECK.slides[0].data.day === 3 ? '<small>İlk adım</small><span></span>' : '<small>Yarın</small><span></span>')); nx.lastChild.textContent = d.next; nx.lastChild.dataset.fit = '56-38'; nx.lastChild.style.cssText = 'flex:1;height:150px;display:flex;align-items:center'; r.append(nx);
  tl.fromTo(hd, { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 0.05);
  const at = ['0.5', 'b1', 'b2'];
  rows.forEach((el, i) => { if (i > 0) S.beat(i); tl.fromTo(el, { opacity: 0, x: -80 }, { opacity: 1, x: 0, duration: 0.55, ease: 'power3.out' }, i === 0 ? 0.5 : 'b' + i); });
  S.beat(rows.length);
  tl.fromTo(nx, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.4)' }, 'b' + rows.length);
};
Deck.scenes.recap.nohead = true;
