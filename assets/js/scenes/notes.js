Deck.scenes.notes = S => {
  const { h, win, typed, draw, esc, tint, clamp } = Deck, d = S.data, tl = S.tl, A = S.A;
  const NS = 'http://www.w3.org/2000/svg';
  const notes = d.notes || [], links = (d.links || []).slice(0, 3);
  const w = win(d.app || 'Notlar', 'nt-win'); S.stage.append(w.el);
  const b = w.body;
  const side = h('div', 'nt-side', '<h4>Notlarım</h4>'); b.append(side);
  side.innerHTML = '<h4>Notlarım</h4>';
  const rows = notes.map(n => { const it = h('div', 'nt-it'); it.style.position = 'relative'; const hi = h('i'); hi.style.cssText = `position:absolute;inset:0;background:${tint(A, 0.26)};opacity:0`; const tx = h('span'); tx.style.position = 'relative'; tx.textContent = n.title; it.append(hi, tx); side.append(it); return { it, hi }; });
  const main = h('div', 'nt-main'); b.append(main);
  const pages = notes.map(n => {
    const pg = h('div', 'nt-pg'); pg.dataset.fit = '38-30';
    const t = h('h3'); t.textContent = n.title; pg.append(t);
    (n.lines || []).forEach(l => { const p = h('p'); p.innerHTML = esc(l).replace(/\[\[([^\]]+)\]\]/g, (m, x) => `<span class="nt-lk" data-to="${x}">${x}</span>`); pg.append(p); });
    pg.style.opacity = 0; main.append(pg); return pg;
  });
  const graph = h('div', 'nt-graph', '<h4>Bağlantılar</h4>'); b.append(graph);
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 588 600'); graph.append(svg);
  const POS = { 1: [[294, 280]], 2: [[170, 220], [420, 380]], 3: [[294, 90], [140, 330], [440, 330]], 4: [[150, 110], [440, 150], [130, 400], [430, 430]], 5: [[294, 70], [130, 220], [450, 220], [170, 420], [420, 430]] };
  const pos = POS[Math.min(5, notes.length)] || POS[5];
  const mk = (tag, at) => { const e = document.createElementNS(NS, tag); Object.entries(at).forEach(([k, v]) => e.setAttribute(k, v)); svg.append(e); return e; };
  const base = links.map(([a, c]) => mk('line', { class: 'base', x1: pos[a][0], y1: pos[a][1], x2: pos[c][0], y2: pos[c][1] }));
  const hot = links.map(([a, c]) => mk('line', { x1: pos[a][0], y1: pos[a][1], x2: pos[c][0], y2: pos[c][1], pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1 }));
  const nodes = notes.slice(0, pos.length).map((n, i) => {
    const c = mk('circle', { cx: pos[i][0], cy: pos[i][1], r: 20, fill: '#fff', stroke: '#15162B', 'stroke-width': 4 });
    const t = mk('text', { x: pos[i][0], y: pos[i][1] + (pos[i][1] < 150 ? -34 : 58), 'text-anchor': 'middle' }); t.textContent = n.title; return c;
  });
  tl.fromTo(w.el, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }, 0.05);
  tl.to(rows[0].hi, { opacity: 1, duration: 0.3 }, 0.5);
  tl.to(nodes[0], { attr: { fill: A }, duration: 0.3 }, 0.5);
  tl.fromTo(pages[0], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, 0.5);
  let cur = 0;
  links.forEach(([a, c], j) => {
    S.beat(j + 1);
    const lk = pages[a].querySelectorAll(`.nt-lk[data-to="${notes[c].title}"]`);
    tl.to(lk, { backgroundColor: tint(A, 0.28), duration: 0.3 }, 'b' + (j + 1));
    tl.to(hot[j], { strokeDashoffset: 0, duration: 0.6, ease: 'power2.inOut' }, 'b' + (j + 1) + '+=0.3');
    tl.to(nodes[c], { attr: { fill: A }, duration: 0.3 }, 'b' + (j + 1) + '+=0.8');
    tl.to(pages[a], { opacity: 0, duration: 0.3 }, 'b' + (j + 1) + '+=1.0');
    tl.fromTo(pages[c], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, 'b' + (j + 1) + '+=1.2');
    tl.to(rows[a].hi, { opacity: 0, duration: 0.3 }, 'b' + (j + 1) + '+=1.0');
    tl.to(rows[c].hi, { opacity: 1, duration: 0.3 }, 'b' + (j + 1) + '+=1.2');
  });
};
