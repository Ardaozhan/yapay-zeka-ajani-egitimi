(function(){
  const NS='http://www.w3.org/2000/svg';
  const wrap=(S,svg)=>{S.root.style.setProperty('--a','#1F5FE0');const e=Deck.h('div');e.style.cssText='position:absolute;inset:0';e.innerHTML=svg;S.stage.append(e);return q=>e.querySelector(q)};
  const begin=(tl,node)=>tl.fromTo(node,{opacity:0,y:28},{opacity:1,y:0,duration:.5},0);
  const base=(body)=>'<svg viewBox="0 0 1728 710" width="1728" height="710" fill="none" stroke="#15162B" stroke-width="5" stroke-linejoin="round" xmlns="'+NS+'">'+body+'</svg>';
  const text=(x,y,s,size=35)=>'<text x="'+x+'" y="'+y+'" stroke="none" fill="#15162B" font-family="Jakarta,sans-serif" font-size="'+size+'" font-weight="700">'+s+'</text>';
  Deck.scenes.story1message=S=>{
    const q=wrap(S,base('<rect x="335" y="10" width="1058" height="690" rx="24" fill="#fff"/><path d="M335 80h1058" stroke-width="5"/>'+text(375,56,'Sohbet',30)+'<g id="long"><path fill="#DDEBFF" d="M670 118h660v230H670z"/>'+text(700,174,'Cuma günü okul kütüphanesinde',32)+text(700,222,'saat 15.00’te kitap okuyacağız.',32)+text(700,270,'Herkes sevdiği kitabı getirsin.',32)+'</g><g id="short"><path fill="#D8F5E9" d="M390 410h700v166H390z"/>'+text(420,466,'Cuma 15.00 · Okul kütüphanesi',34)+text(420,520,'Kitabını getir, birlikte okuyalım!',34)+'</g>'));
    begin(S.tl,q('svg'));S.tl.set(q('#short'),{opacity:0},0);S.beat(1);S.tl.to(q('#long'),{scale:.76,x:190,y:20,transformOrigin:'center',duration:.8},'b1');S.beat(2);S.tl.fromTo(q('#short'),{opacity:0,y:60},{opacity:1,y:0,duration:.7},'b2');
  };
  Deck.scenes.story1folder=S=>{
    const q=wrap(S,base('<rect x="50" y="65" width="650" height="530" fill="#fff"/><path d="M50 130h650"/>'+text(80,110,'Sohbet',30)+'<path d="M95 190h545v185H95z" fill="#DDEBFF"/>'+text(125,250,'Davet metni hazır.',38)+text(125,308,'Cuma · 15.00',35)+'<g id="folder"><path d="M940 170h260l60 60h320v370H940z" fill="#C98900"/><path id="inside" d="M965 255h585v295H965z" fill="#fff"/>'+'<g id="folder-empty">'+text(1120,340,'Bu klasör boş',37)+'</g>'+'<path id="front" d="M915 385h690l-50 225H965z" fill="#FFC531"/></g>'));
    begin(S.tl,q('svg'));S.tl.set(q('#folder-empty'),{opacity:0},0);S.beat(1);S.tl.to(q('#folder'),{x:-70,duration:.6},'b1');S.beat(2);S.tl.to(q('#front'),{scaleY:.38,transformOrigin:'center bottom',duration:.8},'b2');S.tl.to(q('#folder-empty'),{opacity:1,duration:.3},'b2+=.4');
  };
  Deck.scenes.story1permission=S=>{
    const q=wrap(S,base('<path d="M870 195h235l55 55h330v350H870z" fill="#FFC531"/>'+text(1010,550,'Etkinlik klasörü',36)+'<g id="permission-paper"><path d="M160 205h300v360H160z" fill="#fff"/><path d="M200 310h190M200 355h190M200 400h130"/>'+text(190,265,'duyuru.md',34)+'</g><g id="lock"><path id="shackle" d="M610 305v-55a82 82 0 0 1 164 0v55" stroke-width="22" stroke-linecap="round"/><path d="M590 305h205v190H590z" fill="#FF7AA8"/><circle cx="692" cy="385" r="17" fill="#15162B"/></g>'));
    begin(S.tl,q('svg'));S.beat(1);S.tl.to(q('#shackle'),{y:-55,rotation:-25,transformOrigin:'right bottom',duration:.8},'b1');S.beat(2);S.tl.to(q('#permission-paper'),{x:820,y:60,scale:.38,transformOrigin:'center',duration:1,ease:'power2.inOut'},'b2');
  };
  Deck.scenes.story1lookup=S=>{
    const q=wrap(S,base('<g><path d="M90 60h620v580H90z" fill="#fff"/>'+text(130,135,'Davet taslağı',42)+text(130,225,'Cuma · Saat:',38)+'<path d="M390 240h220" stroke-dasharray="8 8"/>'+text(130,320,'Okul kütüphanesi',36)+'</g><g><path d="M1000 60h620v580h-620z" fill="#fff"/>'+text(1040,135,'bilgiler.md',42)+text(1040,225,'Gün: Cuma',38)+text(1040,320,'Saat:',38)+'<rect x="1160" y="265" width="250" height="75" fill="#FFC531" stroke="none"/><g id="time-source">'+text(1180,320,'15.00',50)+'</g><g id="time-copy">'+text(1180,320,'15.00',50)+'</g>'+text(1040,405,'Yer: Okul kütüphanesi',35)+'</g><path id="arrow" d="M940 450Q830 390 730 270" stroke="#1F5FE0" stroke-width="10" stroke-dasharray="1" pathLength="1"/>'));
    begin(S.tl,q('svg'));S.tl.set(q('#arrow'),{strokeDashoffset:1},0);S.tl.set(q('#time-copy'),{opacity:0},0);S.beat(1);S.tl.to(q('#arrow'),{strokeDashoffset:0,duration:.7},'b1');S.beat(2);S.tl.set(q('#time-copy'),{opacity:1},'b2');S.tl.to(q('#time-copy'),{x:-780,y:-95,duration:1,ease:'power2.inOut'},'b2');
  };
  Deck.scenes.story1check=S=>{
    const q=wrap(S,base('<path d="M125 55h665v585H125zM940 55h665v585H940z" fill="#fff"/>'+text(165,135,'Program',45)+text(980,135,'Davet',45)+text(165,260,'Cuma · 15.00',52)+text(980,260,'Cuma ·',52)+'<g id="wrong">'+text(1215,260,'16.00',52)+'</g><path id="cross" d="M1200 230l205 0" stroke="#C7332A" stroke-width="12" stroke-dasharray="1" pathLength="1"/><g id="right">'+text(1215,345,'15.00',58)+'</g>'));
    begin(S.tl,q('svg'));S.tl.set(q('#cross'),{strokeDashoffset:1},0);S.tl.set(q('#right'),{opacity:0},0);S.beat(1);S.tl.to(q('#cross'),{strokeDashoffset:0,duration:.7},'b1');S.beat(2);S.tl.fromTo(q('#right'),{opacity:0,y:20},{opacity:1,y:0,duration:.5},'b2');
  };
  Deck.scenes.story1publish=S=>{
    const q=wrap(S,base('<path d="M265 45h1198v605H265z" fill="#fff"/>'+text(320,120,'Davet metni',42)+text(320,220,'Cuma · 15.00 · Okul kütüphanesi',42)+text(320,295,'Sevdiğin bir kitabı getir.',42)+'<path d="M1060 480h325v104h-325z" fill="#5CB8FF"/>'+text(1130,548,'Gönder',45)+'<g id="cursor"><path d="M0 0l0 78 23-22 19 39 22-10-20-39 34-2z" fill="#15162B"/></g><g id="stamp"><path d="M470 330h660v100H470z" fill="#fff" stroke="#C7332A" stroke-width="8"/><text x="505" y="397" fill="#C7332A" stroke="none" font-size="43" font-family="Jakarta,sans-serif" font-weight="800">İNSAN ONAYI BEKLENİYOR</text></g>'));
    begin(S.tl,q('svg'));S.tl.set(q('#cursor'),{x:900,y:650},0);S.tl.set(q('#stamp'),{opacity:0},0);S.beat(1);S.tl.to(q('#cursor'),{x:1170,y:525,duration:.9},'b1');S.beat(2);S.tl.fromTo(q('#stamp'),{opacity:0,scale:1.35},{opacity:1,scale:1,transformOrigin:'center',duration:.5,ease:'back.out(1.5)'},'b2');
  };
  Deck.scenes.story1bridge=S=>{
    const q=wrap(S,base('<g id="bridge-paper"><path d="M580 40h570v605H580z" fill="#fff"/>'+text(630,130,'Kitap Buluşması',50)+text(630,225,'Cuma · 15.00',39)+text(630,295,'Okul kütüphanesi',39)+text(630,365,'Sevdiğin bir kitabı getir.',34)+'</g><g id="browser"><path d="M120 80h1488v555H120z" fill="#fff"/><path d="M120 155h1488" stroke-width="5"/><path d="M160 120h105" stroke-width="12"/><path d="M290 100h1100v40H290z" fill="#EDEFF8"/><path d="M170 195h720v385H170z" fill="#FFC531"/>'+text(215,290,'Kitap Buluşması',58)+text(215,375,'Cuma · 15.00',42)+text(215,445,'Okul kütüphanesi',38)+'<path d="M1010 250h485v250h-485z" fill="#5CB8FF"/></g>'));
    begin(S.tl,q('#bridge-paper'));S.tl.set(q('#browser'),{opacity:0,scale:.6,transformOrigin:'center'},0);S.beat(1);S.tl.to(q('#bridge-paper'),{scale:.7,transformOrigin:'center',duration:.7},'b1');S.beat(2);S.tl.to(q('#bridge-paper'),{opacity:0,duration:.3},'b2');S.tl.to(q('#browser'),{opacity:1,scale:1,duration:.8,ease:'power2.out'},'b2+=.1');
  };
})();
