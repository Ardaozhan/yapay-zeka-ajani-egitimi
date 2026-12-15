Deck.scenes.compare = S => {
  const { h, TICK, esc } = Deck, d = S.data, tl = S.tl;
  const side = (o, cls, x) => {
    const col = h('div', 'cp-col ' + cls);
    col.style.left = x + 'px';
    col.style.height = d.verdict ? '590px' : '710px';
    const label = h('div', 'cp-lab', esc(o.label));
    label.dataset.fit = '52-34';
    const list = h('div', 'cp-list');
    const prose = !o.messages && o.items?.length === 1;
    list.dataset.fit = prose ? '48-30' : '40-30';
    if (prose) list.classList.add('cp-prose');
    col.append(label, list);
    const els = [];
    if (o.messages) {
      o.messages.forEach(m => {
        const e = h('div', 'cp-bub ' + (m.from === 'ai' ? 'a' : 'u'));
        e.textContent = m.text;
        list.append(e);
        els.push(e);
      });
    } else {
      (o.items || []).forEach(t => {
        const icon = cls === 'r' ? `<span class="mk ok">${TICK}</span>` : '<span class="mk dash" aria-hidden="true">–</span>';
        const e = h('div', 'cp-it', (prose ? '' : icon) + '<span></span>');
        e.lastChild.textContent = t;
        list.append(e);
        els.push(e);
      });
    }
    S.stage.append(col);
    return { col, els };
  };
  const L = side(d.left, 'l', 0), R = side(d.right, 'r', 888);
  function revealColumn({ col, els }, beat) {
    const at = offset => 'b' + beat + '+=' + offset;
    tl.fromTo(col, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.42, ease: 'power3.out' }, at(0.04));
    els.forEach((el, i) => {
      const t = 0.24 + i * 0.23;
      tl.fromTo(el, { opacity: 0, x: -22 }, { opacity: 1, x: 0, duration: 0.38, ease: 'power2.out' }, at(t));
      const path = el.querySelector('.tick path');
      if (path) tl.fromTo(path, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.27, ease: 'power2.out' }, at(t + 0.14));
    });
  }
  revealColumn(L, 0);
  S.beat(1);
  revealColumn(R, 1);
  const focus = d.right.focus || [];
  if (focus.length || d.verdict) {
    S.beat(2);
    focus.forEach((i, j) => {
      tl.fromTo(R.els[i], { backgroundColor: 'rgba(255,197,49,0)' },
        { backgroundColor: 'rgba(255,197,49,1)', duration: 0.36 }, 'b2+=' + (0.06 + j * 0.26));
    });
    if (d.verdict) {
      const v = h('div', 'cp-ver', esc(d.verdict));
      v.dataset.fit = '44-32';
      S.stage.append(v);
      tl.fromTo(v, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.48, ease: 'back.out(1.35)' }, 'b2+=' + (0.12 + focus.length * 0.26));
    }
  }
};
