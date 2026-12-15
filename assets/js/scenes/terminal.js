Deck.scenes.terminal = S => {
  const { h, win, typed, draw, TICK, clamp, esc } = Deck, d = S.data, tl = S.tl;
  const w = win(d.app || 'Terminal', 'tm-win'); S.stage.append(w.el);
  const body = h('div', 'tm-body'); body.dataset.fit = '40-30'; w.body.append(body);
  tl.fromTo(w.el, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }, 0.05);
  let k = 0, t = 0.7, cmds = 0;
  if (d.cursor) {
    const c = Deck.cursor(S.stage, 1250, 640); t = 2.1;
    Deck.curShow(tl, c, 0.5); Deck.curMove(tl, c, 420, 360, 0.6, 0.9); Deck.curClick(tl, c, 1.55);
    tl.to(w.el, { borderColor: 'var(--a)', duration: 0.2 }, 1.6); tl.to(c, { opacity: 0, duration: 0.3 }, 2.0);
  }
  S.last = 0;
  (d.lines || []).forEach(L => {
    const kind = L.kind || 'out';
    if (kind === 'cmd') { if (cmds > 0 && k < 3) { k++; S.beat(k); t = 0.15; } cmds++; }
    const row = h('div', 'tm-l ' + kind);
    const at = 'b' + k + '+=' + t.toFixed(2);
    if (kind === 'cmd') {
      row.innerHTML = '<span class="pr">$</span><span class="t" style="position:relative"></span>';
      const tx = row.querySelector('.t'); const cur = h('i', 'cursor'); cur.style.cssText = 'position:absolute;left:0;top:.25em'; 
      body.append(row);
      tl.fromTo(row, { opacity: 0 }, { opacity: 1, duration: 0.01 }, at);
      const dur = clamp(0.3 + L.text.length / 24, 0.6, 2); typed(tl, tx, at + '+=0.35', dur, L.text);
      tx.append(cur); tl.fromTo(cur, { opacity: 0 }, { opacity: 1, duration: 0.01 }, at); tl.to(cur, { opacity: 0, duration: 0.01 }, at + '+=0.36');
      t += 0.35 + dur + 0.35;
    } else if (kind === 'ok') {
      row.innerHTML = `${TICK}<span class="t">${esc(L.text)}</span>`; body.append(row);
      tl.fromTo(row, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out' }, at);
      draw(tl, [row.firstChild], at + '+=0.1', 0.35); t += 0.55;
    } else if (kind === 'say') {
      row.innerHTML = `<span class="t"># ${esc(L.text)}</span>`; body.append(row);
      tl.fromTo(row, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out' }, at); t += 0.6;
    } else {
      row.innerHTML = `<span class="t">${esc(L.text)}</span>`; body.append(row);
      tl.fromTo(row, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out' }, at);
      if (/\.\.\.$/.test(L.text)) { Deck.spinner(tl, row, at + '+=0.2', 0.9); t += 1.1; } else t += 0.45;
    }
  });
  S.last = k;
};
