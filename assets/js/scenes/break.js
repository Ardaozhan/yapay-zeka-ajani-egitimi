Deck.scenes['break'] = S => {
  const { h, pop, draw, esc } = Deck, d = S.data, tl = S.tl, r = S.root;
  const NS = 'http://www.w3.org/2000/svg';
  const n = h('div', 'br-n', String(d.minutes || 10)), t = h('div', 'br-t', esc(S.def.title)), b = h('div', 'br-b', esc(d.back || ''));
  const glass = h('div', 'br-glass', `<svg viewBox="0 0 520 620"><ellipse cx="260" cy="566" rx="210" ry="34" fill="#fff" stroke="#15162B" stroke-width="8"/><path d="M130 170Q116 410 190 506H330Q404 410 390 170Z" fill="#fff" fill-opacity=".55" stroke="#15162B" stroke-width="8" stroke-linejoin="round"/><path d="M136 236Q126 420 194 500H326Q394 420 384 236Z" fill="#D9482B"/><rect x="124" y="160" width="272" height="22" rx="8" fill="#15162B"/><rect x="170" y="270" width="26" height="140" rx="10" fill="#fff" fill-opacity=".6"/></svg>`);
  const steam = document.createElementNS(NS, 'svg'); steam.setAttribute('class', 'br-steam'); steam.setAttribute('viewBox', '0 0 320 220');
  steam.innerHTML = [60, 160, 260].map(x => `<path pathLength="1" d="M${x} 210q-34 -34 0 -68t0 -68t0 -64"/>`).join('');
  r.append(n, t, glass, steam); if (d.back) r.append(b);
  tl.fromTo(n, { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 0.7, ease: 'back.out(1.5)' }, 0.1);
  tl.fromTo(t, { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, 0.5);
  tl.fromTo(glass, { opacity: 0, y: 80, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.4)' }, 0.4);
  [...steam.children].forEach((p, i) => { tl.set(p, { strokeDashoffset: 1 }, 0); tl.to(p, { strokeDashoffset: 0, duration: 0.9, ease: 'power1.out' }, 1.0 + i * 0.25); });
  if (d.back) { S.beat(1); tl.fromTo(b, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.5)' }, 'b1'); }
};
Deck.scenes['break'].nohead = true;
