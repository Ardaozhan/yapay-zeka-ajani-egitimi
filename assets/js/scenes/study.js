(function () {
  'use strict';
  const text = (x, y, value, size, color) =>
    '<text x="' + x + '" y="' + y + '" fill="' + (color || '#101C34') +
    '" stroke="none" font-family="Jakarta,sans-serif" font-size="' + size +
    '" font-weight="700">' + value + '</text>';
  function mount(S, body) {
    S.root.style.setProperty('--a', '#194BDE');
    const host = Deck.h('div');
    host.style.cssText = 'position:absolute;inset:0';
    host.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="1728" height="710" viewBox="0 0 1728 710" fill="none" stroke="#101C34" stroke-width="5" stroke-linejoin="round">' + body + '</svg>';
    S.stage.append(host);
    return selector => host.querySelector(selector);
  }
  function enter(tl, node) {
    tl.fromTo(node, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .45 }, 0);
  }

  Deck.scenes.studyAgent = S => {
    const q = mount(S,
      '<g id="study-notes">' +
      '<g id="study-physics" transform="rotate(-8 260 185)"><path d="M60 45h390v240H60z" fill="#fff"/>' +
      text(90,105,'FİZİK NOTLARI',32) + text(90,164,'Kuvvet · Hareket',30) +
      '<path d="M90 200h280M90 232h205" stroke="#194BDE" stroke-width="7"/></g>' +
      '<g id="study-maths" transform="rotate(6 300 455)"><path d="M100 305h390v240H100z" fill="#fff"/>' +
      text(130,365,'MATEMATİK NOTLARI',30) + text(130,425,'Denklemler',32) +
      '<path d="M130 465h270M130 497h210" stroke="#194BDE" stroke-width="7"/></g>' +
      '<g id="study-calendar"><path d="M200 575h360v115H200z" fill="#FFE253"/>' +
      text(225,625,'SINAV TAKVİMİ',29) + text(225,665,'Pazartesi · 09.00',29) + '</g></g>' +
      '<g id="study-agent"><path d="M650 205h390v260H650z" fill="#194BDE"/>' +
      text(790,270,'AJAN',40,'#fff') + text(705,335,'Notları okur',35,'#fff') +
      text(705,395,'Dersleri ayırır',35,'#fff') + '</g>' +
      '<g id="study-path"><path d="M500 170C550 170 570 250 635 270M500 425C560 425 570 380 635 375M560 620C620 620 600 440 635 420" stroke="#194BDE" stroke-width="9" stroke-dasharray="1" pathLength="1"/><path d="M1045 335h120" stroke="#194BDE" stroke-width="9" stroke-dasharray="1" pathLength="1"/></g>' +
      '<g id="study-result"><path d="M1180 75h470v560h-470z" fill="#fff"/><path d="M1180 75h470v74h-470z" fill="#FFE253"/>' +
      text(1210,125,'plan.md',39) + text(1210,220,'Pazar · 18.00',36) +
      text(1210,275,'Matematik tekrarı',34) + text(1210,365,'Pazartesi · 17.00',36) +
      text(1210,420,'Fizik notlarını oku',34) + '</g>'
    );
    const tl = S.tl;
    enter(tl, q('#study-notes'));
    tl.set([q('#study-agent'), q('#study-result')], { opacity: 0 }, 0);
    tl.set(q('#study-path'), { opacity: 0 }, 0);
    S.beat(1);
    tl.fromTo(q('#study-agent'), { opacity: 0, scale: .85 }, { opacity: 1, scale: 1, transformOrigin: 'center', duration: .5 }, 'b1');
    tl.to(q('#study-path'), { opacity: 1, duration: .3 }, 'b1+=.25');
    tl.to(q('#study-physics'), { x: 95, y: 65, rotation: 0, duration: .65 }, 'b1+=.2');
    tl.to(q('#study-maths'), { x: 105, y: -50, rotation: 0, duration: .65 }, 'b1+=.3');
    tl.to(q('#study-calendar'), { x: 70, y: -75, duration: .65 }, 'b1+=.4');
    S.beat(2);
    tl.fromTo(q('#study-result'), { opacity: 0, x: -80 }, { opacity: 1, x: 0, duration: .7, ease: 'power2.out' }, 'b2');
  };

  Deck.scenes.studyCheck = S => {
    const q = mount(S,
      '<g id="exam-source"><path d="M90 100h635v490H90z" fill="#fff"/><path d="M90 100h635v90H90z" fill="#194BDE"/>' +
      text(125,160,'SINAV TAKVİMİ',38,'#fff') + text(130,275,'Matematik sınavı',42) +
      '<path d="M125 315h500v95H125z" fill="#FFE253" stroke="none"/>' +
      text(145,380,'Pazartesi · 09.00',46) + '</g>' +
      '<g id="plan-sheet"><path d="M955 100h635v490H955z" fill="#fff"/><path d="M955 100h635v90H955z" fill="#101C34"/>' +
      text(990,160,'ÇALIŞMA PLANI',38,'#fff') + text(995,275,'Matematik tekrarı',42) +
      '<g id="wrong-slot">' + text(995,380,'Pazartesi · 18.00',46) + '</g>' +
      '<path id="wrong-line" d="M980 353h505" stroke="#C7332A" stroke-width="11" pathLength="1" stroke-dasharray="1"/>' +
      '<g id="fixed-slot"><path d="M985 415h515v85H985z" fill="#FFE253" stroke="none"/>' +
      text(1000,475,'Pazar · 18.00',46) + '</g></g>' +
      '<path id="compare-line" d="M735 350h200" stroke="#194BDE" stroke-width="10" pathLength="1" stroke-dasharray="1"/>'
    );
    const tl = S.tl;
    enter(tl, q('#exam-source'));
    enter(tl, q('#plan-sheet'));
    tl.set(q('#wrong-line'), { strokeDashoffset: 1 }, 0);
    tl.set(q('#compare-line'), { strokeDashoffset: 1 }, 0);
    tl.set(q('#fixed-slot'), { opacity: 0 }, 0);
    S.beat(1);
    tl.to(q('#compare-line'), { strokeDashoffset: 0, duration: .6 }, 'b1');
    tl.to(q('#wrong-line'), { strokeDashoffset: 0, duration: .6 }, 'b1+=.35');
    S.beat(2);
    tl.fromTo(q('#fixed-slot'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .6 }, 'b2');
  };
})();
