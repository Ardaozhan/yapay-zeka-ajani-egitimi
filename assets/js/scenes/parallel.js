Deck.scenes.parallel = S => {
  const { stage, tl, data } = S;
  const { h, esc, pop, typed } = Deck;
  const paper = (art, color) => `<svg aria-hidden="true" viewBox="0 0 120 140" fill="none"
    stroke="var(--ink)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    <path fill="${color}" d="M6 6h76l32 32v96H6Z"/>
    <path fill="white" d="M82 6v32h32Z"/>${art}</svg>`;
  const source = h('div', 'flow-origin', paper(
    '<path d="M25 39h32M25 65h8m13 0h46M25 86h8m13 0h46M25 107h8m13 0h46"/>',
    'var(--yel)') + '<strong>' + esc(data.source) + '</strong>');
  const result = h('div', 'flow-result', paper(
    '<path d="M27 78l23 23 42-47" stroke-width="11" />',
    'var(--mint)') + '<strong>' + esc(data.result) + '</strong>');
  const art = [
    'M23 68h17l47-19v54L40 84H23ZM40 84l6 23h13l-4-17M40 68v16',
    'M44 57L23 78l21 21M76 57l21 21-21 21M66 54l-12 48',
    'M39 65c0-24 43-24 43 0 0 16-22 14-22 28M60 107v2'
  ];
  const colors = ['var(--pink)', 'var(--sky)', 'var(--lil)'];
  const lines = h('div', 'flow-lines');
  const paths = [];
  const jobs = data.jobs.map((job, i) => {
    const y = 355 + (i - 1) * 232;
    const route = (side, d) => `<path class="${side}" d="${d}" pathLength="1"
      stroke-dasharray="1" stroke="${colors[i]}" />`;
    paths.push(route('fork', `M330 355C435 355 408 ${y} 520 ${y}`),
      route('join', `M1198 ${y}C1310 ${y} 1283 355 1388 355`));
    const row = h('div', 'flow-job', paper('<path d="' + art[i] + '"/>', colors[i])
      + '<div><strong>' + esc(job.task) + '</strong><div class="mono"></div></div>');
    row.style.top = y - 85 + 'px';
    stage.append(row);
    return row;
  });
  lines.innerHTML = `<svg aria-hidden="true" viewBox="0 0 1728 710" fill="none"
    stroke-width="12" stroke-linecap="round">${paths.join('')}</svg>`;
  stage.append(lines, source, result);
  const trace = (selector, at) => tl.fromTo(lines.querySelectorAll(selector),
    { opacity: 0, strokeDashoffset: 1 },
    { opacity: 1, strokeDashoffset: 0, duration: 0.48, ease: 'power2.inOut' }, at);

  tl.fromTo(source, { x: 704, scale: 1.1, opacity: 0, y: 30 },
    { scale: 1.35, opacity: 1, y: 0, duration: 0.52, ease: 'back.out(1.3)' }, 0);
  S.beat(1);
  tl.to(source, { x: 0, scale: 1, duration: 0.54, ease: 'power3.inOut' }, 'b1');
  trace('.fork', 'b1+=0.45');
  pop(tl, jobs, 'b1+=0.78', { y: 16, d: 0.4 });
  jobs.forEach((row, i) => typed(tl, row.querySelector('.mono'), 'b1+=1.05', 0.51, data.jobs[i].file));
  S.beat(2);
  trace('.join', 'b2');
  pop(tl, result, 'b2+=0.4', { y: 18, d: 0.48 });
};
