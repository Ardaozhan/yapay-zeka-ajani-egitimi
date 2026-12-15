Deck.scenes.activity = S => {
  const { h, words, pop, esc } = Deck, d = S.data, tl = S.tl;
  const t = h('div', 'ac-time', `<b>${d.minutes}</b><span>dakika</span>`); S.stage.append(t);
  const ins = h('div', 'ac-ins'); ins.dataset.fit = '62-40'; ins.style.height = '390px'; S.stage.append(ins);
  const iw = words(ins, d.instruction);
  const ex = h('div', 'ac-ex', '<small>Örnek</small><div class="ex"></div>'); ex.lastChild.textContent = d.example; ex.lastChild.dataset.fit = '42-30'; ex.lastChild.style.height = '150px'; S.stage.append(ex);
  tl.fromTo(t, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.5)' }, 0.1);
  tl.fromTo(iw, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out', stagger: 0.07 }, 0.5);
  S.beat(1);
  tl.fromTo(t.querySelector('b'), { scale: 1 }, { scale: 1.06, duration: 0.3, yoyo: true, repeat: 1 }, 'b1');
  S.beat(2);
  tl.fromTo(ex, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.55, ease: 'back.out(1.4)' }, 'b2');
};
