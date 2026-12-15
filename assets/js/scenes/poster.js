Deck.scenes.poster = S => {
  const { stage, tl, data } = S;
  const { h, esc } = Deck;
  const phone = h('div', 'poster-phone', `
    <svg viewBox="0 0 428 700" width="428" height="700" aria-hidden="true">
      <rect width="428" height="700" rx="48" fill="var(--ink)"/>
      <rect x="14" y="14" width="400" height="672" rx="36" fill="white"/>
      <path d="M160 28h108M150 669h128" stroke="var(--ink)" stroke-width="8" stroke-linecap="round"/>
      <path fill="var(--yel)" d="M14 49h400v407H14z"/>
      <g fill="var(--ink)" font-weight="800" font-size="49" letter-spacing="-2">
        <text x="40" y="111">Kitap</text>
        <text x="40" y="164">Buluşması</text>
      </g>
      <g stroke="var(--ink)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
        <g transform="rotate(-9 186 316)">
          <path fill="var(--lil)" d="M65 195h214v237H65z"/>
          <path fill="white" d="M65 195h204v226H65z"/>
          <path d="M54 223h22m-22 37h22m-22 37h22m-22 37h22m-22 37h22"/>
          <text x="102" y="249" font-size="34" fill="var(--ink)" stroke="none" font-weight="800">Kitap</text>
          <path d="M104 274h129m-129 41h129m-129 41h129m-129 41h129" stroke="#b5b9d1" stroke-width="3"/>
          <path d="M108 302q12-35 13-5t23-6q1 16 25 4l17-2" fill="none" stroke="#5135d3"/>
        </g>
        <path fill="#ffa583" d="M342 340l-39-75q-5-11-22-14l-42-6q-25-3-24 20l7 53q3 18 29 11l10 16q10 16 40 18l21 26z"/>
        <path fill="var(--mint)" d="M190 293l16-33 121-92 15 20-120 91z"/>
        <path d="M206 260l16 19"/>
        <path fill="#ffa583" d="M285 307l-44-39q-19-15-29-1t13 32l24 24"/>
        <path fill="var(--sky)" d="M414 354l-54-48-78 75 71 75h61" stroke-linecap="butt"/>
      </g>
      <g fill="var(--ink)" font-size="36" font-weight="800">
        <text x="38" y="540">Cuma</text>
        <text x="38" y="607" font-size="32">Okul kütüphanesi</text>
      </g>
    </svg>`);
  phone.style.cssText = 'position:absolute;left:105px;top:5px;width:428px;height:700px';
  const time = h('div', '', '15.00');
  time.style.cssText = 'position:absolute;left:178px;top:474px;width:212px;height:86px;text-align:center;font:800 68px/86px Jakarta;letter-spacing:-.04em;transform-origin:center';
  const handles = h('div');
  handles.style.cssText = 'position:absolute;inset:0;outline:3px solid #1f5fe0';
  for (const x of [0, 100]) for (const y of [0, 100]) {
    const handle = h('i');
    handle.style.cssText = `position:absolute;left:${x}%;top:${y}%;transform:translate(-50%,-50%);width:13px;height:13px;border:3px solid #1f5fe0;background:white`;
    handles.append(handle);
  }
  time.append(handles);
  phone.append(time);
  stage.append(phone);
  const blocks = [data.left, data.right].map((part, i) => {
    const block = h('div', '', `<div style="color:var(--a);font-size:38px;margin-bottom:18px">${esc(part.label)}</div>`);
    block.style.cssText = `position:absolute;left:680px;top:${i ? 245 : 45}px;width:1030px;font:800 56px/1.3 Jakarta;letter-spacing:-.025em`;
    for (const line of part.items) block.append(h('div', '', esc(line)));
    stage.append(block);
    return block;
  });
  const verdict = h('div', '', esc(data.verdict));
  verdict.style.cssText = 'position:absolute;left:680px;top:550px;font:800 45px/1.25 Jakarta;background:var(--mint);padding:18px 24px';
  stage.append(verdict);
  const cursor = Deck.cursor(stage, 603, 621);
  tl.fromTo(phone, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: .45 }, 0);
  tl.set(time, { scale: .36 }, 0);
  tl.fromTo(blocks[0], { opacity: 0 }, { opacity: 1, duration: .35 }, .2);
  Deck.curShow(tl, cursor, .42);
  // Cursor tip follows the bottom-right handle around the fixed centre (389,522).
  Deck.curMove(tl, cursor, 421, 534, .45, .55);
  Deck.curClick(tl, cursor, 1);
  tl.fromTo(handles, { opacity: 0 }, { opacity: 1, duration: .15 }, 1);
  S.beat(1);
  tl.fromTo(blocks[1].children, { opacity: 0, x: 25 }, { opacity: 1, x: 0, stagger: .19, duration: .36 }, 'b1');
  tl.to(blocks[1].children[1], { color: '#5135d3', duration: .32 }, 'b1+=0.4');
  tl.to(time, { scale: 1, duration: .85, ease: 'power2.inOut' }, 'b1+=0.52');
  Deck.curMove(tl, cursor, 489, 561, 'b1+=0.52', .85);
  S.beat(2);
  tl.to([handles, cursor], { opacity: 0, duration: .22 }, 'b2');
  tl.to(phone, { scale: .88, duration: .5, ease: 'power2.inOut' }, 'b2');
  tl.fromTo(verdict, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .42 }, 'b2+=0.36');
};
