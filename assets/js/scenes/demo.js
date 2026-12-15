Deck.scenes.demo = S => {
  const { h, win, words, typed, pop, esc, clamp } = Deck, d = S.data, tl = S.tl;
  const goal = h('div', 'dm-goal'); goal.dataset.fit = '72-46'; goal.style.height = '320px'; S.stage.append(goal);
  const gw = words(goal, d.goal);
  const live = h('div', 'dm-live', '<i></i><span>Birlikte deneyelim</span>');
  if (window.DECK.slides[0].data.day === 2) {
    const link = h('a', '', 'Örnek siteyi aç ↗');
    link.href = 'assets/demo/index.html'; link.target = '_blank'; link.rel = 'noopener';
    link.style.cssText = 'color:inherit;text-decoration:underline;pointer-events:auto';
    link.addEventListener('click', event => event.stopPropagation());
    link.addEventListener('keydown', event => event.stopPropagation());
    live.replaceChildren(link);
  }
  S.stage.append(live);
  const pw = win(d.promptTitle || 'Ajana yazdığım istek', 'dm-prompt'); S.stage.append(pw.el);
  const pt = h('div'); pt.dataset.fit = '38-30'; pt.style.cssText = 'position:absolute;inset:26px 30px;font-size:38px;line-height:1.3;font-weight:600;overflow:hidden'; pt.textContent = d.prompt; pw.body.append(pt);
  const see = h('div', 'dm-see'); S.stage.append(see);
  const ns = (d.notice || []).slice(0, 3).map((t, i) => { const n = h('div', 'dm-n', `<b>${i + 1}</b><span></span>`); n.lastChild.textContent = t; n.lastChild.dataset.fit = '38-30'; see.append(n); return n; });
  const fb = h('div', 'dm-fb', '<em>Yedek örnek</em><span></span>'); fb.lastChild.textContent = d.fallback; S.stage.append(fb);
  tl.fromTo(gw, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.08 }, 0.1);
  tl.fromTo(live, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.5 }, 0.9);
  S.beat(1);
  tl.fromTo(pw.el, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 'b1');
  typed(tl, pt, 'b1+=0.5', clamp(d.prompt.length / 45, 1, 3.2), d.prompt);
  S.beat(2);
  pop(tl, ns, 'b2', { stagger: 0.35 });
  S.beat(3);
  tl.fromTo(fb, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.4)' }, 'b3');
};

