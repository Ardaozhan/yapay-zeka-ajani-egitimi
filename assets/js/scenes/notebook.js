Deck.scenes.notebook = S => {
  const { data, stage, tl } = S;
  const { h, esc } = Deck;
  const lines = Array.from({ length: 6 }, (_, i) =>
    '<path d="M602 ' + (221 + 61 * i) + 'h394" stroke="var(--line)" stroke-width="4"/>').join('');

  // Keep the nib and each ink stroke on the same coordinates, including when seeking backwards.
  const zero = x => [[x, 164], [x + 27, 164], [x + 27, 205], [x, 205], [x, 164]];
  const strokes = [
    [[630, 174], [644, 164], [644, 205]],
    [[699, 164], [670, 164], [670, 183], [698, 183], [698, 205], [668, 205]],
    [[719, 203], [719, 205]], zero(740), zero(787)
  ];
  const segments = strokes.flatMap(points => points.slice(1).map(([x, y], i) =>
    ({ x, y, start: points[i] })));
  const ink = segments.map(({ start: [x, y] }) =>
    `<line x1="${x}" y1="${y}" x2="${x}" y2="${y}" opacity="0"/>`).join('');
  const art = h('div', 'notebook-film', `
    <svg viewBox="0 0 1728 710" width="1728" height="710" stroke="var(--ink)" stroke-width="7"
      stroke-linejoin="round" stroke-linecap="round" fill="none" role="img"
      aria-label="Defter açılır. Plana 15.00 yazılır ve Kitap Buluşması başlığı belirir.">
      <path fill="var(--sky)" d="M550 24h512v542H550Z"/>
      <path fill="white" d="M550 40h490v504H550Z"/>
      <text x="600" y="115" stroke="none" fill="var(--ink)" font-weight="800" font-size="48">Plan</text>
      ${lines}
      <g class="ink" stroke="#1F5FE0" stroke-width="8">${ink}</g>
      <g transform="translate(550 0)">
        <g class="leaf" transform="scale(1 1)">
          <path fill="var(--yel)" d="M0 24h512v542H0Z"/>
          <g class="label">
            <path fill="white" d="M75 120h362v152H75Z"/>
            <path d="M120 174h264m-264 48h162"/>
            <path d="M467 26v538" stroke-width="22" stroke="var(--ink)"/>
          </g>
        </g>
      </g>
      <g class="rings" stroke-width="11">
        ${Array.from({ length: 7 }, (_, i) => `<path d="M527 ${83 + 70 * i}h46"/>`).join('')}
      </g>
      <g class="hand" transform="translate(1054 395)">
        <path fill="#FFBD91" d="M57 122L-6 52Q-27 30-48 1Q-62-23-38-28L-2-5V-82Q0-112 25-100L37-58Q53-78 71-51Q91-63 104-33Q128-43 131-9L126 80L154 127L85 170Z"/>
        <path d="M37-58l5 41m29-34 3 34m30-16 1 29"/>
        <path fill="var(--lil)" d="M42 136l109-64 99 174H109Z"/>
      </g>
      <g class="pencil" transform="translate(630 174)">
        <path fill="var(--pink)" d="M0 0L18-55 139-176 176-139 55-18Z"/>
        <path fill="white" d="M0 0L18-55 55-18Z"/>
        <path fill="var(--ink)" d="M0 0L6-18 18-6Z"/>
        <path d="M113-150l37 37"/>
      </g>
      <g class="headline" fill="var(--ink)" stroke="none" font-weight="800" font-size="76">
        <text x="87" y="272">Kitap</text>
        <text x="87" y="365">Buluşması</text>
      </g>
      <g stroke="none" fill="var(--ink)" font-size="36" font-weight="700">
        <text x="36" y="656">0:00</text>
        <text x="977" y="656">0:06</text>
      </g>
      <path d="M155 644H943" stroke="var(--line)" stroke-width="16"/>
      <path class="clock" d="M155 644H943" stroke="#5B3DF0" stroke-width="16"
        pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
    </svg>`);
  stage.append(art);
  const el = name => art.querySelector('.' + name);
  const script = side => {
    const block = h('div', '', '<strong style="color:#5B3DF0;font-size:38px">' + esc(side.label) +
      '</strong>' + side.items.map(t => '<div style="margin-top:20px">' + esc(t) + '</div>').join(''));
    block.style.cssText = 'position:absolute;left:1198px;top:36px;width:526px;font-size:44px;font-weight:700;line-height:1.22';
    stage.append(block);
    return block;
  };
  const first = script(data.left), last = script(data.right);
  const verdict = h('div', '', esc(data.verdict));
  verdict.style.cssText = 'position:absolute;left:1198px;top:454px;width:526px;font-size:42px;font-weight:800;line-height:1.2;color:#5B3DF0';
  stage.append(verdict);
  const slide = (target, at) => tl.fromTo(target, { opacity: 0, y: 26 },
    { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }, at);
  slide(first, 0);
  const hand = el('hand'), leaf = el('leaf');
  tl.fromTo(hand, { attr: { transform: 'translate(1054 650)' }, opacity: 0 },
    { attr: { transform: 'translate(1054 395)' }, opacity: 1, duration: 0.5 }, 0.1);
  tl.to(leaf, { attr: { transform: 'scale(-1 1)' }, duration: 1.5, ease: 'power2.inOut' }, 0.6);
  tl.to(hand, { attr: { transform: 'translate(46 395)' }, duration: 1.5, ease: 'power2.inOut' }, 0.6);
  tl.set(el('label'), { opacity: 0 }, 1.35);
  tl.to(hand, { attr: { transform: 'translate(46 640)' }, opacity: 0, duration: 0.5 }, 2.1);
  tl.to(el('clock'), { attr: { 'stroke-dashoffset': 0.5 }, duration: 3, ease: 'none' }, 0);
  S.beat(1);
  tl.to(first, { opacity: 0, duration: 0.15 }, 'b1');
  slide(last, 'b1+=0.16');
  const pencil = el('pencil');
  tl.fromTo(pencil, { opacity: 0 }, { opacity: 1, duration: 0.18 }, 'b1');
  const marks = el('ink').children;
  segments.forEach(({ x, y, start: [sx, sy] }, i) => {
    const at = 'b1+=' + (0.22 + i * 0.1);
    tl.set(pencil, { attr: { transform: `translate(${sx} ${sy})` } }, at);
    tl.set(marks[i], { attr: { opacity: 1 } }, at);
    tl.to(marks[i], { attr: { x2: x, y2: y }, duration: 0.1, ease: 'none' }, at);
    tl.to(pencil, { attr: { transform: `translate(${x} ${y})` }, duration: 0.1, ease: 'none' }, at);
  });
  tl.to(pencil, { opacity: 0, duration: 0.2 }, 'b1+=1.85');
  tl.fromTo(el('headline').children, { opacity: 0, attr: { x: 58 } },
    { opacity: 1, attr: { x: 87 }, duration: 0.4, stagger: 0.15 }, 'b1+=1.9');
  tl.to(el('clock'), { attr: { 'stroke-dashoffset': 0 }, duration: 3, ease: 'none' }, 'b1');
  S.beat(2);
  slide(verdict, 'b2');
};
