Deck.scenes.split = S => {
  const { h, win, typed, pop, draw, TICK, clamp, esc } = Deck, d = S.data, tl = S.tl, A = S.A;
  const par = !!d.parallel, subs = (d.subtasks || []).slice(0, 3), n = subs.length;
  const NS = 'http://www.w3.org/2000/svg';
  const main = win('Ana ajan', 'sp-main'); S.stage.append(main.el);
  const task = h('div', 'sp-task'); task.dataset.fit = '40-30'; task.style.height = '250px'; task.textContent = d.task; main.body.append(task);
  const mode = h('div', 'sp-mode'); mode.textContent = d.modeNote || (par ? 'Üç iş aynı anda başlar.' : 'Her iş bir öncekini bekler.'); main.body.append(mode);
  const sec = subs.map(s => s.sec || 10), tot = par ? Math.max(...sec) : sec.reduce((a, b) => a + b, 0);
  const res = h('div', 'sp-res'); res.innerHTML = `<div class="rt"></div><small>Toplam süre: ${tot} sn</small>`; res.style.opacity = 0; main.body.append(res);
  const gap = par ? 22 : 46, hh = (710 - (n - 1) * gap) / n;
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'sp-lines'); svg.setAttribute('viewBox', '0 0 1728 710'); S.stage.append(svg);
  const helpers = subs.map((s, i) => {
    const hw = win('Yardımcı ajan ' + (i + 1), 'sp-help'); const el = hw.el;
    el.style.cssText = `left:760px;top:${i * (hh + gap)}px;height:${hh}px;width:968px;opacity:0`;
    hw.body.innerHTML = `<div class="sp-ht">${esc(s.title)}</div><div class="sp-bw"><div class="sp-bar"><i></i></div><span class="sp-sec">${sec[i]} sn</span></div><div class="sp-out"></div>`;
    S.stage.append(el); return { el, bar: hw.body.querySelector('.sp-bar i'), secEl: hw.body.querySelector('.sp-sec'), out: hw.body.querySelector('.sp-out'), s };
  });
  const paths = [];
  const mkPath = (dd) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', dd); p.setAttribute('pathLength', 1); svg.append(p); paths.push(p); return p; };
  const cs = helpers.filter((_, i) => par || i === 0).map((_, i) => { const yc = i * (hh + gap) + hh / 2; return mkPath(`M560 150 C660 150 650 ${yc} 756 ${yc}`); });
  const arrows = [];
  if (!par) for (let i = 0; i < n - 1; i++) { const y = (i + 1) * hh + i * gap + 3; const x = 1244; arrows.push(mkPath(`M${x} ${y + 4} v${gap - 12} m-12 -12 l12 12 l12 -12`)); }
  paths.forEach(p => tl.set(p, { strokeDashoffset: 1, strokeDasharray: 1 }, 0));
  helpers.forEach(hp => { hp.out.textContent = hp.s.output; });
  tl.fromTo(main.el, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.55, ease: 'power3.out' }, 0.05);
  tl.set(mode, { opacity: 0 }, 0);
  typed(tl, task, 0.6, clamp(d.task.length / 34, 0.8, 2));
  S.beat(1);
  cs.forEach(p => tl.to(p, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.inOut' }, 'b1'));
  helpers.forEach((hp, i) => tl.fromTo(hp.el, { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' }, 'b1+=' + (0.4 + i * 0.18)));
  tl.fromTo(mode, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45 }, 'b1+=0.9');
  helpers.forEach(hp => { tl.set(hp.secEl, { opacity: 0 }, 0); tl.set(hp.out, { opacity: 0 }, 0); });
  S.beat(2);
  const scale = par ? 2.6 : 3.8; let start = 0;
  helpers.forEach((hp, i) => {
    const dur = par ? 0.9 + (scale - 0.9) * (sec[i] / Math.max(...sec)) : scale * sec[i] / tot * 1.0 + 0.3;
    const at = 'b2+=' + (par ? 0.1 : start + 0.1).toFixed(2);
    if (!par && i > 0) tl.to(arrows[i - 1], { strokeDashoffset: 0, duration: 0.3 }, at);
    tl.to(hp.bar, { scaleX: 1, duration: dur, ease: 'none' }, at + '+=' + (par ? 0 : (i > 0 ? 0.25 : 0)));
    tl.fromTo(hp.secEl, { opacity: 0 }, { opacity: 1, duration: 0.3 }, at + '+=' + (dur + (par ? 0 : (i > 0 ? 0.25 : 0))));
    tl.fromTo(hp.out, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, at + '+=' + (dur + 0.1 + (par ? 0 : (i > 0 ? 0.25 : 0))));
    if (!par) start += dur + 0.55;
  });
  S.beat(3);
  tl.fromTo(res, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.4)' }, 'b3');
  const rt = res.firstChild; rt.textContent = d.result;
  typed(tl, rt, 'b3+=0.4', clamp(d.result.length / 40, 0.7, 1.8), d.result);
  tl.to(helpers.map(x => x.el), { opacity: 0.55, duration: 0.4 }, 'b3');
};
