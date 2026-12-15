/* A request becomes a file, then gets checked. Keep the same drawing on the question beat. */
function coverSequence(tl) {
  const art = Deck.h('div', 'cv-sequence', `
    <svg viewBox="0 0 1260 420" fill="none" stroke="var(--ink)" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
      <g class="request">
        <path fill="var(--sky)" d="M34 92h313v186H152l-72 64v-64H34Z"/>
        <path class="trace" pathLength="1" d="M82 151h214M82 190h165M82 229h98"/>
        <path fill="white" d="M266 221l105 84-53 2 26 56-30 13-25-58-35 40Z"/>
      </g>
      <path class="trace" pathLength="1" d="M388 181q58-55 118 0m-3-30 3 30-32 2"/>
      <g class="file">
        <path fill="var(--yel)" d="M539 347V113h115l34 34h162v200Z"/>
        <g class="sheet">
          <path fill="white" d="M577 231V47h175l52 52v132Z"/>
          <path d="M752 47v52h52M615 108h86M615 147h147M615 184h123"/>
        </g>
        <path fill="var(--yel)" d="M539 347l35-140h309l-33 140Z"/>
        <path d="M610 253h91"/>
      </g>
      <path class="trace" pathLength="1" d="M900 181q43-44 90 0m-3-30 3 30-32 2"/>
      <g class="proof">
        <path fill="var(--mint)" d="M1026 106h196v209h-196Z"/>
        <path class="trace" pathLength="1" stroke-width="19" d="M1068 205l40 45 79-90"/>
        <path class="trace" pathLength="1" d="M1105 65l-12-26m48 24 9-37m24 49 29-23"/>
      </g>
    </svg>`);
  const arrive = (selector, at) => tl.fromTo(art.querySelector(selector),
    { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.43, ease: 'back.out(1.6)' }, at);
  arrive('.request', 0.2);
  arrive('.file', 0.64);
  arrive('.proof', 1.07);
  tl.fromTo(art.querySelector('.sheet'), { y: -45, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.42, ease: 'power3.out' }, 0.79);
  [...art.querySelectorAll('.trace')].forEach((line, i) => {
    tl.fromTo(line, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.32, ease: 'power2.out' },
      [0.39, 0.55, 0.94, 1.25, 1.48][i]);
  });
  return art;
}

Deck.scenes.cover = S => {
  const { h, words, pop, fade } = Deck, d = S.data, tl = S.tl, r = S.root;
  const num = h('div', 'cv-num', `<b>${d.day}.</b><span>gün</span>`);
  const title = h('div', 'cv-title');
  title.dataset.fit = '92-60';
  title.setAttribute('aria-label', Deck.plain(S.def.title));
  const tw = words(title, S.def.title);
  const art = coverSequence(tl);
  const q = h('div', 'cv-q', '<small>Bugünün sorusu</small><div class="qt"></div>');
  const qt = q.lastChild;
  qt.dataset.fit = '72-42';
  qt.setAttribute('aria-label', d.question);
  const question = words(qt, d.question);
  const tiles = h('div', 'cv-tiles');
  for (let i = 1; i <= (d.days || 3); i++) tiles.append(h('div', i === d.day ? 'on' : '', i));
  const cap = h('div', 'cv-cap', 'Üç günlük eğitim');
  r.append(num, title, art, q, tiles, cap);
  if (d.names) {
    const nm = h('div', 'cv-names', Deck.esc(d.names));
    r.append(nm);
    tl.fromTo(nm, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 0.9);
  }
  tl.fromTo(num, { opacity: 0, scale: 0.7, rotation: -6 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.7, ease: 'back.out(1.6)' }, 0.1);
  tl.fromTo(tw, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.09 }, 0.35);
  pop(tl, [...tiles.children], 0.9, { stagger: 0.12, y: 20 });
  fade(tl, cap, 1.4);
  S.beat(1);
  tl.to(art, { scale: 0.49, duration: 0.55, ease: 'power3.inOut' }, 'b1');
  tl.fromTo(q, { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.42, ease: 'power3.out' }, 'b1+=0.32');
  tl.fromTo(question, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.28, stagger: 0.065, ease: 'power2.out' }, 'b1+=0.51');
};
Deck.scenes.cover.nohead = true;
