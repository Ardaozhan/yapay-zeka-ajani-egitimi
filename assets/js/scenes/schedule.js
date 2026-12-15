Deck.scenes.schedule = S => {
  const { h } = Deck, { stage, data, tl } = S;
  const time = data.right.items[0].match(/\d{2}\.\d{2}/)[0];
  const box = (parent, css, text = '') => {
    const el = h('div');
    el.style.cssText = css;
    el.textContent = text;
    parent.append(el);
    return el;
  };
  const clock = box(stage, 'position:absolute;left:0;top:44px;width:730px;text-align:center;font-weight:800');
  const titleStyle = 'position:absolute;left:0;top:0;width:100%;font-size:58px;line-height:1.2';
  const initial = box(clock, titleStyle, data.left.label);
  const confirmed = box(clock, titleStyle, data.right.label);
  const display = box(clock, 'position:absolute;top:108px;width:100%;height:244px;display:flex;align-items:center;justify-content:center;gap:10px;background:var(--ink)');
  display.setAttribute('aria-hidden', 'true');
  const flips = [];
  for (const digit of time) {
    if (digit === '.') {
      box(display, 'font-size:112px;color:white;line-height:1', '.');
      continue;
    }
    const cell = box(display, 'width:146px;height:208px;position:relative;perspective:660px');
    // The falling top half reveals the new number above the hinge first.
    function half(top, value, color) {
      const panel = box(cell, 'position:absolute;left:0;width:100%;height:102px;overflow:hidden;background:' + color +
        (top ? ';top:0;transform-origin:50% 104px' : ';bottom:0;transform-origin:50% -2px'));
      box(panel, 'position:absolute;left:0;width:100%;font:600 188px/208px var(--mono);top:' + (top ? 0 : -106) + 'px', value);
      return panel;
    }
    half(true, digit, 'var(--yel)');
    half(false, '-', 'white');
    flips.push([half(true, '-', 'white'), half(false, digit, 'var(--yel)')]);
  }
  const noteStyle = 'position:absolute;top:398px;width:100%;font-size:39px;line-height:1.28;font-weight:600';
  const pending = box(clock, noteStyle, data.left.items[0]);
  const ready = box(clock, noteStyle, data.right.items[1]);
  const sheets = [], stamps = [], drafts = [];
  ['Metin', 'Sayfa', 'Kontrol'].forEach((name, i) => {
    const row = box(stage, 'position:absolute;left:838px;top:' + (20 + i * 184) + 'px;width:880px;height:158px');
    row.innerHTML = '<svg aria-hidden="true" viewBox="0 0 880 158" width="880" height="158" fill="white" stroke="var(--ink)" stroke-width="5"><path d="M3 3H811L877 69V155H3Z"/><path d="M811 3V69H877Z" fill="' +
      ['var(--pink)', 'var(--sky)', 'var(--lil)'][i] + '"/><path d="M42 54H118M42 79H118M42 104H90" fill="none" stroke-width="9"/></svg>';
    box(row, 'position:absolute;left:156px;top:0;font-size:52px;font-weight:800;line-height:158px', name);
    const mark = 'position:absolute;left:540px;top:35px;width:224px;text-align:center;line-height:78px;font-weight:800;';
    drafts.push(box(row, mark + 'font-size:42px;color:var(--mute);border:4px dashed var(--mute)', 'Taslak'));
    stamps.push(box(row, mark + 'font:600 52px/78px var(--mono);background:var(--mint);border:5px solid var(--ink)', time));
    sheets.push(row);
  });
  const verdict = box(stage, 'position:absolute;bottom:0;width:100%;text-align:center;font-size:48px;line-height:102px;background:var(--ink);color:white;font-weight:700', data.verdict);
  tl.fromTo(clock, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45 }, 0);
  tl.fromTo(sheets, { opacity: 0, x: 72 }, { opacity: 1, x: 0, duration: 0.42, stagger: 0.13, ease: 'power3.out' }, 0.22);
  S.beat(1);
  tl.to([initial, pending], { opacity: 0, duration: 0.18 }, 'b1');
  tl.fromTo(confirmed, { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.3 }, 'b1+=0.18');
  flips.forEach(([upper, lower], i) => {
    const start = 0.16 + i * 0.12;
    tl.to(upper, { rotationX: -90, duration: 0.21, ease: 'power2.in' }, 'b1+=' + start);
    tl.fromTo(lower, { rotationX: 90 }, { rotationX: 0, duration: 0.28, ease: 'bounce.out' }, 'b1+=' + (start + 0.21));
  });
  tl.fromTo(ready, { opacity: 0 }, { opacity: 1, duration: 0.25 }, 'b1+=1');
  tl.to(drafts, { opacity: 0, duration: 0.12, stagger: 0.23 }, 'b1+=1.1');
  tl.fromTo(stamps, { opacity: 0, rotation: -14, scale: 1.65 }, { opacity: 1, rotation: -4, scale: 1, duration: 0.28, stagger: 0.23, ease: 'back.out(2)' }, 'b1+=1.21');
  S.beat(2);
  tl.fromTo(verdict, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.55, ease: 'power3.inOut' }, 'b2');
};
