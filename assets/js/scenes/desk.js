/* chat window + desktop folder in one scene: the file cannot leave the chat; the agent moves it. */
Deck.scenes.desk = S => {
  const { h, win, typed, draw, TICK, esc, curShow, curMove, curClick, spinner } = Deck, d = S.data, tl = S.tl, A = S.A;
  const st = S.stage;
  const desk = h('div', 'dk-desk', '<span>Masaüstü</span>'); st.append(desk);
  const wrap = h('div', 'dk-fold'); wrap.innerHTML = `<div class="fo-fold"><div class="fo-tab"></div><div class="fo-back"></div><div class="fo-paper" style="top:130px"><i></i><i></i><i></i></div><div class="fo-front">${esc(d.folder)}</div></div>`;
  st.append(wrap);
  const front = wrap.querySelector('.fo-front');
  const tk = h('div', 'dk-tick', Deck.TICK); st.append(tk);
  // chat window
  const chat = win('Sohbet', 'dk-win'); st.append(chat.el);
  const ub = h('div', 'bub user'); ub.style.cssText = 'position:absolute;right:30px;top:26px;max-width:620px;font-size:36px'; ub.textContent = d.request; chat.body.append(ub);
  const ab = h('div', 'bub ai'); ab.style.cssText = 'position:absolute;left:30px;top:440px;max-width:640px;font-size:36px'; ab.textContent = d.refuse; chat.body.append(ab);
  // agent window
  const ag = win('Ajan', 'dk-win dk-ag'); st.append(ag.el);
  const rows = (d.steps || []).map(s => { const r = h('div', 'tm-l ' + (s.ok ? 'ok' : 'out')); r.innerHTML = (s.ok ? Deck.TICK : '') + `<span class="t">${esc(s.text)}</span>`; ag.body.append(r); return { r, s }; });
  ag.body.className += ' tm-body'; ag.body.style.cssText = 'position:absolute;inset:62px 0 0 0;font-size:36px;padding:26px 30px;overflow:hidden;background:#14152A';
  // the picture
  const img = h('div', 'dk-img', `<svg viewBox="0 0 300 190"><rect width="300" height="190" fill="#9ED8FF"/><rect y="132" width="300" height="58" fill="#6A7BA6"/><path d="M40 128l26-44h110l40 44z" fill="#FFC531" stroke="#15162B" stroke-width="6" stroke-linejoin="round"/><rect x="22" y="110" width="256" height="42" rx="12" fill="#E8453C" stroke="#15162B" stroke-width="6"/><circle cx="78" cy="156" r="22" fill="#15162B"/><circle cx="224" cy="156" r="22" fill="#15162B"/><circle cx="78" cy="156" r="9" fill="#fff"/><circle cx="224" cy="156" r="9" fill="#fff"/><path d="M84 92l16-26h54l24 26z" fill="#D8F1FF" stroke="#15162B" stroke-width="5" stroke-linejoin="round"/></svg><b>${esc(d.image)}</b>`);
  st.append(img);
  if (d.image === 'kitap.png') {
    img.querySelector('svg').outerHTML = `<svg viewBox="0 0 300 190" aria-hidden="true"><rect width="300" height="190" fill="#9ED8FF"/><path d="M26 49Q91 26 150 54Q210 26 274 49V151Q205 128 150 161Q95 128 26 151Z" fill="#FFC531" stroke="#15162B" stroke-width="6" stroke-linejoin="round"/><path d="M38 44Q96 22 150 54V151Q95 124 38 144Z" fill="white" stroke="#15162B" stroke-width="5"/><path d="M150 54Q205 22 262 44V144Q205 124 150 151Z" fill="white" stroke="#15162B" stroke-width="5"/><path d="M58 68Q96 58 130 74M58 88Q96 78 130 94M170 74Q204 58 242 68M170 94Q204 78 242 88" fill="none" stroke="#5CB8FF" stroke-width="5" stroke-linecap="round"/><path d="M206 38v48l13-10 13 10V36" fill="#FF7AA8" stroke="#15162B" stroke-width="5" stroke-linejoin="round"/><path d="M38 127Q63 118 82 122L64 140Q49 139 38 144Z" fill="#EDEFF8" stroke="#15162B" stroke-width="4"/></svg>`;
  }
  const nope = h('div', 'dk-nope', '<span>✕</span>'); st.append(nope);
  const cur = Deck.cursor(st, 1200, 640);
  const HOME = { x: 250, y: 235 }, FC = { x: 1298, y: 406 }, DX = FC.x - HOME.x - 150, DY = FC.y - HOME.y - 95;
  tl.set(img, { x: 0, y: 0 }, 0);
  tl.fromTo(chat.el, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }, 0.05);
  tl.fromTo([desk, wrap], { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out', stagger: 0.12 }, 0.3);
  tl.set([ab, ag.el, tk, nope], { opacity: 0 }, 0);
  tl.set(ag.el, { x: -50 }, 0);
  tl.set(rows.map(r => r.r), { opacity: 0 }, 0);
  tl.fromTo(ub, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.35 }, 0.9);
  typed(tl, ub, 1.0, Math.min(2, d.request.length / 40), d.request);
  tl.fromTo(img, { opacity: 0, scale: 0.6, rotation: -8 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.6, ease: 'back.out(2)' }, 3.1);
  // b1: tries to fly to the folder, bounces back
  S.beat(1);
  tl.to(img, { x: 560, y: 40, rotation: 8, duration: 0.8, ease: 'power2.in' }, 'b1');
  tl.fromTo(nope, { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(3)' }, 'b1+=0.75');
  tl.to(img, { x: 0, y: 0, rotation: 0, duration: 0.9, ease: 'elastic.out(1,0.5)' }, 'b1+=0.85');
  tl.to(nope, { opacity: 0, duration: 0.3 }, 'b1+=1.6');
  tl.fromTo(ab, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.35 }, 'b1+=1.5');
  typed(tl, ab, 'b1+=1.6', Math.min(2, d.refuse.length / 40), d.refuse);
  // b2: agent window, picture glides into the folder
  S.beat(2);
  tl.to(chat.el, { opacity: 0, x: -60, duration: 0.4 }, 'b2');
  tl.to(ag.el, { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' }, 'b2+=0.2');
  let t = 0.8;
  rows.forEach(r => {
    tl.fromTo(r.r, { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.3 }, 'b2+=' + t);
    if (r.s.spin) { spinner(tl, r.r, 'b2+=' + (t + 0.1), 0.9); t += 1.0; } else { if (r.s.ok) draw(tl, [r.r.firstChild], 'b2+=' + (t + 0.1), 0.3); t += 0.5; }
  });
  const g = 'b2+=' + t.toFixed(2);
  Deck.curShow(tl, cur, g);
  tl.fromTo(cur, { x: 700, y: 560 }, { x: HOME.x + 190, y: HOME.y + 130, duration: 0.7, ease: 'power2.inOut', immediateRender: false }, g);
  Deck.curClick(tl, cur, g + '+=0.75');
  tl.to(front, { rotationX: -38, transformOrigin: '50% 100%', duration: 0.5, ease: 'power2.out' }, g + '+=0.8');
  tl.to(img, { x: DX * 0.55, y: DY - 140, scale: 0.8, rotation: -6, duration: 0.7, ease: 'power2.inOut' }, g + '+=0.9');
  tl.to(cur, { x: FC.x + 30, y: FC.y - 10, duration: 1.4, ease: 'power2.inOut' }, g + '+=0.9');
  tl.to(img, { x: DX, y: DY, scale: 0.35, rotation: 0, duration: 0.7, ease: 'power2.in' }, g + '+=1.6');
  tl.to(img, { opacity: 0, duration: 0.15 }, g + '+=2.3');
  tl.to(front, { rotationX: 0, duration: 0.45, ease: 'back.out(1.6)' }, g + '+=2.35');
  Deck.curClick(tl, cur, g + '+=2.4');
  tl.fromTo(tk, { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(3.5)' }, g + '+=2.8');
  draw(tl, [tk.firstChild], g + '+=2.85', 0.35);
  tl.to(cur, { opacity: 0, duration: 0.3 }, g + '+=3.5');
};
