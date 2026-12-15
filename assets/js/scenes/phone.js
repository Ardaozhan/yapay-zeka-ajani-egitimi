/* phone scene: the camera zooms into a phone; keyboard, video feed and map slide in one after another. */
Deck.scenes.phone = S => {
  const { h, esc, typed, pop, draw } = Deck, d = S.data, tl = S.tl, A = S.A, st = S.stage;
  const NS = 'http://www.w3.org/2000/svg';
  const rail = h('div', 'ph-rail'); st.append(rail);
  const labels = d.labels.map((t, i) => { const l = h('div', 'ph-lab', `<b>${i + 1}</b><span>${esc(t)}</span>`); rail.append(l); return l; });
  const cam = h('div', 'ph-cam'); st.append(cam);
  const phone = h('div', 'ph-phone'); cam.append(phone);
  const scr = h('div', 'ph-scr'); phone.append(scr);
  // page 1: keyboard
  const p1 = h('div', 'ph-pg'); scr.append(p1);
  const typedEl = h('div', 'ph-typed'); typedEl.textContent = d.typed; p1.append(typedEl);
  const sug = h('div', 'ph-sug'); (d.suggest || []).forEach((w, i) => sug.append(h('span', i === 0 ? 'on' : '', esc(w)))); p1.append(sug);
  const keys = h('div', 'ph-keys'); for (let r = 0; r < 3; r++) { const row = h('div', 'ph-krow'); for (let k = 0; k < 8 - r; k++) row.append(h('i')); keys.append(row); } p1.append(keys);
  // page 2: video feed
  const p2 = h('div', 'ph-pg'); scr.append(p2);
  const feed = h('div', 'ph-feed'); const COLS = ['#FFC531', '#46D39A', '#5CB8FF', '#FF7AA8', '#B9A2FF'];
  (d.videos || []).concat(d.videos || []).forEach((t, i) => feed.append(h('div', 'ph-vid', `<i style="background:${COLS[i % 5]}"></i><span>${esc(t)}</span>`)));
  p2.append(feed);
  // page 3: map
  const p3 = h('div', 'ph-pg ph-map'); scr.append(p3);
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 360 560'); svg.setAttribute('preserveAspectRatio', 'xMidYMid slice'); svg.innerHTML = '<rect width="360" height="560" fill="#EAF2E4"/><path d="M0 200H360M0 380H360M110 0V560M250 0V560" stroke="#fff" stroke-width="26"/><rect x="130" y="40" width="100" height="120" rx="8" fill="#CFE6C4"/><path class="rt" pathLength="1" d="M110 510V380H250V112" fill="none" stroke="#C2185B" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1" stroke-dashoffset="1"/><circle cx="110" cy="510" r="16" fill="#15162B"/><g class="pin"><path d="M250 40a26 26 0 0 1 26 26c0 22-26 46-26 46s-26-24-26-46a26 26 0 0 1 26-26z" fill="#E8453C" stroke="#15162B" stroke-width="5"/><circle cx="250" cy="66" r="9" fill="#fff"/></g>';
  p3.append(svg);
  const route = svg.querySelector('.rt'), pin = svg.querySelector('.pin');
  tl.set([p2, p3], { xPercent: 100 }, 0);
  tl.set(sug.children, { opacity: 0, y: 30 }, 0);
  tl.set(labels, { opacity: 0.6 }, 0);
  // b0: zoom into the phone, keyboard suggestion appears
  tl.fromTo(cam, { scale: 0.55, y: 60, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 1.0, ease: 'power3.out' }, 0.05);
  tl.to(labels[0], { opacity: 1, duration: 0.4 }, 0.9);
  typed(tl, typedEl, 1.1, 0.9, d.typed);
  tl.to(sug.children, { opacity: 1, y: 0, duration: 0.45, ease: 'back.out(2)', stagger: 0.18 }, 2.1);
  tl.fromTo(keys.querySelectorAll('i'), { opacity: 0.2 }, { opacity: 1, duration: 0.25, stagger: { each: 0.03, from: 'random' } }, 1.0);
  S.beat(1);
  tl.to(labels[0], { opacity: 0.6, duration: 0.3 }, 'b1');
  tl.to(p1, { xPercent: -100, duration: 0.6, ease: 'power3.inOut' }, 'b1');
  tl.to(p1, { opacity: 0, duration: 0.05 }, 'b1+=0.6');
  tl.to(p2, { xPercent: 0, duration: 0.6, ease: 'power3.inOut' }, 'b1');
  tl.to(labels[1], { opacity: 1, duration: 0.4 }, 'b1+=0.2');
  tl.fromTo(feed, { y: 0 }, { y: -((d.videos || []).length * 190), duration: 2.2, ease: 'power1.inOut' }, 'b1+=0.7');
  S.beat(2);
  tl.to(labels[1], { opacity: 0.6, duration: 0.3 }, 'b2');
  tl.to(p2, { xPercent: -100, duration: 0.6, ease: 'power3.inOut' }, 'b2');
  tl.to(p2, { opacity: 0, duration: 0.05 }, 'b2+=0.6');
  tl.to(p3, { xPercent: 0, duration: 0.6, ease: 'power3.inOut' }, 'b2');
  tl.to(labels[2], { opacity: 1, duration: 0.4 }, 'b2+=0.2');
  tl.to(route, { strokeDashoffset: 0, duration: 1.6, ease: 'power1.inOut' }, 'b2+=0.7');
  tl.fromTo(pin, { y: -60, opacity: 0, transformOrigin: '250px 112px' }, { y: 0, opacity: 1, duration: 0.5, ease: 'bounce.out' }, 'b2+=2.2');
};
