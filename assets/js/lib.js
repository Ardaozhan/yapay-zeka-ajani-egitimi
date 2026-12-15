/* Shared helpers for scene renderers. A renderer is a function (S) that fills S.stage and
   adds tweens to S.tl, calling S.beat(k) before each click beat. */
(function () {
  'use strict';
  const Deck = (window.Deck = { scenes: {}, entries: [] });
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = s => String(s == null ? '' : s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const rich = s => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
  const plain = s => String(s == null ? '' : s).replace(/\*/g, '');

  /* wrap each character in a span so text can be revealed without layout shift */
  function chars(el, text) {
    const t = text == null ? el.textContent : text;
    el.textContent = '';
    const out = [];
    t.split(/(\s+)/).forEach(tok => {
      if (!tok) return;
      if (/^\s+$/.test(tok)) { el.append(document.createTextNode(tok)); return; }
      const w = h('span', 'w');
      [...tok].forEach(ch => { const c = h('span', 'c'); c.textContent = ch; w.append(c); out.push(c); });
      el.append(w);
    });
    return out;
  }
  /* reversible typing: reveals characters one by one */
  function typed(tl, el, at, dur, text) {
    const cs = chars(el, text);
    if (cs.length) tl.fromTo(cs, { opacity: 0 }, { opacity: 1, duration: 0.01, ease: 'none', stagger: { each: Math.max(0.004, dur / cs.length) } }, at);
    return cs;
  }
  /* wrap words of (rich) text so they can arrive one by one; returns word elements */
  function words(el, text) {
    const parts = []; let em = false;
    esc(text).split(/(\*)/).forEach(p => { if (p === '*') em = !em; else if (p) parts.push([p, em]); });
    el.textContent = '';
    const out = [];
    let glue = false;
    parts.forEach(([p, isEm]) => { if (glue && out.length && !/^\s/.test(p)) out[out.length - 1].style.marginRight = '0'; glue = !/\s$/.test(p); p.split(/(\s+)/).forEach(tok => {
      if (!tok) return;
      if (/^\s+$/.test(tok)) { return; }
      const w = h('span', 'wd' + (isEm ? ' hl' : '')); w.innerHTML = tok; el.append(w); out.push(w);
    }); });
    return out;
  }
  const pop = (tl, targets, at, o = {}) => tl.fromTo(targets,
    { opacity: 0, y: o.y == null ? 36 : o.y, scale: o.scale == null ? 0.94 : o.scale },
    { opacity: 1, y: 0, scale: 1, duration: o.d || 0.55, ease: o.ease || 'back.out(1.5)', stagger: o.stagger || 0 }, at);
  const fade = (tl, targets, at, o = {}) => tl.fromTo(targets, { opacity: 0 }, { opacity: 1, duration: o.d || 0.4, ease: 'power1.out', stagger: o.stagger || 0 }, at);
  const TICK = '<svg class="tick" viewBox="0 0 40 40" aria-hidden="true"><path pathLength="1" d="M7 21l9 9 18-20"/></svg>';
  const CROSS = '<svg class="tick" viewBox="0 0 40 40" aria-hidden="true"><path pathLength="1" d="M9 9l22 22M31 9L9 31"/></svg>';
  const BANG = '<svg class="tick" viewBox="0 0 40 40" aria-hidden="true"><path pathLength="1" d="M20 7v17M20 32v1"/></svg>';
  const draw = (tl, svgs, at, d = 0.4) => tl.fromTo(svgs.map(s => s.querySelector('path')), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: d, ease: 'power2.out' }, at);
  function win(title, cls) {
    const el = h('div', 'win ' + (cls || ''));
    el.innerHTML = `<div class="win-bar"><span class="win-dots"><i></i><i></i><i></i></span><b>${esc(title)}</b></div><div class="win-body"></div>`;
    return { el, bar: el.firstChild, body: el.lastChild };
  }
  const PAGE = '<svg class="page" viewBox="0 0 56 70" aria-hidden="true"><path d="M5 5h31l15 15v45H5z"/><path d="M36 5v15h15"/></svg>';
  Object.assign(Deck, { h, esc, rich, plain, chars, typed, words, pop, fade, draw, win, TICK, CROSS, BANG, PAGE });
})();
(function(){
  Deck.ACC={cover:'#5B3DF0',recap:'#5B3DF0',bigtype:'#C9156A',chat:'#1F5FE0',terminal:'#087848',editor:'#087486',folder:'#9E5A00',split:'#C7332A',notes:'#8E3CD8',compare:'#B5440F',checklist:'#4C7600',illustration:'#0B6FB0',quiz:'#A21CAF',demo:'#C2185B',activity:'#00796B','break':'#9E5A00'};
  Deck.tint=(hex,a)=>{const n=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));return `rgba(${n[0]},${n[1]},${n[2]},${a})`};
  Deck.clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
})();

