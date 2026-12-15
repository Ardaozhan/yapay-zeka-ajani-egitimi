Deck.scenes.editor = S => {
  const { h, win, typed, draw, pop, TICK, esc, tint } = Deck, d = S.data, tl = S.tl, A = S.A;
  const w = win(d.app || 'VS Code', 'ed-win'); S.stage.append(w.el);
  const b = w.body;
  const ex = h('div', 'ed-ex', '<h4>Dosyalar</h4>'); b.append(ex);
  const files = (d.files || []).map(f => { const r = h('div', 'ed-f', `${Deck.PAGE}<span>${esc(f.name)}</span>`); r.insertAdjacentHTML('afterbegin', '<i class="hi" style="position:absolute;inset:0;background:' + tint(A, 0.26) + ';opacity:0"></i>'); r.style.position = 'relative'; if (f.isNew) { r.insertAdjacentHTML('beforeend', '<span class="nw">yeni</span>'); r.style.opacity = 0; } ex.append(r); return { r, f, hi: r.querySelector('.hi') }; });
  const code = h('div', 'ed-code'); b.append(code);
  const tabA = h('div', 'ed-tab', esc(d.from || files[0]?.f.name || '')), tabB = h('div', 'ed-tab', esc(d.open)); tabB.style.cssText = 'position:absolute;left:0;right:0;top:0;opacity:0';
  const mk = (arr) => { const wrap = h('div', 'ed-lines'); (arr || []).forEach((t, i) => { const l = h('div', 'ed-ln' + (/^#/.test(t) ? ' hd' : ''), `<i>${i + 1}</i><span></span>`); l.lastChild.textContent = t; wrap.append(l); }); return wrap; };
  const linesA = mk(d.fromContent), linesB = mk(d.content); linesB.dataset.fit = '32-30';
  const wrapB = h('div'); wrapB.style.cssText = 'position:absolute;left:0;right:0;top:64px;bottom:0;opacity:0;background:#fff'; wrapB.append(linesB);
  code.append(tabA, linesA, tabB, wrapB);
  const ag = h('div', 'ed-ag', '<h4>' + esc(d.panel || 'Ajan') + '</h4>'); b.append(ag);
  const steps = (d.agentSteps || []).slice(0, 4).map(s => {
    const el = h('div', 'ed-st', `<i class="hl" style="position:absolute;inset:0;border:3px solid ${A};background:#fff;border-radius:8px;opacity:0"></i><span class="bx" style="position:relative">${TICK}</span><span class="tx" style="position:relative">${esc(s)}</span>`);
    el.style.position = 'relative'; ag.append(el); return { el, hl: el.querySelector('.hl'), bx: el.querySelector('.bx'), tx: el.querySelector('.tx') };
  });
  tl.fromTo(w.el, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }, 0.05);
  const n = steps.length, writeStep = n >= 2 ? 1 : 0;
  const act = (i, at) => {
    const st = steps[i];
    tl.to(st.hl, { opacity: 1, duration: 0.25 }, at); tl.to(st.tx, { color: '#15162B', duration: 0.25 }, at);
  };
  const done = (i, at) => {
    const st = steps[i];
    tl.to(st.hl, { opacity: 0, duration: 0.25 }, at); tl.to(st.tx, { color: '#15162B', duration: 0.2 }, at);
    tl.to(st.bx, { backgroundColor: A, borderColor: A, duration: 0.2 }, at); tl.set(st.bx.firstChild, { opacity: 1 }, at);
    draw(tl, [st.bx.firstChild], at, 0.3);
  };
  const fromFile = files.find(f => f.f.name === d.from);
  // beat 1..: step per beat (steps >=3 share last beat)
  let cur = -1;
  const q0 = d.cursor ? 0.8 : 0, ptr = d.cursor ? Deck.cursor(S.stage, 900, 600) : null, ofs = ptr ? 0.9 : 0;
  for (let k = 1; k <= Math.min(n, 3); k++) {
    S.beat(k);
    const idxs = k < 3 ? [k - 1] : steps.map((_, i) => i).slice(2);
    let t = 0.1;
    idxs.forEach(i => {
      if (cur >= 0) done(cur, 'b' + k + '+=' + t); act(i, 'b' + k + '+=' + t);
      cur = i;
      if (i === 0 && fromFile) tl.to(fromFile.hi, { opacity: 1, duration: 0.3 }, 'b' + k + '+=' + t);
      if (i === writeStep) {
        const nf = files.find(f => f.f.isNew);
        if (ptr) { Deck.curShow(tl, ptr, 'b' + k + '+=' + t); Deck.curMove(tl, ptr, 230, 215, 'b' + k + '+=' + (t + 0.1), 0.8); Deck.curClick(tl, ptr, 'b' + k + '+=' + (t + 1.0)); tl.to(ptr, { opacity: 0, duration: 0.3 }, 'b' + k + '+=' + (t + 2.2)); }
        if (nf) { pop(tl, nf.r, 'b' + k + '+=' + (t + 0.3), { y: 0, scale: 0.9 }); tl.to(nf.hi, { opacity: 1, duration: 0.3 }, 'b' + k + '+=' + (t + q0 + 0.4)); }
        if (fromFile) tl.to(fromFile.hi, { opacity: 0, duration: 0.3 }, 'b' + k + '+=' + (t + q0 + 0.3));
        tl.to([tabA, linesA], { opacity: 0, duration: 0.3 }, 'b' + k + '+=' + (t + q0 + 0.4));
        tl.to([tabB, wrapB], { opacity: 1, duration: 0.3 }, 'b' + k + '+=' + (t + q0 + 0.5));
        const ls = [...linesB.children];
        ls.forEach(l => tl.set(l.lastChild, { opacity: 0 }, 0));
        tl.fromTo(ls.map(l => l.lastChild), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.25, stagger: 0.28, ease: 'power2.out' }, 'b' + k + '+=' + (t + q0 + 0.8));
        t += q0 + 0.8 + ls.length * 0.28 + 0.4;
      } else t += 0.9;
    });
    if (k === Math.min(n, 3)) { done(cur, 'b' + k + '+=' + t); }
  }
};
