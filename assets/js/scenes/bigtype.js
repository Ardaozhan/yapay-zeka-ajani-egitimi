Deck.scenes.bigtype = S => {
  const { h, words, typed, pop, fade, clamp, esc } = Deck, d = S.data, tl = S.tl, r = S.root, A = S.A;
  const hero = h('div', 'hero'); const L = S.def.title.replace(/\*/g, '').length;
  hero.style.fontSize = (L <= 40 ? 116 : L <= 62 ? 104 : 92) + 'px'; hero.style.height = (d.demo ? 340 : d.tiles ? 500 : 760) + 'px'; hero.dataset.fit = '116-64';
  const ws = words(hero, S.def.title);
  r.append(hero);
  tl.fromTo(ws, { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.11 }, 0.15);
  const hl = ws.filter(w => w.classList.contains('hl'));
  if (hl.length) tl.fromTo(hl, { scale: 1 }, { scale: 1.06, duration: 0.25, yoyo: true, repeat: 1, ease: 'power1.inOut', stagger: 0.12 }, '>-0.1');
  if (d.tiles) {
    const row = h('div', 'bt-tiles'); r.append(row);
    const COL = ['#FFC531', '#46D39A', '#5CB8FF'];
    const tiles = d.tiles.map((t, i) => { const e = h('div', 'bt-tile', `<b>${esc(t[0])}</b><span>${esc(t[1])}</span>`); e.style.background = COL[i % 3]; row.append(e); return e; });
    tl.fromTo(tiles, { opacity: 0, y: 120, rotation: (i) => [-5, 3, -3][i], scale: 0.8 }, { opacity: 1, y: 0, rotation: 0, scale: 1, duration: 0.7, ease: 'back.out(1.7)', stagger: 0.5 }, '>+=0.2');
  }
  if (!d.demo) return;
  const D = d.demo, steps = D.steps.slice(0, 2);
  const panel = h('div', 'bt-demo');
  const intro = h('div', 'bt-intro', esc(D.intro || '')), outro = h('div', 'bt-intro', esc(D.outro || ''));
  outro.style.opacity = 0;
  const line = h('div', 'bt-line'); line.append(h('span', 'pre', esc(D.prefix)));
  const gaps = steps.map(s => { const g = h('span', 'gap'); const w = s.options[s.pick].w; g.innerHTML = `<span>${esc(w)}</span>`; line.append(document.createTextNode(' '), g); return g; });
  const opts = h('div', 'bt-opts');
  const groups = steps.map(s => {
    const g = h('div', 'bt-grp');
    s.options.forEach((o, i) => { const el = h('div', 'bt-opt', `<b>${esc(o.w)}</b><div class="tr"><i></i></div><div class="pc"><span>olasılık</span><span>%${o.p}</span></div>`); g.append(el); });
    opts.append(g); return g;
  });
  panel.append(intro, outro, line, opts); r.append(panel);
  panel.style.opacity = 0; groups.forEach(g => (g.style.opacity = 0)); gaps.forEach((g, i) => i && (g.style.opacity = 0));
  groups.forEach((g, i) => { g.style.top = (176 + i * 186) + 'px'; g.style.height = '166px'; });
  const showGroup = (g, s, at) => {
    tl.set(g, { opacity: 1 }, at);
    tl.fromTo([...g.children], { opacity: 0, scale: 0.5, y: 60 }, { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: 'back.out(2)', stagger: 0.13 }, at);
    [...g.children].forEach((el, i) => tl.to(el.querySelector('i'), { scaleX: s.options[i].p / 100, duration: 0.9, ease: 'power3.out' }, at + '+=' + (0.5 + i * 0.15)));
  };
  S.beat(1);
  tl.fromTo(panel, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 'b1');
  typed(tl, line.querySelector('.pre'), 'b1+=0.4', 0.8, D.prefix);
  showGroup(groups[0], steps[0], 'b1+=1.1');
  const pick = (i, at) => {
    const s = steps[i], g = groups[i], win = g.children[s.pick];
    [...g.children].forEach((el, j) => { if (j !== s.pick) tl.to(el, { opacity: 0.3, duration: 0.3 }, at); });
    tl.to(win, { backgroundColor: A, borderColor: A, duration: 0.3 }, at);
    tl.to(win.querySelectorAll('b,.pc'), { color: '#fff', duration: 0.3 }, at);
    tl.to(win.querySelector('.tr'), { backgroundColor: 'rgba(255,255,255,.35)', duration: 0.3 }, at);
    tl.to(win.querySelector('i'), { backgroundColor: '#fff', duration: 0.3 }, at);
    const fl = h('div', 'bt-fly'); fl.textContent = s.options[s.pick].w; panel.append(fl); tl.set(fl, { opacity: 0 }, 0);
    const pos = el => { const pr = panel.getBoundingClientRect(), q = el.getBoundingClientRect(), k = pr.width / 1728; return { x: (q.left - pr.left) / k, y: (q.top - pr.top) / k }; };
    tl.fromTo(fl, { opacity: 1, scale: 0.72, x: () => pos(win.querySelector('b')).x, y: () => pos(win.querySelector('b')).y },
      { opacity: 1, scale: 1, x: () => pos(gaps[i].firstChild).x, y: () => pos(gaps[i].firstChild).y, duration: 0.75, ease: 'power2.in', immediateRender: false }, at + '+=0.35');
    tl.fromTo(gaps[i].firstChild, { opacity: 0 }, { opacity: 1, duration: 0.01, immediateRender: false }, at + '+=1.1');
    tl.to(fl, { opacity: 0, duration: 0.01 }, at + '+=1.1');
    tl.fromTo(gaps[i], { y: 0 }, { y: 8, duration: 0.12, yoyo: true, repeat: 1, ease: 'power1.out', immediateRender: false }, at + '+=1.1');
  };
  S.beat(2);
  pick(0, 'b2');
  if (steps[1]) { tl.to(gaps[1], { opacity: 1, duration: 0.3 }, 'b2+=1.9'); showGroup(groups[1], steps[1], 'b2+=2.0'); }
  else { tl.to(intro, { opacity: 0, duration: 0.3 }, 'b2+=1.9'); tl.to(outro, { opacity: 1, duration: 0.4 }, 'b2+=2.0'); return; }
  S.beat(3);
  pick(1, 'b3');
  tl.to(intro, { opacity: 0, duration: 0.3 }, 'b3+=1.6'); tl.to(outro, { opacity: 1, duration: 0.4 }, 'b3+=1.8');
};
Deck.scenes.bigtype.nohead = true;
