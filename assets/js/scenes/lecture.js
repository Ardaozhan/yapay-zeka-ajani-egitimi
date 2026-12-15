(() => {
  'use strict';
  if (new URLSearchParams(location.search).get('d') === 'sample') return;
  document.documentElement.dataset.lecture = '1';
  const { h, esc, scenes } = Deck;
  const ink = '#101C34', blue = '#194BDE', yellow = '#FFE253';
  const paper = (x, y, width, height, fill = 'white') =>
    '<rect x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'" fill="'+fill+'"/>';
  const label = (x, y, value, size = 35) =>
    '<text x="'+x+'" y="'+y+'" stroke="none" fill="'+ink+'" font-weight="800" font-size="'+size+'">'+esc(value)+'</text>';
  const pen = (d, color = blue) =>
    '<path class="trace" pathLength="1" stroke-dasharray="1 1" stroke-width="12" stroke="'+color+'" stroke-linecap="round" d="'+d+'"/>';
  function notebook() {
    const rows = ['Oku', 'Uygula', 'Doğrula'].map((title, i) => {
      const y = 253 + i * 106;
      return '<g class="piece">'+paper(114,y,52,52)+label(205,y+40,title,41)+
        pen('M123 '+(y+24)+'l16 18 42-58')+'</g>';
    }).join('');
    const rings = [146,242,338,434,530].map(x =>
      '<path d="M'+x+' 64v70" stroke-width="16" stroke-linecap="round"/>').join('');
    return '<g transform="rotate(-6 345 350)">'+paper(67,97,550,528)+
      paper(67,97,550,112,yellow)+rings+label(113,181,'Ajan döngüsü',43)+rows+'</g>';
  }
  function webpage() {
    return '<g transform="rotate(4 340 330)">'+paper(35,108,615,480)+
      paper(35,108,615,76,yellow)+'<path d="M73 147h35m24 0h35m25 0h35"/>'+
      '<g class="piece">'+label(72,265,'Proje Vitrini',47)+
      label(74,324,'Tümü · Web · Veri',34)+'</g><g class="piece">'+
      paper(488,218,118,128,yellow)+
      label(512,298,'3',54)+'</g><g class="piece">'+paper(74,380,530,135)+
      label(98,435,'profil.md -> index.html',33)+label(98,486,'Planla · Üret · Test et',30)+
      pen('M528 419l19 20 33-37')+'</g></g>';
  }
  function branching() {
    const tasks = ['Yazar','Kodcu','Denetçi'].map((task, i) => {
      const y = 92 + 205 * i;
      return pen('M260 356H305V'+(y+60)+'H385','white')+
        '<g class="piece">'+paper(385,y,263,120,i===2?yellow:'white')+label(412,y+76,task,42)+'</g>';
    }).join('');
    return tasks+paper(16,271,245,170,yellow)+label(46,342,'Ana',45)+label(46,399,'ajan',45);
  }
  function fit(node, range) {
    node.dataset.fit = range;
    return node;
  }
  scenes.cover = S => {
    const { root, tl, data } = S;
    const day = Number(data.day);
    const dayText = h('div','lecture-day',day+'. gün');
    const title = h('div','lecture-title');
    title.setAttribute('aria-label',S.def.title);
    const lines = ['Nitelikli','Yapay Zekâ','Ajanı Kullanımı'];
    for (const line of lines) title.append(h('span','',line));
    const names = h('div','lecture-names',esc(data.names));
    const question = fit(h('div','lecture-question',esc(data.question)),'54-40');
    const diagram = [notebook,webpage,branching][day-1]();
    const art = h('div','lecture-art','<svg aria-hidden="true" viewBox="0 0 685 730" fill="none" stroke="'+ink+'" stroke-width="7" stroke-linejoin="round">'+diagram+'</svg>');
    root.append(dayText,title,art,question,names);
    tl.fromTo([dayText,...title.children,names],{opacity:0,y:22},{opacity:1,y:0,duration:.45,stagger:.09},0);
    tl.fromTo(art,{opacity:0,x:44},{opacity:1,x:0,duration:.55},.1);
    tl.fromTo(art.querySelectorAll('.piece'),{opacity:0,y:15},{opacity:1,y:0,stagger:.14,duration:.38},.43);
    S.beat(1);
    tl.fromTo(art.querySelectorAll('.trace'),{strokeDashoffset:1},{strokeDashoffset:0,duration:.42,stagger:.13},'b1');
    tl.fromTo(question,{opacity:0,x:-22},{opacity:1,x:0,duration:.46},'b1+=.14');
  };
  scenes.cover.nohead = true;
  scenes.recap = S => {
    const { root, tl, data } = S;
    const title = fit(h('div','lecture-summary',esc(S.def.title)),'90-60');
    const list = h('div','lecture-points');
    data.points.forEach((point,i) => {
      const row = h('div','lecture-point');
      row.append(h('b','','0'+(i+1)),fit(h('span','',esc(point)),'57-39'));
      list.append(row);
    });
    const next = h('div','lecture-next');
    next.append(h('b','',window.DECK.slides[0].data.day===3?'İlk adım':'Yarın'),fit(h('span','',esc(data.next)),'46-35'));
    root.append(title,list,next);
    tl.fromTo(title,{opacity:0,y:20},{opacity:1,y:0,duration:.4},0);
    [...list.children,next].forEach((el,i) => {
      if(i) S.beat(i);
      tl.fromTo(el,{opacity:0,x:-35},{opacity:1,x:0,duration:.48,ease:'power3.out'},i?'b'+i:.23);
    });
  };
  scenes.recap.nohead = true;
})();

