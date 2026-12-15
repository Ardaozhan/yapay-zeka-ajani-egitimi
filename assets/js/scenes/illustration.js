Deck.scenes.illustration = S => {
  const { h, esc, typed, pop, clamp, TICK, draw } = Deck, d = S.data, tl = S.tl, A = S.A;
  const NS = 'http://www.w3.org/2000/svg';
  const panels = (d.panels || []).slice(0, 4), n = panels.length, gap = 70, pw = (1728 - (n - 1) * gap) / n;
  const COLS = ['#FFC531', '#46D39A', '#5CB8FF', '#FF7AA8'];
  const person = () => `<svg class="il-per" viewBox="0 0 240 300"><rect x="36" y="168" width="168" height="140" rx="24" fill="${A}"/><rect x="104" y="140" width="32" height="40" fill="#E9A07C"/><circle cx="120" cy="104" r="60" fill="#F4B393"/><path d="M58 100C52 34 190 26 182 100C168 72 96 64 58 100Z" fill="#2B2D42"/><circle cx="98" cy="108" r="6" fill="#15162B"/><circle cx="142" cy="108" r="6" fill="#15162B"/><path d="M100 130q20 18 40 0" fill="none" stroke="#15162B" stroke-width="6" stroke-linecap="round"/></svg>`;
  const els = panels.map((p, i) => {
    const el = h('div', 'il-panel'); el.style.left = i * (pw + gap) + 'px'; el.style.width = pw + 'px';
    const art = h('div', 'il-art'); el.append(art);
    const cap = h('div', 'il-cap'); cap.textContent = p.caption; el.append(cap);
    const L = p.lines || []; const parts = { typ: null, ticks: [] };
    if (p.kind === 'idea') {
      const say = h('div', 'il-say'); say.dataset.fit = '38-30'; say.style.height = '215px'; say.style.minHeight = '0'; say.textContent = L[0]; art.append(say, h('i', 'il-tail'), h('div', '', person())); art.lastChild.style.cssText = 'position:absolute;left:0;right:0;bottom:0;height:300px'; parts.typ = say;
    } else if (p.kind === 'program') {
      const wrap = h('div'); wrap.style.cssText = 'position:absolute;left:0;right:0;top:34px'; wrap.dataset.fit = '36-30';
      L.forEach((l, j) => { const [t, x] = l.split('|'); const r = h('div', 'il-row', `<b style="background:${COLS[j % 4]}"></b><span></span>`); r.firstChild.textContent = t; r.lastChild.textContent = x; wrap.append(r); });
      art.append(wrap); parts.rows = [...wrap.children];
    } else if (p.kind === 'tasks') {
      const wrap = h('div'); wrap.style.cssText = 'position:absolute;left:0;right:0;top:34px';
      L.forEach((l, j) => { const [a, b] = l.split('|'); const r = h('div', 'il-task', `<span class="bx">${TICK}</span><span><b></b><small></small></span>`); r.querySelector('b').textContent = a; r.querySelector('small').textContent = b; wrap.append(r); parts.ticks.push(r.querySelector('.bx')); });
      art.append(wrap); parts.rows = [...wrap.children];
    } else {
      const ph = h('div', 'il-phone', `<div class="il-scr"><div class="il-msg"><strong></strong><span></span></div></div>`);
      if (p.pic) ph.querySelector('.il-msg').insertAdjacentHTML('afterbegin', '<svg class="il-pic" viewBox="0 0 200 100"><rect width="200" height="100" fill="#9ED8FF"/><circle cx="150" cy="30" r="16" fill="#FFC531"/><path d="M0 100V70l50-34 44 38 36-26 70 52z" fill="#46D39A"/></svg>'); ph.querySelector('strong').textContent = L[0]; ph.querySelector('.il-msg span').textContent = L[1] || ''; art.append(ph); parts.msg = ph.querySelector('.il-msg');
    }
    S.stage.append(el); return { el, p, parts };
  });
  const arrows = [];
  for (let i = 0; i < n - 1; i++) {
    const a = document.createElementNS(NS, 'svg'); a.setAttribute('class', 'il-arrow'); a.setAttribute('viewBox', '0 0 60 60'); a.innerHTML = '<path pathLength="1" d="M8 30h42M36 16l14 14-14 14"/>';
    a.style.left = (i * (pw + gap) + pw + (gap - 60) / 2) + 'px'; S.stage.append(a); arrows.push(a);
  }
  arrows.forEach(a => tl.set(a.firstChild, { strokeDashoffset: 1 }, 0));
  els.forEach((x, i) => {
    const at = i === 0 ? 0.1 : 'b' + i;
    if (i > 0) S.beat(i);
    const pa = i === 0 ? 0.1 : 'b' + i + '+=0.45';
    if (i > 0) tl.to(arrows[i - 1].firstChild, { strokeDashoffset: 0, duration: 0.4, ease: 'power2.out' }, 'b' + i);
    tl.fromTo(x.el, { opacity: 0, y: 60, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.4)' }, pa);
    if (x.parts.typ) typed(tl, x.parts.typ, (i === 0 ? 0.7 : 'b' + i + '+=1.0'), clamp(x.p.lines[0].length / 24, 0.8, 1.8), x.p.lines[0]);
    if (x.parts.rows) tl.fromTo(x.parts.rows, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.4, stagger: 0.25, ease: 'power2.out' }, (i === 0 ? 0.7 : 'b' + i + '+=0.8'));
    if (x.parts.ticks.length) x.parts.ticks.forEach((bx, j) => { tl.to(bx, { backgroundColor: A, borderColor: A, duration: 0.2 }, 'b' + i + '+=' + (1.6 + j * 0.3)); tl.to(bx.firstChild, { opacity: 1, duration: 0.01 }, 'b' + i + '+=' + (1.6 + j * 0.3)); draw(tl, [bx.firstChild], 'b' + i + '+=' + (1.6 + j * 0.3), 0.3); });
    if (x.parts.msg) tl.fromTo(x.parts.msg, { opacity: 0, y: 30, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.6)' }, 'b' + i + '+=0.9');
  });
};
