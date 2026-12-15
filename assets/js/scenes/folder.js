Deck.scenes.folder = S => {
  const { h, draw, TICK, PAGE, esc } = Deck, d = S.data, tl = S.tl, A = S.A;
  const fold = h('div', 'fo-fold', `<div class="fo-tab"></div><div class="fo-back"></div><div class="fo-paper" style="top:130px"><i></i><i></i><i></i></div><div class="fo-paper" style="top:110px;left:40px;width:440px"><i></i><i></i></div><div class="fo-front">${esc(d.folder)}</div>`);
  const cap = h('div', 'fo-cap', esc(d.caption || ''));
  const list = h('div', 'fo-files');
  const files = (d.files || []).slice(0, 5);
  const rows = files.map(f => {
    const r = h('div', 'fo-row', `<i class="fo-ck"></i>${PAGE}<span class="fo-nm">${esc(f.name)}</span>${f.state === 'new' ? '<span class="nw">yeni</span>' : ''}<span class="fo-nt">${esc(f.note || '')}</span><span class="fo-tk" style="opacity:0">${TICK}</span>`);
    r.style.boxSizing = 'content-box';
    list.append(r); return r;
  });
  rows.forEach(r => { const tk = r.querySelector('.fo-tk'); tk.style.cssText = 'opacity:0;width:1em;height:1em;display:block;padding:6px;font-size:50px;color:#fff;background:' + A + ';border-radius:8px;margin-left:12px;box-sizing:content-box'; });
  S.stage.append(fold, cap, list);
  const front = fold.querySelector('.fo-front'), papers = fold.querySelectorAll('.fo-paper');
  tl.set(fold, { transformPerspective: 900 }, 0);
  tl.fromTo(fold, { opacity: 0, y: 60, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.5)' }, 0.1);
  tl.fromTo(cap, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.7);
  let cur = null;
  if (d.cursor) { cur = Deck.cursor(S.stage, 900, 650); Deck.curShow(tl, cur, 0.9); Deck.curMove(tl, cur, 250, 340, 1.0, 1.0); }
  S.beat(1);
  const open = tl.labels.b1;
  if (cur) Deck.curClick(tl, cur, open + 0.05);
  tl.fromTo(papers, { y: 40 }, { y: -10, duration: 0.5, ease: 'power2.out', stagger: 0.08 }, 'b1');
  tl.fromTo(front, { rotationX: 0 }, { rotationX: -38, duration: 0.7, ease: 'power3.inOut', transformOrigin: '50% 100%' }, 'b1');
  rows.forEach((row, i) => {
    const page = row.querySelector('.page');
    // The flying sheet and its destination share the same outline. The row pitch
    // includes the two 3px borders and the 14px space between rows.
    const pitch = 116 + 6 + 14;
    const start = open + 0.32 + i * 0.23;
    const lift = 144 - i * 12;
    const y = 140 - pitch * i;
    const sheet = h('div', 'fo-flight', PAGE);
    sheet.style.cssText = 'position:absolute;left:631px;top:' + (46 + i * pitch) + 'px;font-size:56px;width:56px;height:70px;pointer-events:none';
    sheet.firstChild.style.display = 'block';
    S.stage.append(sheet);
    tl.fromTo(sheet, { opacity: 0, x: -399, rotation: -15 + i * 6, scale: 1.8 },
      { opacity: 1, duration: 0.12 }, start);
    tl.to(sheet, { x: 0, duration: 0.82, ease: 'sine.inOut' }, start);
    tl.fromTo(sheet, { y }, { y: y - lift, duration: 0.36, ease: 'power2.out' }, start);
    tl.to(sheet, { y: 0, duration: 0.46, ease: 'sine.inOut' }, start + 0.36);
    tl.to(sheet, { rotation: 12 + i * 3, duration: 0.43, ease: 'sine.inOut' }, start);
    tl.to(sheet, { rotation: 0, scale: 1, duration: 0.39, ease: 'power2.out' }, start + 0.43);
    tl.fromTo(row, { opacity: 0, x: 48 }, { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out' }, start + 0.47);
    tl.fromTo(page, { opacity: 0 }, { opacity: 1, duration: 0.04 }, start + 0.82);
    tl.to(sheet, { opacity: 0, duration: 0.04 }, start + 0.82);
  });
  if (cur) Deck.curMove(tl, cur, 1080, 80, open + 1.12, 0.8);
  S.beat(2);
  const verify = tl.labels.b2;
  if (cur) { Deck.curClick(tl, cur, verify + 0.05); tl.to(cur, { opacity: 0, duration: 0.3 }, verify + 0.4); }
  rows.forEach((r, i) => {
    const at = verify + i * 0.3;
    tl.fromTo(r.querySelector('.fo-ck'), { width: 0 }, { width: '100%', duration: 0.4, ease: 'power2.out' }, at);
    tl.fromTo(r.querySelector('.fo-tk'), { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' }, at + 0.2);
    draw(tl, [r.querySelector('.fo-tk svg')], at + 0.3, 0.3);
  });
};
