(function () {
  'use strict';
  const ink = '#101C34', focus = '#FFE253', pale = '#DEEAFF', paper = '#FFFFFF', cobalt = '#194BDE';
  const txt = (x,y,s,size=38) => '<text x="'+x+'" y="'+y+'" font-family="Jakarta, sans-serif" font-size="'+size+'" font-weight="800" fill="'+ink+'">'+s+'</text>';
  const rect = (x,y,w,h,fill='white') => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" stroke="'+ink+'" stroke-width="6"/>';
  const line = (x1,y1,x2,y2,stroke=ink) => '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+stroke+'" stroke-width="7" stroke-linecap="round"/>';
  const scene = (S, body) => {
    S.root.style.setProperty('--a','#194BDE');
    const el = document.createElementNS('http://www.w3.org/2000/svg','svg');
    el.setAttribute('viewBox','0 0 1728 710');
    el.setAttribute('width','1728');el.setAttribute('height','710');
    el.innerHTML = body;S.stage.append(el);
    return id=>el.querySelector('#'+id);
  };
  Deck.scenes.story3_0 = S => {
    const $=scene(S,
      '<g id="old">'+rect(100,65,690,500)+rect(100,65,690,68,pale)+txt(135,113,'DÜNKÜ SOHBET',30)+
      rect(150,175,525,82,pale)+txt(175,227,'Portfolyo sitesi hazır.',33)+rect(210,290,525,82,focus)+txt(235,343,'Projeleri öne çıkar.',33)+'</g>'+
      '<g id="fresh">'+rect(890,65,690,500)+rect(890,65,690,68,paper)+txt(930,113,'YENİ SOHBET',30)+
      rect(950,175,525,82,pale)+txt(975,227,'İlk projeyi büyüt.',33)+
      '<g id="question">'+rect(1010,300,525,100,focus)+txt(1040,360,'Hangi site?',43)+'</g></g>'+
      '<g id="cross">'+line(210,190,680,480,'#C7332A')+line(680,190,210,480,'#C7332A')+'</g>');
    const {tl}=S;tl.set([$('fresh'),$('cross'),$('question')],{opacity:0});S.beat(1);
    tl.to($('old'),{scale:.82,transformOrigin:'50% 50%',opacity:.35,duration:.6},'b1');
    tl.to($('cross'),{opacity:1,duration:.3},'b1+=.2');
    tl.fromTo($('fresh'),{opacity:0,x:90},{opacity:1,x:0,duration:.6},'b1+=.2');
    S.beat(2);tl.fromTo($('question'),{opacity:0,scale:.7,transformOrigin:'50% 50%'},{opacity:1,scale:1,duration:.45,ease:'back.out(1.5)'},'b2');
  };
  Deck.scenes.story3_1 = S => {
    const $=scene(S,
      '<g>'+rect(190,70,560,490,pale)+txt(225,127,'OBSIDIAN',36)+rect(230,160,480,340)+txt(260,215,'proje.md',38)+
      '<g id="writing">'+txt(260,285,'Portfolyo sitesi',35)+txt(260,345,'İlk ekranda 3 proje',35)+txt(260,405,'İzinli görseller',35)+'</g></g>'+
      '<g id="hand"><path d="M1090 100 L1148 157 L850 455 L785 476 L802 410 Z" fill="'+focus+'" stroke="'+ink+'" stroke-width="7"/><path d="M1090 100 L1148 157 L1181 124 L1122 67 Z" fill="'+focus+'" stroke="'+ink+'" stroke-width="7"/></g>'+
      '<g id="saved">'+rect(1010,485,400,85,paper)+txt(1040,540,'Proje notu kaydedildi',31)+'</g>');
    const {tl}=S;tl.set([$('writing'),$('saved')],{opacity:0});S.beat(1);
    tl.fromTo($('writing'),{clipPath:'inset(0 100% 0 0)',opacity:1},{clipPath:'inset(0 0% 0 0)',duration:1.4,ease:'none'},'b1');
    tl.fromTo($('hand'),{x:-100,y:-150},{x:0,y:0,duration:1.4,ease:'none'},'b1');
    S.beat(2);tl.to($('hand'),{x:200,y:-210,opacity:0,duration:.5},'b2');tl.fromTo($('saved'),{opacity:0,scale:.8,transformOrigin:'50% 50%'},{opacity:1,scale:1,duration:.45},'b2+=.25');
  };
  Deck.scenes.story3_2 = S => {
    const $=scene(S,
      rect(70,90,470,410,pale)+txt(115,155,'proje.md',42)+txt(115,240,'[[Kararlar]]',39)+txt(115,315,'[[Görevler]]',39)+
      line(540,290,960,290,'#194BDE')+
      rect(960,90,650,410)+rect(960,90,650,70,pale)+txt(1000,138,'Kararlar.md',32)+
      '<g id="details">'+txt(1010,250,'İlk ekranda 3 proje',40)+txt(1010,330,'Telefonda tek sütun',39)+'</g>'+
      '<circle id="cursor" cx="190" cy="390" r="22" fill="'+focus+'" stroke="'+ink+'" stroke-width="5"/>'+
      '<g id="check"><path d="M1310 410 l30 30 70 -80" fill="none" stroke="'+cobalt+'" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/></g>');
    const {tl}=S;tl.set([$('details'),$('check')],{opacity:0});S.beat(1);
    tl.to($('cursor'),{x:890,y:30,duration:1,ease:'power2.inOut'},'b1');tl.to($('cursor'),{opacity:0,duration:.2},'b1+=.85');
    tl.fromTo($('details'),{opacity:0,x:35},{opacity:1,x:0,duration:.5},'b1+=.5');
    S.beat(2);tl.fromTo($('check'),{opacity:0,scale:.5,transformOrigin:'50% 50%'},{opacity:1,scale:1,duration:.45,ease:'back.out(1.6)'},'b2');
  };
  Deck.scenes.story3_3 = S => {
    const $=scene(S,
      '<g>'+rect(65,215,350,175,focus)+txt(115,290,'ARDA',43)+txt(115,345,'Karar verir',30)+'</g>'+
      '<g>'+rect(590,190,430,225,pale)+txt(645,275,'CLAUDE CODE',37)+txt(645,335,'Görevleri ayırır',32)+'</g>'+
      '<g id="route">'+line(415,300,590,300)+line(1020,300,1170,120)+line(1020,300,1170,300)+line(1020,300,1170,480)+'</g>'+
      '<g id="roles">'+rect(1170,60,390,120,focus)+txt(1220,135,'YAZAR',38)+rect(1170,240,390,120,pale)+txt(1220,315,'KODCU',38)+rect(1170,420,390,120,paper)+txt(1220,495,'DENETÇİ',38)+'</g>'+
      '<circle id="signal" cx="420" cy="300" r="22" fill="'+focus+'" stroke="'+ink+'" stroke-width="5"/>');
    const {tl}=S;tl.set([$('route'),$('roles')],{opacity:0});S.beat(1);
    tl.to($('signal'),{x:360,duration:.8,ease:'power1.inOut'},'b1');tl.to($('route'),{opacity:1,duration:.5},'b1+=.4');
    S.beat(2);tl.fromTo($('roles'),{opacity:0,x:-90},{opacity:1,x:0,duration:.65,ease:'power3.out'},'b2');tl.to($('signal'),{x:750,duration:.6},'b2');
  };
  Deck.scenes.story3_4 = S => {
    const $=scene(S,
      '<g id="invite">'+rect(60,110,430,185,focus)+txt(100,180,'YAZAR',31)+txt(100,240,'metin.md',42)+'</g>'+
      '<g id="style">'+rect(60,390,430,185,pale)+txt(100,460,'KODCU',31)+txt(100,520,'style.css',42)+'</g>'+
      '<g id="audit">'+rect(600,235,430,185,paper)+txt(640,305,'DENETÇİ',31)+txt(640,365,'Kontrol planı',38)+'</g>'+
      '<g id="joined">'+rect(1190,175,470,310,focus)+txt(1230,260,'BİRLEŞEN İŞ',35)+txt(1230,335,'Son kontrol',46)+
      '<path d="M1500 375 l25 25 50 -70" fill="none" stroke="'+ink+'" stroke-width="12" stroke-linecap="round"/></g>'+
      '<g id="paths">'+line(490,200,600,290)+line(490,480,600,365)+line(1030,325,1190,325)+'</g>');
    const {tl}=S;tl.set([$('audit'),$('joined'),$('paths')],{opacity:0});S.beat(1);
    tl.fromTo($('audit'),{opacity:0,y:50},{opacity:1,y:0,duration:.55},'b1');tl.to($('paths'),{opacity:1,duration:.4},'b1');
    S.beat(2);tl.to($('invite'),{x:90,duration:.5},'b2');tl.to($('style'),{x:90,duration:.5},'b2');
    tl.fromTo($('joined'),{opacity:0,scale:.7,transformOrigin:'50% 50%'},{opacity:1,scale:1,duration:.65,ease:'back.out(1.2)'},'b2+=.2');
  };
  Deck.scenes.story3_5 = S => {
    const $=scene(S,
      '<defs><clipPath id="phoneClip"><rect x="130" y="78" width="490" height="510"/></clipPath></defs>'+
      '<rect x="110" y="55" width="530" height="560" rx="30" fill="#101C34"/>'+
      '<rect x="130" y="78" width="490" height="510" fill="white"/>'+
      '<g clip-path="url(#phoneClip)"><g id="mobileProjects">'+
      rect(160,130,220,160,focus)+txt(185,220,'Gezgin',30)+
      rect(400,130,220,160,pale)+txt(425,220,'Okuma Kulübü',25)+
      rect(640,130,220,160,pale)+txt(665,220,'Bütçe Defteri',26)+'</g>'+
      '<g id="stackedProjects">'+rect(165,105,420,125,focus)+txt(190,180,'Gezgin',30)+
      rect(165,255,420,125,pale)+txt(190,330,'Okuma Kulübü',25)+
      rect(165,405,420,125,pale)+txt(190,480,'Bütçe Defteri',26)+'</g></g>'+
      '<g id="overflow">'+line(585,100,585,310,'#C7332A')+txt(660,205,'Ekrana sığmıyor',38)+'</g>'+
      '<g id="fix">'+txt(800,300,'Kodcu tek sütuna aldı',42)+'</g>'+
      '<g id="stamp">'+rect(800,420,720,105,focus)+txt(830,486,'Denetçi kontrolü · Arda onayı',35)+'</g>');
    const {tl}=S;
    tl.set([$('stackedProjects'),$('fix'),$('stamp')],{opacity:0});
    S.beat(1);
    tl.to($('mobileProjects'),{opacity:0,x:-120,duration:.45},'b1');
    tl.to($('overflow'),{opacity:0,duration:.3},'b1');
    tl.fromTo($('stackedProjects'),{opacity:0,y:40},{opacity:1,y:0,duration:.55},'b1+=.25');
    tl.fromTo($('fix'),{opacity:0,x:30},{opacity:1,x:0,duration:.4},'b1+=.4');
    S.beat(2);
    tl.fromTo($('stamp'),{opacity:0,scale:1.3,transformOrigin:'50% 50%'},{opacity:1,scale:1,duration:.45,ease:'back.out(1.7)'},'b2');
  };
})();