/* ---- living details: caret while typing, springy ticks, cursor, spinner ---- */
(function () {
  const { h } = Deck;
  const CARET = 'inset -3px 0 0 0 currentColor';
  Deck.typed = function (tl, el, at, dur, text) {
    const cs = Deck.chars(el, text);
    if (!cs.length) return cs;
    const each = Math.max(0.004, dur / cs.length);
    tl.fromTo(cs, { opacity: 0 }, { opacity: 1, duration: 0.01, ease: 'none', stagger: { each } }, at);
    tl.fromTo(cs, { boxShadow: 'none' }, { boxShadow: CARET, duration: 0.001, ease: 'none', stagger: { each }, immediateRender: false }, at);
    tl.fromTo(cs, { boxShadow: CARET }, { boxShadow: 'none', duration: 0.001, ease: 'none', stagger: { each }, immediateRender: false }, typeof at === 'number' ? at + each : at + '+=' + each);
    return cs;
  };
  Deck.draw = function (tl, svgs, at, d = 0.4) {
    tl.fromTo(svgs.map(s => s.querySelector('path')), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: d, ease: 'power2.out' }, at);
    tl.fromTo(svgs, { scale: 0.3, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.55, ease: 'back.out(3)' }, at);
  };
  const ARROW = '<svg viewBox="0 0 40 48" width="44" height="52"><path d="M6 4v34l9-8 7 14 7-3-7-14h12z" fill="#15162B" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>';
  Deck.cursor = function (parent, x0, y0) {
    const el = h('div', 'cur', ARROW + '<i class="rip"></i>'); parent.append(el);
    gsap.set(el, { x: x0, y: y0, opacity: 0 });
    return el;
  };
  Deck.curShow = (tl, cur, at) => tl.to(cur, { opacity: 1, duration: 0.25 }, at);
  Deck.curMove = (tl, cur, x, y, at, dur = 0.9) => tl.to(cur, { x, y, duration: dur, ease: 'power2.inOut' }, at);
  Deck.curClick = (tl, cur, at) => {
    const rip = cur.querySelector('.rip');
    tl.fromTo(cur.firstChild, { scale: 1 }, { scale: 0.82, duration: 0.12, yoyo: true, repeat: 1, transformOrigin: '10% 8%' }, at);
    const o = (a, x) => typeof a === 'number' ? a + x : a + '+=' + x;
    tl.fromTo(rip, { scale: 0.2, opacity: 0 }, { scale: 0.2, opacity: 0.8, duration: 0.01 }, at);
    tl.to(rip, { scale: 1.5, opacity: 0, duration: 0.55, ease: 'power2.out' }, o(at, 0.01));
  };
  Deck.spinner = function (tl, parent, at, dur) {
    const sp = h('i', 'spin'); parent.prepend(sp);
    tl.fromTo(sp, { opacity: 0 }, { opacity: 1, duration: 0.1 }, at);
    tl.fromTo(sp, { rotation: 0 }, { rotation: 360 * Math.max(1, Math.round(dur * 1.3)), duration: dur, ease: 'none' }, at);
    tl.to(sp, { opacity: 0, duration: 0.15 }, typeof at === 'number' ? at + dur : at + '+=' + dur);
    return sp;
  };
})();

/* position-string normaliser: 'b2+=0.4+=0.3' -> 'b2+=0.7' (GSAP ignores the 2nd '+='). */
(function () {
  const norm = p => {
    if (typeof p !== 'string') return p;
    const m = /^(-?\d*\.?\d+|[A-Za-z_][\w-]*)((?:\+=-?\d*\.?\d+)+)$/.exec(p);
    if (!m || m[2].split('+=').length < 3) return p;
    const sum = m[2].split('+=').slice(1).reduce((a, b) => a + parseFloat(b), 0);
    return /^[-\d.]/.test(m[1]) ? parseFloat(m[1]) + sum : m[1] + '+=' + sum.toFixed(3);
  };
  Deck.pos = norm;
  const P = gsap.core.Timeline.prototype, idx = { to: 2, from: 2, set: 2, fromTo: 3, add: 1, addLabel: 1, call: 2 };
  Object.keys(idx).forEach(k => {
    const orig = P[k]; if (!orig) return;
    P[k] = function (...a) { if (a.length > idx[k]) a[idx[k]] = norm(a[idx[k]]); return orig.apply(this, a); };
  });
})();
