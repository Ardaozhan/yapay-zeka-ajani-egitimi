/* Scene engine: builds one reveal <section> per slide in DECK, runs a paused GSAP timeline per slide.
   Timeline labels b0..bN mark the start of each beat; ends[k] is the time the beat k is finished.
   Reveal fragments (one per click beat) drive the timeline. Right/Space = next beat, Left = back. */
(function () {
  'use strict';
  const { h, rich, plain } = Deck;
  const GAP = 0.03;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const printing = /print-pdf/.test(location.search);
  const ts = Number(new URLSearchParams(location.search).get('ts'));
  gsap.globalTimeline.timeScale(Number.isFinite(ts) && ts > 0 ? ts : 1);

  const titleSize = n => (n <= 30 ? 92 : n <= 44 ? 84 : n <= 58 ? 76 : 68);

  function build(def, i) {
    const sc = Deck.scenes[def.type];
    if (!sc) throw new Error('unknown scene type: ' + def.type);
    const section = document.createElement('section');
    section.dataset.scene = def.type; section.dataset.index = i;
    const root = h('div', 'scene sc-' + def.type); section.append(root);
    const S = { def, A: Deck.ACC[def.type], data: def.data || {}, root, tl: gsap.timeline({ paused: true, defaults: { overwrite: false } }), ends: [], last: 0 };
    if (!sc.nohead) {
      const head = h('div', 'head');
      if (def.topic) {
        const tp = h('div', 'slide-topic', Deck.esc(def.topic));
        head.append(tp);
      }
      const t = h('h1', 'ttl', rich(def.title || '')); t.style.fontSize = titleSize(plain(def.title || '').length) + 'px'; t.dataset.fit = '92-56';
      head.append(t);
      if (def.sub) {
        const sub = h('p', 'sub', rich(def.sub));
        sub.dataset.fit = '38-32';
        head.append(sub);
      }
      if (def.caps) { head.classList.add('capped'); t.style.fontSize = Math.min(80, titleSize(plain(def.title || '').length)) + 'px'; }
      root.append(head);
      S.head = head;
      S.tl.fromTo(t, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.36, ease: 'power3.out' }, 0);
    } else if (def.topic && def.type !== 'cover' && def.type !== 'break') {
      const tp = h('div', 'slide-topic slide-topic-top', Deck.esc(def.topic));
      root.append(tp);
    }
    S.stage = h('div', 'stage'); root.append(S.stage);
    S.beat = k => { if (k > 0) S.ends[k - 1] = S.tl.duration(); S.tl.addLabel('b' + k, k === 0 ? 0 : S.tl.duration() + GAP); S.last = k; return 'b' + k; };
    S.beat(0);
    sc(S);
    if (def.caps) {
      const box = h('div', 'cap' + (sc.nohead ? ' nh' : '')); (sc.nohead ? root : S.head).append(box);
      def.caps.forEach((c, i) => {
        const p = h('p', '', rich(c)); p.dataset.fit = '42-32'; box.append(p);
        const at = Math.min(def.capAt?.[i] ?? i, S.last);
        const start = S.tl.labels['b' + at];
        // Finish the previous line before the next one starts, even on a short beat.
        const span = at === S.last ? 0.5 : Math.min(0.5, S.ends[at] - start);
        const delay = span * (i ? 0.26 : 0.35);
        if (i) S.tl.to(box.children[i - 1], { autoAlpha: 0, duration: delay }, start);
        S.tl.fromTo(p, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: span - delay, ease: 'power2.out' }, start + delay);
      });
    }
    S.ends[S.last] = S.tl.duration();
    const n = S.last;
    const dots = h('div', 'dots'); for (let k = 0; k <= n; k++) dots.append(h('i'));
    root.append(dots);
    if (def.type !== 'cover') {
      const page = h('span', 'slide-position', '<b>' + String(i + 1).padStart(2, '0') + '</b> / ' + window.DECK.slides.length);
      page.setAttribute('aria-label', 'Slayt ' + (i + 1) + ' / ' + window.DECK.slides.length);
      dots.after(page);
    }
    [...dots.children].forEach((d, k) => S.tl.set(d, { opacity: 1 }, k === 0 ? 0 : 'b' + k));
    for (let k = 0; k < n; k++) { const f = h('span', 'fragment'); f.dataset.fragmentIndex = k; section.append(f); }
    if (def.notes) section.append(h('aside', 'notes', Deck.esc(plain(def.notes)).replace(/\n/g, '<br>')));
    return { section, def, S, root, ends: S.ends, n, k: -1, playing: false, fitted: false };
  }

  function fit(e) {
    const prev = e.S.tl.time();
    e.S.tl.time(e.ends[e.n], false);
    e.root.querySelectorAll('[data-fit]').forEach(el => {
      const [mx, mn] = el.dataset.fit.split('-').map(Number);
      if (!el.dataset.initialSize) el.dataset.initialSize = el.style.fontSize || mx + 'px';
      let fs = Math.min(mx, parseFloat(el.dataset.initialSize));
      el.style.fontSize = fs + 'px';
      while (fs > mn && (el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 1)) {
        fs = Math.max(mn, fs - 2);
        el.style.fontSize = fs + 'px';
      }
    });
    const caps = e.root.querySelectorAll('.cap p');
    if (caps.length > 1) {
      const size = Math.min(...Array.from(caps, p => parseFloat(p.style.fontSize)));
      caps.forEach(p => { p.style.fontSize = size + 'px'; });
    }
    e.S.tl.time(prev, false);
    e.fitted = true;
  }

  function go(e, k, animate) {
    const tl = e.S.tl;
    gsap.killTweensOf(tl); e.playing = false;
    if (k < 0) { tl.time(0, false); e.k = -1; return; }
    k = Math.min(k, e.n);
    const target = e.ends[k];
    if (animate && !motion.matches && !printing && k === e.k + 1) {
      // A fast advance completes the old beat without replaying its remaining typing.
      tl.time(k === 0 ? 0 : e.ends[k - 1], false);
      e.playing = true;
      tl.tweenTo(target, { ease: 'none', onComplete: () => { e.playing = false; } });
    } else tl.time(target, false);
    e.k = k;
  }
  const visibleCount = e => e.section.querySelectorAll('.fragment.visible').length;

  let pendingFrame;
  function onSlide(slide) {
    const e = Deck.entries.find(x => x.section === slide);
    if (!e) return;
    cancelAnimationFrame(pendingFrame);
    const old = Deck.current;
    if (old?.playing) go(old, old.k, false);
    Deck.current = e;
    if (!visibleCount(e)) go(e, -1);
    pendingFrame = requestAnimationFrame(() => {
      pendingFrame = undefined;
      if (!e.fitted) fit(e);
      const k = visibleCount(e);
      go(e, k, k === 0);
    });
  }
  function onFrag(ev) {
    const sec = ev.fragment.closest('section');
    const e = Deck.entries.find(x => x.section === sec);
    if (!e || e !== Deck.current || pendingFrame !== undefined) return;
    const k = visibleCount(e);
    go(e, k, ev.type === 'fragmentshown');
  }

  motion.addEventListener?.('change', () => {
    const c = Deck.current;
    if (c && motion.matches) go(c, visibleCount(c), false);
  });
  const host = document.querySelector('.slides');
  window.DECK.slides.forEach((def, i) => { const e = build(def, i); Deck.entries.push(e); host.append(e.section); });
  Deck.busy = () => pendingFrame !== undefined || Deck.entries.some(e => e.playing);
  Deck.fitAll = () => Deck.entries.forEach(e => { e.fitted = false; });

  // Explicitly request the Turkish glyphs too. Hidden slides do not trigger font loading.
  const fonts = ['800 80px Jakarta', '600 42px Jakarta', '500 36px PlexMono', '600 36px PlexMono'];
  const loaded = document.fonts ? Promise.allSettled(fonts.map(font => document.fonts.load(font, 'Ağİş'))) : Promise.resolve();
  loaded.then(() => Reveal.initialize({
    width: 1920, height: 1080, margin: 0, minScale: 0.1, maxScale: 3,
    controls: false, progress: false, slideNumber: false, hash: true, history: false,
    transition: 'fade', transitionSpeed: 'fast', backgroundTransition: 'none',
    center: false, pdfSeparateFragments: false, fragments: true, keyboard: true,
    plugins: window.RevealNotes ? [window.RevealNotes] : []
  })).then(() => {
    Reveal.on('slidechanged', ev => onSlide(ev.currentSlide));
    Reveal.on('fragmentshown', onFrag);
    Reveal.on('fragmenthidden', onFrag);
    if (printing) Deck.entries.forEach(e => { fit(e); e.S.tl.time(e.ends[e.n], false); });
    else onSlide(Reveal.getCurrentSlide());
    document.documentElement.dataset.ready = '1';
  });
})();
