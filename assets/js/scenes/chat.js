Deck.scenes.chat = S => {
  const { h, win, typed, clamp } = Deck, d = S.data, tl = S.tl;
  const msgs = d.messages || [];
  const w = win(d.app || 'Sohbet', 'ch-win');
  w.el.style.width = (d.note ? 1160 : 1728) + 'px';
  const list = h('div', 'ch-list');
  list.dataset.fit = d.note ? '38-28' : '42-30';
  w.body.append(list);
  S.stage.append(w.el);
  const rows = msgs.map((m, i) => {
    const reply = m.from === 'ai';
    const bubble = h('div', 'bub ' + (reply ? 'ai' : 'user'));
    const text = h('span', 'ch-text');
    text.textContent = m.text;
    bubble.append(text);
    list.append(bubble);
    return { reply, bubble, text, beat: Math.min(m.beat ?? Math.max(0, i - 1), 3) };
  });
  tl.fromTo(w.el, { opacity: 0, y: 38 }, { opacity: 1, y: 0, duration: 0.46, ease: 'power3.out' }, 0.04);

  const last = Math.max(0, ...rows.map(r => r.beat));
  for (let k = 0; k <= last; k++) {
    if (k > 0) S.beat(k);
    let t = k === 0 ? 0.38 : 0;
    const at = offset => 'b' + k + '+=' + (t + offset);
    for (const { reply, bubble, text } of rows.filter(r => r.beat === k)) {
      tl.fromTo(bubble, { opacity: 0, y: 18, x: reply ? -28 : 28 },
        { opacity: 1, y: 0, x: 0, duration: 0.32, ease: 'power3.out' }, at(0));
      if (reply) {
        const dots = h('div', 'typing', '<i></i><i></i><i></i>');
        dots.setAttribute('aria-hidden', 'true');
        bubble.append(dots);
        tl.fromTo(dots.children, { y: 0 }, { y: -8, duration: 0.16, yoyo: true, repeat: 1, stagger: 0.06, ease: 'sine.inOut' }, at(0.08));
        tl.to(dots, { opacity: 0, duration: 0.11 }, at(0.44));
        t += 0.48;
      }
      const len = text.textContent.length;
      const duration = clamp(len / 100, 0.48, 1.48);
      if (len < 85) {
        typed(tl, text, at(0.09), duration);
      } else {
        // Reveal longer messages in words so the reader can follow complete phrases.
        const tokens = text.textContent.split(/(\s+)/);
        text.textContent = '';
        const words = [];
        for (const token of tokens) {
          if (!token) continue;
          if (/^\s+$/.test(token)) { text.append(token); continue; }
          const word = h('span', 'ch-word', Deck.esc(token));
          words.push(word);
          text.append(word);
        }
        if (words.length) tl.fromTo(words, { opacity: 0 }, { opacity: 1, duration: 0.14, stagger: { amount: duration }, ease: 'power1.out' }, at(0.09));
      }
      t += duration + 0.32;
    }
    if (k === last && d.note) {
      const note = h('div', 'ch-note', Deck.rich(d.note));
      S.stage.append(note);
      tl.fromTo(note, { opacity: 0, x: 42 }, { opacity: 1, x: 0, duration: 0.46, ease: 'power3.out' }, at(0));
    }
  }
};
