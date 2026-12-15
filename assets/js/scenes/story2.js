(function () {
  'use strict';
  const scenes = {
    ask: `<g class="first"><rect x="45" y="50" width="490" height="110" fill="#BBD5FF"/><text x="70" y="120">Bana site yap</text><path d="M290 175v45" stroke="#101C34" stroke-width="8"/><rect x="50" y="235" width="480" height="300" fill="#fff" stroke="#101C34" stroke-width="7"/><text x="90" y="315">Bir site</text><text x="90" y="390" font-size="29">Saat ve yer belli değil</text></g><g class="second"><rect x="880" y="50" width="530" height="110" fill="#D9E8FF"/><text x="900" y="120" font-size="30">Kitap buluşması · Cuma 15.00</text><path d="M1140 175v45" stroke="#101C34" stroke-width="8"/><rect x="880" y="235" width="530" height="300" fill="#fff" stroke="#101C34" stroke-width="7"/><text x="910" y="315">Kitap Buluşması</text><text x="910" y="390" font-size="29">Cuma 15.00 · Kütüphane</text><path class="underline" d="M910 405h425" stroke="#194BDE" stroke-width="8"/></g>`,
    source: `<path d="M65 70h490v450H65z" fill="#BBD5FF" stroke="#101C34" stroke-width="7"/><text x="95" y="145">bilgiler.md</text><text x="95" y="215" font-size="30">Cuma · 15.00</text><text x="95" y="275" font-size="30">Okul kütüphanesi</text><rect x="840" y="70" width="570" height="450" fill="#fff" stroke="#101C34" stroke-width="7"/><text x="875" y="145">Kitap Buluşması</text><path class="result" d="M1310 370l25 25 55-70" fill="none" stroke="#194BDE" stroke-width="12"/><g class="move"><rect x="85" y="185" width="420" height="120" fill="#fff" stroke="#101C34" stroke-width="4"/><text x="105" y="230" font-size="30">Cuma · 15.00</text><text x="105" y="275" font-size="30">Okul kütüphanesi</text></g>`,
    plan: `<rect x="100" y="75" width="570" height="450" fill="#D9E8FF" stroke="#101C34" stroke-width="7"/><text x="145" y="160">1. Bilgileri oku</text><text x="145" y="245">2. Sayfayı planla</text><text x="145" y="330">3. Onay iste</text><g class="move"><path d="M715 280h245" stroke="#101C34" stroke-width="14"/><path d="M920 235l50 45-50 45" fill="none" stroke="#101C34" stroke-width="14"/></g><g class="result"><rect x="965" y="170" width="440" height="220" fill="#FFE253" stroke="#101C34" stroke-width="7"/><text x="995" y="250" font-size="30">Planı onaylıyorum</text><path d="M1010 325q45-60 80 0t80-15t90 0" fill="none" stroke="#101C34" stroke-width="6"/><text x="1060" y="475" font-size="30">İmza</text></g>`,
    phone: `<rect class="screen" x="250" y="60" width="940" height="470" fill="#fff" stroke="#101C34" stroke-width="9"/><text x="290" y="160" font-size="35">Kitap Buluşması</text><text class="clock" x="290" y="275">Cuma · 15.00</text><text x="290" y="355" font-size="30">Okul kütüphanesi</text><text class="result" x="800" y="480" font-size="30">Saat telefonda küçük kaldı</text>`,
    button: `<rect x="180" y="100" width="780" height="130" fill="#D9E8FF" stroke="#101C34" stroke-width="7"/><text x="220" y="180">Ne getireyim?</text><text class="plus" x="865" y="180">+</text><text class="minus" x="865" y="180">−</text><g class="result"><rect x="180" y="230" width="780" height="130" fill="#fff" stroke="#101C34" stroke-width="7"/><text x="220" y="310" font-size="34">Sevdiğin bir kitabı getir.</text></g><path class="move" d="M1160 350l75 95-50 0 30 80-40 15-30-80-35 35z" fill="#BBD5FF" stroke="#101C34" stroke-width="7"/>`,
    missing: `<rect x="80" y="80" width="480" height="420" fill="#BBD5FF" stroke="#101C34" stroke-width="7"/><text x="115" y="160">Kaynak not</text><text x="115" y="250" font-size="31">Cuma · 15.00</text><text x="115" y="320" font-size="31">Okul kütüphanesi</text><rect x="850" y="80" width="540" height="420" fill="#fff" stroke="#101C34" stroke-width="7"/><text x="880" y="160">Sayfa taslağı</text><text x="880" y="250" font-size="31">Cuma · 15.00</text><text x="880" y="320" font-size="31">Yer: ...</text><g class="move"><rect x="105" y="285" width="390" height="60" fill="#fff"/><text x="115" y="330" font-size="31">Okul kütüphanesi</text></g><path class="result" d="M1270 360l30 30 65-75" fill="none" stroke="#194BDE" stroke-width="12"/>`,
    limits: `<rect x="250" y="50" width="940" height="500" fill="#fff" stroke="#101C34" stroke-width="7"/><text x="300" y="135">Kitap Buluşması</text><text x="300" y="205" font-size="30">Cuma · 15.00 · Okul kütüphanesi</text><g class="move"><rect x="300" y="265" width="580" height="190" fill="#D9E8FF" stroke="#101C34" stroke-width="6"/><text x="330" y="330" font-size="30">Adınız ve telefonunuz</text><rect x="330" y="355" width="480" height="55" fill="#fff" stroke="#101C34" stroke-width="4"/></g><path class="result" d="M285 255l610 210m0-210L285 465" stroke="#194BDE" stroke-width="14"/>`,
    build: `<g class="first"><path d="M90 100h340v420H90z" fill="#BBD5FF" stroke="#101C34" stroke-width="7"/><text x="115" y="200" font-size="31">index.html</text></g><g class="second"><path d="M500 100h340v420H500z" fill="#D9E8FF" stroke="#101C34" stroke-width="7"/><text x="525" y="200" font-size="31">style.css</text></g><g class="result"><rect x="970" y="100" width="450" height="420" fill="#fff" stroke="#101C34" stroke-width="7"/><text x="995" y="200" font-size="31">Kitap Buluşması</text><text x="995" y="270" font-size="27">Cuma · 15.00</text><text x="995" y="330" font-size="27">Okul kütüphanesi</text></g>`,
    fix: `<rect x="170" y="50" width="380" height="490" rx="25" fill="#fff" stroke="#101C34" stroke-width="8"/><text x="195" y="140" font-size="28">Kitap Buluşması</text><text x="195" y="235" font-size="15">Cuma · 15.00</text><text x="195" y="325" font-size="23">Okul kütüphanesi</text><g class="result"><rect x="900" y="50" width="380" height="490" rx="25" fill="#fff" stroke="#101C34" stroke-width="8"/><text x="925" y="140" font-size="28">Kitap Buluşması</text><text x="925" y="235" font-size="34">Cuma · 15.00</text><text x="925" y="325" font-size="23">Okul kütüphanesi</text></g><path class="move" d="M620 290h200m-45-40 45 40-45 40" fill="none" stroke="#101C34" stroke-width="12"/>`
  };
  Deck.scenes.story2 = S => {
    S.root.style.setProperty('--a','#194BDE');
    const wrap=document.createElement('div');
    wrap.style.cssText='position:absolute;inset:0;display:flex;align-items:center;justify-content:center';
    wrap.innerHTML=`<svg viewBox="0 0 1500 600" width="1500" height="600" role="img" aria-label="${Deck.esc(S.data.label||'')}" style="font-family:Jakarta,system-ui,sans-serif;font-size:42px;font-weight:800;fill:#15162B">${scenes[S.data.mode]}</svg>`;
    S.stage.append(wrap);
    const q=s=>wrap.querySelector(s), tl=S.tl, mode=S.data.mode;
    if(mode==='ask'){tl.set(q('.second'),{opacity:0});tl.set(q('.underline'),{scaleX:0,transformOrigin:'left center'});S.beat(1);tl.fromTo(q('.second'),{opacity:0,y:70},{opacity:1,y:0,duration:.7},'b1');S.beat(2);tl.to(q('.underline'),{scaleX:1,duration:.6},'b2');return;}
    if(mode==='source'||mode==='missing'){tl.set(q('.result'),{opacity:0});S.beat(1);tl.to(q('.move'),{x:mode==='source'?790:775,y:mode==='source'?0:0,duration:1},'b1');S.beat(2);tl.to(q('.result'),{opacity:1,duration:.4},'b2');return;}
    if(mode==='button'){tl.set(q('.result'),{opacity:0});tl.set(q('.minus'),{opacity:0});S.beat(1);tl.to(q('.move'),{x:-300,y:-160,duration:.5},'b1').to(q('.result'),{opacity:1,duration:.4},'b1+=.5').set(q('.plus'),{opacity:0},'b1+=.5').set(q('.minus'),{opacity:1},'b1+=.5');S.beat(2);tl.to(q('.move'),{x:-280,y:-145,duration:.2},'b2').to(q('.result'),{opacity:0,duration:.4},'b2+=.2').set(q('.plus'),{opacity:1},'b2+=.2').set(q('.minus'),{opacity:0},'b2+=.2');return;}
    if(mode==='phone'){tl.set(q('.result'),{opacity:0});S.beat(1);tl.to(q('.screen'),{attr:{width:420},duration:.8},'b1').to(q('.clock'),{scale:.55,transformOrigin:'left center',duration:.8},'b1');S.beat(2);tl.to(q('.result'),{opacity:1,duration:.4},'b2');return;}
    if(mode==='limits'){tl.set(q('.result'),{opacity:0});S.beat(1);tl.to(q('.result'),{opacity:1,duration:.4},'b1');S.beat(2);tl.to([q('.result'),q('.move')],{opacity:0,y:30,duration:.6},'b2');return;}
    if(mode==='build'){tl.set(q('.result'),{opacity:0});S.beat(1);tl.to(q('.first'),{x:330,duration:.7},'b1').to(q('.second'),{x:250,duration:.7},'b1');S.beat(2);tl.to([q('.first'),q('.second')],{opacity:0,duration:.4},'b2').to(q('.result'),{opacity:1,duration:.5},'b2+=.3');return;}
    tl.set(q('.result'),{opacity:0});S.beat(1);tl.fromTo(q('.move'),{x:-80,opacity:0},{x:0,opacity:1,duration:.6},'b1');S.beat(2);tl.to(q('.result'),{opacity:1,duration:.5},'b2');
  };
  Deck.scenes.siteTest = S => {
    S.root.style.setProperty('--a', '#194BDE');
    const frame = document.createElement('div');
    frame.style.cssText = 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center';
    frame.innerHTML = `<svg viewBox="0 0 1600 620" width="1600" height="620" role="img" aria-label="Site hazır yanıtından düğmenin denenmesine ve düzeltilmesine" style="font-family:Jakarta,system-ui,sans-serif;font-weight:800;fill:#101C34">
      <rect x="30" y="70" width="530" height="160" fill="#D9E8FF" stroke="#101C34" stroke-width="7"/>
      <text x="65" y="140" font-size="40">Ajan</text><text x="65" y="195" font-size="39">Site hazır.</text>
      <g class="request"><rect x="30" y="300" width="530" height="220" fill="#FFE253" stroke="#101C34" stroke-width="7"/>
      <text x="65" y="365" font-size="34">Düğme açılmıyor.</text><text x="65" y="415" font-size="34">Yanıtı açıp kapatacak</text><text x="65" y="465" font-size="34">şekilde düzelt.</text></g>
      <rect x="720" y="35" width="810" height="540" fill="#fff" stroke="#101C34" stroke-width="8"/>
      <rect x="720" y="35" width="810" height="55" fill="#194BDE"/><text x="765" y="160" font-size="48">Kitap Buluşması</text>
      <text x="765" y="215" font-size="30">Cuma · 15.00</text><text x="765" y="260" font-size="30">Okul kütüphanesi</text>
      <rect x="765" y="300" width="680" height="90" fill="#D9E8FF" stroke="#101C34" stroke-width="6"/>
      <text x="790" y="360" font-size="35">Ne getireyim?</text><text x="1370" y="360" font-size="40">+</text>
      <g class="answer"><rect x="765" y="390" width="680" height="90" fill="#fff" stroke="#101C34" stroke-width="6"/><text x="790" y="448" font-size="31">Sevdiğin bir kitabı getir.</text></g>
      <g class="error"><rect x="765" y="415" width="550" height="80" fill="#FFE253"/><text x="790" y="468" font-size="32">Yanıt açılmadı</text></g>
      <path class="cursor" d="M1440 475l70 90h-45l25 55-35 0-20-50-30 30z" fill="#194BDE" stroke="#101C34" stroke-width="7"/>
    </svg>`;
    S.stage.append(frame);
    const q = selector => frame.querySelector(selector), tl = S.tl;
    tl.set([q('.request'),q('.answer'),q('.error')],{opacity:0},'b0');
    S.beat(1);
    tl.to(q('.cursor'),{x:-90,y:-120,duration:.55},'b1')
      .to(q('.cursor'),{scale:.88,transformOrigin:'center',duration:.12,yoyo:true,repeat:1},'b1+=.55')
      .to(q('.error'),{opacity:1,duration:.3},'b1+=.8');
    S.beat(2);
    tl.to(q('.request'),{opacity:1,duration:.35},'b2')
      .to(q('.error'),{opacity:0,duration:.25},'b2+=.35')
      .to(q('.cursor'),{x:-65,y:-95,duration:.2},'b2+=.35')
      .to(q('.cursor'),{x:-90,y:-120,duration:.25},'b2+=.55')
      .to(q('.answer'),{opacity:1,duration:.4},'b2+=.8');
  };

})();
