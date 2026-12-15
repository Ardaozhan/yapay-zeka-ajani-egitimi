Deck.scenes.quiz = S => {
  const { h, words, pop, draw, TICK, esc } = Deck, d = S.data, tl = S.tl, A = S.A;
  const q = h('div', 'qz-q'); q.dataset.fit = '68-40'; q.textContent = d.question; S.stage.append(q);
  const grid = h('div', 'qz-opts'); S.stage.append(grid);
  const L = 'ABCD';
  const opts = (d.options || []).slice(0, 4).map((t, i) => { const o = h('div', 'qz-o', `<span class="lt">${L[i]}</span><span class="tx"></span><span class="ok">${TICK}</span>`); o.querySelector('.tx').textContent = t; grid.append(o); return o; });
  const hasWhy = !!d.why;
  if (hasWhy) grid.style.height = '350px';
  let why = null; if (hasWhy) { why = h('div', 'qz-why'); why.dataset.fit = '42-30'; why.textContent = d.why; S.stage.append(why); }
  const qw = Deck.words(q, d.question);
  tl.fromTo(qw, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.07 }, 0.1);
  pop(tl, opts, 0.9, { stagger: 0.2, y: 40 });
  S.beat(1);
  opts.forEach((o, i) => {
    if (i === d.answer) {
      tl.to(o, { backgroundColor: A, color: '#fff', duration: 0.35 }, 'b1+=0.2');
      tl.to(o.querySelector('.lt'), { backgroundColor: '#fff', color: A, duration: 0.3 }, 'b1+=0.2');
      tl.fromTo(o, { scale: 1 }, { scale: 1.03, duration: 0.2, yoyo: true, repeat: 1 }, 'b1+=0.25');
      tl.fromTo(o.querySelector('.ok'), { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2)' }, 'b1+=0.4');
      tl.to(o.querySelector('.ok'), { backgroundColor: '#fff', color: A, duration: 0.01 }, 'b1+=0.4');
      draw(tl, [o.querySelector('.ok svg')], 'b1+=0.5', 0.35);
    } else tl.to(o, { opacity: 0.32, duration: 0.4 }, 'b1+=0.2');
  });
  if (hasWhy) { S.beat(2); tl.fromTo(why, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.4)' }, 'b2'); }
};
