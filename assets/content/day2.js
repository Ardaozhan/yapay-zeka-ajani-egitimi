window.DECK = {
  "slides": [
    {
      "type": "cover",
      "title": "Nitelikli Yapay Zekâ Ajanı Kullanımı",
      "minutes": 3,
      "data": {
        "day": 2,
        "days": 3,
        "question": "Bir fikri ajanla sıfırdan çalışan bir işe nasıl çeviririz?",
        "names": "Arda Özhan · Muhammed Emin Efe"
      },
      "notes": "1. Giriş (1. Yarı · 60 dk): Hoş geldiniz. Dün ajanı tanıdık, dosya ve videodan not çıkardık. Bugün elimizdeki fikri ajanla sıfırdan çalışan bir ürüne çevireceğiz.",
      "guide": "Dünden aklında en çok ne kaldığını salondan 2 kişiye sorarak açın."
    },
    {
      "type": "bigtype",
      "topic": "1. Yarı · Dün ve Bugün",
      "title": "Dün ne yaptık, bugün *ne yapacağız*?",
      "minutes": 4,
      "data": {
        "tiles": [
          ["Dün", "Ajanı tanıdık, video ve not çıkardık"],
          ["Bugün", "Sıfırdan canlı site ve araç üreteceğiz"],
          ["Yarın", "Kendi kalıcı ajan sistemimizi kuracağız"]
        ]
      },
      "notes": "2. Dün ve bugün: Dün temeli attık. Bugün üretiyoruz: tek bir not dosyasından canlı web sitesi çıkaracağız, hata bulup düzelttireceğiz, sonra da kod dışı üretimlere bakacağız.",
      "guide": "Üç günün akışını 30 saniyede hatırlatın."
    },
    {
      "type": "illustration",
      "topic": "1. Yarı · Neler Üretebiliriz?",
      "title": "Yapay zekâ ajanı ile neler üretebiliriz?",
      "minutes": 5,
      "data": {
        "panels": [
          {
            "kind": "idea",
            "caption": "Sadece sohbet değil",
            "lines": [
              "Aklındaki fikri açılıp kullanılan gerçek dosyaya dökebilirsin."
            ]
          },
          {
            "kind": "program",
            "caption": "Üretim alanları",
            "lines": [
              "Web|Kişisel site, portfolyo, topluluk sayfası",
              "Araç|Küçük Python scriptleri ve hesaplayıcılar",
              "Belge|PDF özetleri, tablolar ve sunumlar"
            ]
          },
          {
            "kind": "tasks",
            "caption": "Nasıl ilerliyoruz?",
            "lines": [
              "Plan|Önce ne yapılacağını netleştir",
              "Üret|İlk çalışan sürümü çıkar",
              "Düzelt|Test edip eksikleri kapat"
            ]
          },
          {
            "kind": "phone",
            "caption": "Gerçek çıktı",
            "lines": [
              "Çalışan sonuç",
              "Sadece yazı değil, açılıp kullanılan iş"
            ]
          }
        ]
      },
      "notes": "3. Neler üretebiliriz?: Sadece yazılımcı işi değil. Kişisel portfolyo, ders için küçük bir hesap aracı, PDF'lerden tablo ya da sunum — hepsi aynı mantıkla üretilir.",
      "guide": "Farklı bölümlerden öğrencilerin hemen kullanabileceği 2–3 örnek verin.",
      "caps": [
        "Site, küçük araç, veri tablosu ya da sunum: hepsi aynı ajan mantığıyla üretilir."
      ],
      "capAt": [0]
    },
    {
      "type": "compare",
      "topic": "1. Yarı · Site mi Küçük Araç mı?",
      "title": "Tek sayfalık site ile küçük araç farkı",
      "minutes": 4,
      "data": {
        "left": {
          "label": "Tek sayfalık web sitesi",
          "items": [
            "Tarayıcıda açılır, linkle herkese paylaşılır.",
            "Portfolyo, etkinlik duyurusu, proje vitrini.",
            "HTML, CSS ve küçük bir JavaScript yeter."
          ]
        },
        "right": {
          "label": "Küçük araç / script",
          "items": [
            "Kendi bilgisayarında tekrarlayan işi hızlandırır.",
            "Dosya isimlendirme, PDF bölme, Excel temizleme.",
            "Tek komutla çalışır, saatler kazandırır."
          ],
          "focus": [0, 1, 2]
        },
        "verdict": "Paylaşacaksan web sayfası, iş hızlandıracaksan küçük script yaptır."
      },
      "notes": "4. Site mi araç mı?: İkisini ayıralım. Başkasına göstereceğin işler için web sayfası, kendi işini hızlandırmak için küçük bir Python/JS scripti yaptırmak çok pratik.",
      "guide": "Salondan 'bilgisayarda sürekli tekrarladığınız sıkıcı bir iş var mı?' diye sorun.",
      "caps": [
        "Başkasına göstermek için web sayfası, kendini hızlandırmak için küçük script."
      ],
      "capAt": [0]
    },
    {
      "type": "chat",
      "topic": "1. Yarı · Hemen Yap Tuzağı",
      "title": "Hemen 'yap' demek neden kötü sonuç verir?",
      "minutes": 4,
      "data": {
        "app": "Sohbet / Ajan",
        "messages": [
          {
            "from": "user",
            "text": "Bana güzel ve modern bir portfolyo sitesi yap, her şeyi sen ayarla.",
            "beat": 0
          },
          {
            "from": "ai",
            "text": "Hazır! İçine 6 sahte proje, çalışmayan iletişim formu, sahte yorum ve mor gradyan ekledim.",
            "beat": 1
          }
        ],
        "note": "Sen yön vermezsen ajan *boşlukları kafasına göre* doldurur."
      },
      "notes": "5. Hemen 'yap' tuzağı: Tek satır yazıp 'sen hallet' dediğinde ajan internetteki en klişe şablonu döker. İçine hiç yapmadığın projeler ve çalışmayan formlar doldurur.",
      "guide": "Salona 'AI'dan isteyip de içi sahte bilgi dolu site gören oldu mu?' diye sorun."
    },
    {
      "type": "checklist",
      "topic": "1. Yarı · Ajanın Kendi Başına Ekledikleri",
      "title": "Söylemezsen ajanın doldurduğu 3 şey",
      "minutes": 4,
      "data": {
        "items": [
          {
            "text": "Sahte proje, uydurma istatistik ('50+ mutlu müşteri') ve boş linkler.",
            "state": "warn",
            "tag": "Uydurma"
          },
          {
            "text": "Arkasında sunucu olmadığı için çalışmayan iletişim ve kayıt formları.",
            "state": "warn",
            "tag": "Bozuk form"
          },
          {
            "text": "Her yerde aynı duran mor gradyan, ağır gölge ve gereksiz animasyon.",
            "state": "warn",
            "tag": "Klişe"
          }
        ]
      },
      "notes": "6. Ajanın kendi başına ekledikleri: Bu 3 şey neredeyse her ilk denemede karşına çıkar. Bunları baştan bildiğin için ilk komutta tek cümleyle engelleyebilirsin.",
      "guide": "Çalışmayan iletişim formunun gerçek bir staj başvurusunda ne kadar amatör duracağını vurgulayın.",
      "caps": [
        "Ajanın sık yaptığı 3 hatayı bilirsen daha ilk komutta önüne geçersin."
      ],
      "capAt": [0]
    },
    {
      "type": "bigtype",
      "topic": "1. Yarı · Önce Plan Yaptırmak",
      "title": "Önce *plan*, sonra üretim.",
      "minutes": 4,
      "data": {
        "tiles": [
          ["1", "Dosyaları okusun"],
          ["2", "Planı sana göstersin"],
          ["3", "Onaylayınca başlasın"]
        ]
      },
      "notes": "7. Önce plan yaptırmak: En kritik kural budur. Ajana 'henüz dosya yazma, önce ne yapacağını 5 maddede anlat' de. Yanlış anladıysa başlamadan 10 saniyede düzeltirsin.",
      "guide": "30 saniye plan okumanın 30 dakika hata ayıklamaktan kolay olduğunu vurgulayın."
    },
    {
      "type": "compare",
      "topic": "1. Yarı · Net İstek Yazmak",
      "title": "Belirsiz istek ile net istek farkı",
      "minutes": 4,
      "data": {
        "left": {
          "label": "Belirsiz istek",
          "items": [
            "Güzel bir site yap.",
            "Modern ve şık görünsün.",
            "Gerekli her şeyi koy."
          ]
        },
        "right": {
          "label": "Net istek",
          "items": [
            "Hedef: Staj başvuruma bakan kişi.",
            "Kaynak: Yalnız profil.md içindeki 3 proje.",
            "Özellik: 'Tümü / Web / Veri' filtresi çalışsın."
          ],
          "focus": [0, 1, 2]
        },
        "verdict": "Kime yapıldığını, kaynağı ve özelliği söyle; işin yarısı biter."
      },
      "notes": "8. Net istek yazmak: Uzun paragraf yazmak gerekmiyor. Kimin göreceğini, veriyi nereden alacağını ve hangi özelliğin çalışacağını 3 sade cümlede yazmak yeter.",
      "guide": "Sağdaki 3 cümlenin kısalığına ve netliğine dikkat çekin.",
      "caps": [
        "3 sade cümle: kim görecek, veriyi nereden alacak, ne çalışacak?"
      ],
      "capAt": [0]
    },
    {
      "type": "checklist",
      "topic": "1. Yarı · Yasak Listesi",
      "title": "Ne istemediğini baştan söyle",
      "minutes": 4,
      "data": {
        "items": [
          {
            "text": "Kayıt formu, iletişim formu ve sahte yorum kutusu ekleme.",
            "state": "warn",
            "tag": "Form yok"
          },
          {
            "text": "profil.md dosyasında olmayan proje, sayı veya link uydurma.",
            "state": "warn",
            "tag": "Uydurma yok"
          },
          {
            "text": "Onayım olmadan harici kütüphane kurma veya yayınlama.",
            "state": "warn",
            "tag": "Kontrol"
          }
        ]
      },
      "notes": "9. Yasak listesi: Ajanlar fazla fazla eklemeyi sever. Ne istemediğini 2–3 maddede baştan yazdığında sayfa hem sade hem hatasız çıkar.",
      "guide": "'Ne istemiyorum?' sorusunun çıktıyı yarı yarıya temizlediğini vurgulayın.",
      "caps": [
        "Ne istediğin kadar ne istemediğini de söylemek işi tertemiz tutar."
      ],
      "capAt": [0]
    },
    {
      "type": "chat",
      "topic": "1. Yarı · Bilmediğini Sorsun",
      "title": "Eksik bilgi varsa tahmin etmesin, bana sorsun",
      "minutes": 4,
      "data": {
        "app": "IDE Ajanı",
        "messages": [
          {
            "from": "user",
            "text": "profil.md'den plan çıkar. Eksik bir bilgi görürsen tahmin etme, önce bana sor.",
            "beat": 0
          },
          {
            "from": "ai",
            "text": "profil.md'de 3 proje var ama GitHub linkleri yok. Link düğmelerini gizleyeyim mi, yoksa linkleri verir misin?",
            "beat": 1
          }
        ],
        "note": "Tek bir cümle uydurmayı keser: *bilmediğini tahmin etme, bana sor*."
      },
      "notes": "10. Bilmediğini sorsun: Bu tek cümle ajanın davranışını tamamen değiştirir. Boşluğu uydurmak yerine durup sana sorar.",
      "guide": "Bu cümleyi her ciddi işin sonuna eklemeyi alışkanlık yapmalarını önerin."
    },
    {
      "type": "quiz",
      "topic": "1. Yarı · Ölçülebilir İstek",
      "title": "Hangi cümle gerçekten denenebilir?",
      "minutes": 4,
      "data": {
        "question": "Proje filtresi için ajana hangisini yazmak en doğrusudur?",
        "options": [
          "Filtre çok modern görünsün.",
          "Kullanıcı deneyimi akıcı olsun.",
          "'Web' seçilince yalnız Web projeleri kalsın; 'Tümü' hepsini göstersin.",
          "Düğmeler şık dursun."
        ],
        "answer": 2,
        "why": "C seçeneğini tarayıcıda tıklayıp çalıştı ya da çalışmadı diye net biçimde deneyebilirsin."
      },
      "notes": "11. Ölçülebilir istek: 'Güzel olsun' dediğinde herkesin aklında başka bir şey vardır. Ama 'Web seçilince 2 proje kalsın' dediğinde hem ajan hem sen sonucu saniyede test edebilirsin.",
      "guide": "El kaldırtarak oylama yapın; 'sıfat yerine davranış yaz' kuralını vurgulayın.",
      "caps": [
        "Sıfat ('güzel, modern') yerine denenebilir davranış yaz."
      ],
      "capAt": [0]
    },
    {
      "type": "compare",
      "topic": "1. Yarı · Şablon Görüntüyü Kırmak",
      "title": "Yapay zekâ şablon görüntüsü ile temiz tasarım",
      "minutes": 4,
      "data": {
        "left": {
          "label": "Belli olan AI şablonu",
          "items": [
            "Aynı mor gradyan, ağır kart gölgeleri, her yerde emoji.",
            "Abartılı sloganlar ve gereksiz rozetler.",
            "Telefonda taşan, sıkışık düzen."
          ]
        },
        "right": {
          "label": "Temiz ve özgün iş",
          "items": [
            "Sade 2–3 renk, net yazı boyutu, ferah boşluk.",
            "Yalnız gerçek projeler ve dürüst dil.",
            "Hem bilgisayarda hem telefonda rahat okuma."
          ],
          "focus": [0, 1, 2]
        },
        "verdict": "Yönü sen vermezsen ajan internetteki ortalamayı kopyalar."
      },
      "notes": "12. Şablon görüntüyü kırmak: Bugün herkes yapay zekâyla site çıkarabiliyor. Fark yaratan şey ilk çıkan şablonu kabul etmeyip sade, gerçek ve temiz hâle getirmektir.",
      "guide": "Klişe AI sitelerinin neden ilk bakışta anlaşıldığını kısaca konuşun.",
      "caps": [
        "İlk çıkan şablonu olduğu gibi alma; sade yön verip kendi işine çevir."
      ],
      "capAt": [0]
    },
    {
      "type": "checklist",
      "topic": "1. Yarı · Tasarımı Temiz Tutmak",
      "title": "Şablon görüntüyü kıran 3 basit kural",
      "minutes": 4,
      "data": {
        "items": [
          {
            "text": "Gradyan, ağır gölge ve gereksiz emoji kullanma de.",
            "state": "ok",
            "tag": "Sade stil"
          },
          {
            "text": "Kendi renklerini (ör. beyaz zemin, koyu yazı, tek vurgu rengi) söyle.",
            "state": "ok",
            "tag": "Renk"
          },
          {
            "text": "Beğendiğin bir sitenin ekran görüntüsünü referans olarak göster.",
            "state": "ok",
            "tag": "Referans"
          }
        ]
      },
      "notes": "13. Tasarımı temiz tutmak: Tasarımcı olman gerekmiyor. 'Gradyan ve gölge olmasın, beyaz zemin + tek vurgu rengi olsun' demek bile görünümü bambaşka bir seviyeye taşır.",
      "guide": "Ekran görüntüsü vererek tasarım yönü göstermenin çok pratik olduğunu hatırlatın.",
      "caps": [
        "Sade renk + yasak efekti + 1 ekran görüntüsü = profesyonel görünüm."
      ],
      "capAt": [0]
    },
    {
      "type": "folder",
      "topic": "1. Yarı · Tek Kaynakla Başlamak",
      "title": "Başlamadan önce elimizde ne var?",
      "minutes": 4,
      "data": {
        "folder": "2-gun-proje-vitrini",
        "caption": "Klasörde şimdilik sadece tek bir gerçek veri dosyası var",
        "cursor": true,
        "files": [
          { "name": "profil.md", "note": "Ad, bölüm, 3 gerçek proje ve kategoriler" }
        ]
      },
      "notes": "14. Tek kaynakla başlamak: Boş bir klasöre sadece profil.md koyduk. Ajan bütün siteyi bu tek dosyadan besleyecek; kafasından tek kelime eklemeyecek.",
      "guide": "profil.md dosyasının sade içeriğini 20 saniyede gösterin.",
      "caps": [
        "İyi bir ürün, temiz bir tek kaynak dosyasıyla başlar."
      ],
      "capAt": [0]
    },
    {
      "type": "terminal",
      "topic": "1. Yarı · Planı Onaylamak",
      "title": "Dosya yazdırmadan önce planı görüp onaylamak",
      "minutes": 4,
      "data": {
        "app": "Terminal · Ajan",
        "cursor": true,
        "lines": [
          { "kind": "cmd", "text": "ajan \"profil.md oku, tek sayfa portfolyo plani cikar, henuz yazma\"" },
          { "kind": "out", "text": "profil.md okundu: 3 proje (2 Web, 1 Veri)" },
          { "kind": "say", "text": "Plan: index.html + style.css · ustte ozet · altta filtreli 3 kart" },
          { "kind": "ok", "text": "GitHub linki yok, gizleyeyim mi? Onaylarsan basliyorum." }
        ]
      },
      "notes": "15. Planı onaylamak (1. Yarı kapanış): İşte tam burada duruyoruz. Ajan kaynağı okudu, eksiği sordu, planı sundu. Aradan sonra onayı verip canlı siteyi birlikte üreteceğiz.",
      "guide": "İlk 60 dakikayı özetleyip 10 dakikalık araya çıkın.",
      "caps": [
        "Planı onayladıktan sonra üretime geçmek bütün sürprizleri önler."
      ],
      "capAt": [0]
    },
    {
      "type": "break",
      "title": "dakika ara",
      "minutes": 10,
      "data": {
        "minutes": 10,
        "back": "Dönüşte canlı web sitesi üretimi, hata düzeltme ve kod dışı örnekler."
      },
      "minutes": 10,
      "notes": "10 dakika ara. Dönüşte Canli-Demolar/2-gun-proje-vitrini klasörüyle canlı üretime geçeceğiz.",
      "guide": "Demo klasörünü ve ajan oturumunu hazır tutun."
    },
    {
      "type": "demo",
      "topic": "2. Yarı · Canlı Web Sitesi",
      "title": "Tek bir .md dosyasından web sitesi yaptıralım",
      "minutes": 8,
      "data": {
        "goal": "Sadece *profil.md* dosyasından çalışan, filtrelenebilir web sitesi ürettirelim.",
        "promptTitle": "Ajana verdiğimiz komut",
        "prompt": "Yalnız profil.md verisiyle Türkçe tek sayfa portfolyo yap. Üstte ad, bölüm ve kısa özet; altta 3 proje kartı ve çalışan kategori filtresi ('Tümü', 'Web', 'Veri') olsun. Sahte proje, form ve klişe gradyan olmasın. index.html ve style.css yaz.",
        "notice": [
          "Tüm bilgiler profil.md ile birebir tutuyor mu?",
          "Kategori filtresi gerçekten çalışıyor mu?",
          "Tasarım sade ve okunabilir mi?"
        ],
        "fallback": "Hazır örnek siteyi açıp kodunu ve görünümünü birlikte inceleyelim."
      },
      "notes": "17. Canlı web sitesi (2. Yarı · 60 dk): Şimdi canlı başlıyoruz. Komutu verip ajanın dosyaları yazışını birlikte izleyeceğiz, sonra hemen tarayıcıda açacağız.",
      "guide": "Canlı ajanla çalıştırın; takılırsa 'Örnek siteyi aç' bağlantısından assets/demo/index.html ile devam edin.",
      "caps": [
        "Tek bir temiz Markdown notundan dakikalar içinde çalışan site çıkar."
      ],
      "capAt": [0]
    },
    {
      "type": "editor",
      "topic": "2. Yarı · Dosyalar Ne İşe Yarıyor?",
      "title": "profil.md, index.html ve style.css ne yapar?",
      "minutes": 4,
      "data": {
        "app": "VS Code",
        "cursor": true,
        "from": "profil.md",
        "open": "index.html",
        "panel": "3 Dosya Mantığı",
        "files": [
          { "name": "profil.md" },
          { "name": "index.html", "isNew": true },
          { "name": "style.css", "isNew": true }
        ],
        "fromContent": [
          "# Deniz Kaya · Proje Vitrini",
          "1. Kampüs Yemek Analizi (Veri)",
          "2. Topluluk Etkinlik Vitrini (Web)",
          "3. Ders Notu Arama Aracı (Web)"
        ],
        "content": [
          "<header>Deniz Kaya · Proje Vitrini</header>",
          "<nav>Tümü | Web | Veri</nav>",
          "<section class='grid'>3 proje kartı</section>",
          "<script>kategori filtresi</script>"
        ],
        "agentSteps": [
          "profil.md: gerçek verilerimiz",
          "index.html: sayfanın içeriği",
          "style.css: renk ve görünüm"
        ]
      },
      "notes": "18. Dosyalar ne işe yarıyor?: Kod bilmesen bile bu 3 dosya ayrımını bilmek ajanı yönetmeni çok kolaylaştırır. Yazı değişecekse profil.md, renk veya boyut değişecekse style.css güncellenir.",
      "guide": "'Yazı boyutunu büyütmek istesek hangi dosyayı değiştiririz?' diye sınıfa sorun.",
      "caps": [
        "Veri, içerik ve görünüm ayrı durduğunda siteyi değiştirmek çok kolaylaşır."
      ],
      "capAt": [0]
    },
    {
      "type": "checklist",
      "topic": "2. Yarı · İlk Bakış Kontrolü",
      "title": "Site açılınca ilk bakacağın 3 şey",
      "minutes": 4,
      "data": {
        "items": [
          {
            "text": "Proje adları ve açıklamalar profil.md ile birebir aynı mı?",
            "state": "warn",
            "tag": "Veri"
          },
          {
            "text": "Tüm düğmeler ('Tümü', 'Web', 'Veri') tıklandığında doğru çalışıyor mu?",
            "state": "warn",
            "tag": "İşlev"
          },
          {
            "text": "Yazılar rahat okunuyor mu, ekrandan taşan bir yer var mı?",
            "state": "warn",
            "tag": "Görünüm"
          }
        ]
      },
      "notes": "19. İlk bakış kontrolü: Ajan 'site hazır' dediğinde hemen paylaşmıyoruz. Tarayıcıda açıp bu 3 şeye 30 saniyede bakıyoruz.",
      "guide": "Canlı çıkan siteyi bu 3 maddeye göre sınıfla birlikte puanlayın.",
      "caps": [
        "Ajan 'bitti' dediğinde iş bitmez; 30 saniyede veri, işlev ve görünüme bak."
      ],
      "capAt": [0]
    },
    {
      "type": "compare",
      "topic": "2. Yarı · İlk Sürüm vs. Hedef",
      "title": "Ajanın ilk çıktısı neden sadece taslaktır?",
      "minutes": 4,
      "data": {
        "left": {
          "label": "İlk çıkan sürüm",
          "items": [
            "İşin %80'ini saniyeler içinde kurar.",
            "Küçük hizalama veya filtre hataları olabilir.",
            "Henüz senin tam istediğin tonda değildir."
          ]
        },
        "right": {
          "label": "1–2 düzeltme sonrası",
          "items": [
            "Hatalar nokta atışı temizlenir.",
            "Görünüm ve boşluklar tam oturur.",
            "Gerçekten paylaşabileceğin ürüne dönüşür."
          ],
          "focus": [0, 1, 2]
        },
        "verdict": "Kaliteli iş tek komutta değil, 1–2 temiz düzeltme turunda çıkar."
      },
      "notes": "20. İlk sürüm taslaktır: İlk çıktıda ufak bir hata görünce 'bu ajan işe yaramıyor' demek yanlış. İlk sürüm sadece hızlı bir taslaktır; asıl kalite sonraki 1–2 kısa düzeltmede gelir.",
      "guide": "Tek seferde kusursuz sonuç beklemenin neden gerçekçi olmadığını anlatın.",
      "caps": [
        "İlk sürüm hızlı taslaktır; gerçek kalite 1–2 hedefli düzeltmede gelir."
      ],
      "capAt": [0]
    },
    {
      "type": "chat",
      "topic": "2. Yarı · Hatayı Anlatmak",
      "title": "Hatayı ajana nasıl anlatıp düzelttiririz?",
      "minutes": 4,
      "data": {
        "app": "Ajan · Hata Düzeltme",
        "messages": [
          {
            "from": "user",
            "text": "'Web' düğmesine bastım. Beklediğim: 2 Web projesi kalsın. Olan: tüm kartlar kayboldu. Yalnız filtre kısmını düzelt.",
            "beat": 0
          },
          {
            "from": "ai",
            "text": "Buldum: düğme 'Web', kart etiketi 'web' olduğu için eşleşmiyordu. Düzelttim, başka yere dokunmadım.",
            "beat": 1
          }
        ],
        "note": "3 şeyi söyle: *ne yaptım, ne bekledim, ne oldu*."
      },
      "notes": "21. Hatayı anlatmak: Bu 3 parçalı kalıbı her yerde kullanabilirsin. Ajan tam olarak nereye bakacağını anlar ve çalışan diğer yerlere dokunmaz.",
      "guide": "3 parçalı hata tarifini (ne yaptım / ne bekledim / ne oldu) tekrarlayın."
    },
    {
      "type": "compare",
      "topic": "2. Yarı · Kötü vs. İyi Hata Tarifi",
      "title": "'Bozuk olmuş' yerine nokta atışı düzeltme",
      "minutes": 4,
      "data": {
        "left": {
          "label": "Zayıf geri bildirim",
          "items": [
            "Bu olmamış, baştan yap.",
            "Filtre çalışmıyor, düzelt.",
            "Tasarım içime sinmedi."
          ]
        },
        "right": {
          "label": "Nokta atışı geri bildirim",
          "items": [
            "Aktif filtre düğmesi koyu zemin, beyaz yazı olsun.",
            "Yalnız style.css dosyasını değiştir.",
            "index.html ve filtre koduna dokunma."
          ],
          "focus": [0, 1, 2]
        },
        "verdict": "Dar ve net düzeltme, sağlam yerleri korur."
      },
      "notes": "22. Kötü vs. iyi hata tarifi: 'Baştan yap' dersen ajan beğendiğin yerleri de bozar. 'Yalnız şu dosyadaki şu kısmı değiştir' dediğinde iş 10 saniyede tertemiz biter.",
      "guide": "İki taraf arasındaki hız ve güven farkını gösterin.",
      "caps": [
        "Çalışan yerleri korumak için düzeltmeyi dar tut."
      ],
      "capAt": [0]
    },
    {
      "type": "terminal",
      "topic": "2. Yarı · Canlı Düzeltme ve Özellik",
      "title": "Canlı tasarım ve özellik ekleme",
      "minutes": 5,
      "data": {
        "app": "Terminal · Canlı İyileştirme",
        "cursor": true,
        "lines": [
          { "kind": "cmd", "text": "ajan \"secili filtre dugmesi koyu zemin beyaz yazi olsun, yalniz style.css degissin\"" },
          { "kind": "out", "text": "style.css guncellendi (4 satir)" },
          { "kind": "say", "text": "Kontrol: Tumu -> Web -> Veri gecisleri test edildi" },
          { "kind": "ok", "text": "Degisiklik tamam, diger bolumler korundu." }
        ]
      },
      "notes": "23. Canlı tasarım ve özellik ekleme: Şimdi salondan bir istek alalım (düğme rengi, kart düzeni ya da küçük bir arama kutusu) ve canlıda ajana yaptırıp tarayıcıda yenileyelim.",
      "guide": "Salondan 1 küçük değişiklik fikri alıp canlı uygulayın.",
      "caps": [
        "Adım adım küçük değişikliklerle ürünü canlıda istediğin hâle getirirsin."
      ],
      "capAt": [0]
    },
    {
      "type": "checklist",
      "topic": "2. Yarı · Başka Yeri Bozmuş mu?",
      "title": "Düzeltmeden sonra 3 hızlı kontrol",
      "minutes": 4,
      "data": {
        "items": [
          {
            "text": "Düzeltilmesini istediğin yer gerçekten düzeldi mi?",
            "state": "warn",
            "tag": "Hedef"
          },
          {
            "text": "Daha önce çalışan düğmeler hâlâ çalışıyor mu?",
            "state": "warn",
            "tag": "Eski işlev"
          },
          {
            "text": "Tarayıcıyı daraltınca (telefon ekranı) taşma var mı?",
            "state": "warn",
            "tag": "Mobil"
          }
        ]
      },
      "notes": "24. Başka yeri bozmuş mu?: Ajan bir yeri düzeltirken bazen yanındaki şeyi bozabilir. O yüzden her değişiklikten sonra 20 saniyelik bu 3 kontrolü yapmak altın değerindedir.",
      "guide": "Tarayıcıyı daraltıp mobil görünümü canlı gösterin.",
      "caps": [
        "Bir yeri düzeltirken başka bir yer bozulmuş olabilir; mutlaka tekrar dene."
      ],
      "capAt": [0]
    },
    {
      "type": "quiz",
      "topic": "2. Yarı · Mobil Bozulursa Ne Yaparsın?",
      "title": "Filtre düzeldi ama telefon taştıysa?",
      "minutes": 4,
      "data": {
        "question": "Ajan filtreyi düzeltti ama telefonda kartlar yana taşmaya başladı. En doğru hamle nedir?",
        "options": [
          "Tüm projeyi silip sıfırdan yeni sohbet açmak",
          "Ekran görüntüsüyle yalnız mobil CSS kuralının düzeltilmesini istemek",
          "Telefon kullanıcılarını boş vermek",
          "Ajana 'siteyi daha güzel yap' demek"
        ],
        "answer": 1,
        "why": "Çalışan filtreyi koruyup yalnız bozulan dar ekran stilini düzelttirmek en hızlı ve güvenli yoldur."
      },
      "notes": "25. Mobil bozulursa: Küçük bir yan etki çıkınca projeyi çöpe atma. Ekran görüntüsü atıp 'filtreye dokunma, yalnız mobilde taşmayı çöz' de.",
      "guide": "Oylamayı yapıp ekran görüntüsüyle hata göstermenin gücünü hatırlatın.",
      "caps": [
        "Ekran görüntüsü + dar düzeltme isteği = en hızlı çözüm."
      ],
      "capAt": [0]
    },
    {
      "type": "desk",
      "topic": "2. Yarı · Küçük Araç ve Script",
      "title": "Sadece site değil: küçük araç yaptırma",
      "minutes": 4,
      "data": {
        "folder": "Odevler",
        "image": "rapor.png",
        "request": "Bu klasördeki 50 dosyanın adını tarihe göre düzenli hâle getir.",
        "refuse": "Normal sohbette klasördeki 50 dosyanın adını değiştiremem.",
        "steps": [
          { "text": "50 dosya tarandı", "ok": true },
          { "text": "İsimlendirme scripti çalışıyor...", "spin": true },
          { "text": "Tüm dosyalar düzenli adlandırıldı", "ok": true }
        ]
      },
      "notes": "26. Küçük araç ve script: Mesela elinde 50 tane karışık isimli dosya ya da bozuk bir Excel tablosu var. Ajana 'bunu düzenleyen küçük bir script yaz ve çalıştır' diyebilirsin; elle 1 saat sürecek iş 10 saniyede biter.",
      "guide": "Dosya düzenleme, PDF birleştirme ve Excel temizleme gibi herkesin yaşadığı dertleri örnekleyin.",
      "caps": [
        "Elle 1 saat sürecek sıkıcı bilgisayar işini ajana 10 saniyede yaptırabilirsin."
      ],
      "capAt": [0]
    },
    {
      "type": "illustration",
      "topic": "2. Yarı · PDF, Tablo ve Sunum",
      "title": "PDF ve verilerden tablo ve sunum çıkarma",
      "minutes": 4,
      "data": {
        "panels": [
          {
            "kind": "idea",
            "caption": "Dağınık kaynaklar",
            "lines": [
              "5 makale PDF'i, 2 ders notu ve bir veri dosyası var."
            ]
          },
          {
            "kind": "program",
            "caption": "Ajan ne yapar?",
            "lines": [
              "PDF|Tüm makaleleri tarayıp özetler",
              "Tablo|Yazar, yıl ve sonuçları kıyaslar",
              "Sunum|Ana başlıkları slayt taslağı yapar"
            ]
          },
          {
            "kind": "tasks",
            "caption": "Kontrol adımı",
            "lines": [
              "Kaynak|Her satırı makaleyle eşleştir",
              "Sayı|İstatistikleri ham veriyle doğrula",
              "Kaydet|Düzenli .md veya tablo dosyası yaz"
            ]
          },
          {
            "kind": "phone",
            "caption": "Hazır teslim",
            "lines": [
              "Karşılaştırma tablosu + sunum",
              "Kod yazmadan saatler kazandırdı"
            ]
          }
        ]
      },
      "notes": "27. PDF, tablo ve sunum: Kod yazmayan bölümler için ajan tam bir süper güç. 5 PDF makaleyi tek klasöre koyup karşılaştırma tablosu ve sunum taslağı çıkarabilirsin.",
      "guide": "Mühendislik dışındaki öğrencilerin bunu ödev ve tez araştırmasında nasıl kullanacağını vurgulayın.",
      "caps": [
        "Kod yazmasan bile PDF tarama, tablo ve sunum işlerinde ajan büyük hız kazandırır."
      ],
      "capAt": [0]
    },
    {
      "type": "compare",
      "topic": "2. Yarı · Kod Bilmeden Yönetmek",
      "title": "Kod bilmeyen biri ajanı nasıl yönetir?",
      "minutes": 3,
      "data": {
        "left": {
          "label": "Bilmen gerekmeyenler",
          "items": [
            "Karmaşık programlama sözdizimi ezberlemek.",
            "Her satır kodu elinle yazmak."
          ]
        },
        "right": {
          "label": "Bilmen gereken 3 şey",
          "items": [
            "Ne istediğini ve ne istemediğini net anlatmak.",
            "Çıkan işi açıp gözünle ve tıklayarak denemek.",
            "Hatayı 'ne yaptım, ne bekledim, ne oldu' diye yazmak."
          ],
          "focus": [0, 1, 2]
        },
        "verdict": "İyi ajan kullanıcısı olmak için yazılımcı olmak şart değil."
      },
      "notes": "28. Kod bilmeden yönetmek: En önemli mesajlardan biri bu. Kodu ajan yazıyor; senin işin ne istediğini bilmek, sonucu denemek ve doğru geri bildirim vermek.",
      "guide": "Teknik olmayan bölümlerdeki öğrencilerin özgüvenini yükselten bu mesajı net verin.",
      "caps": [
        "İyi yönlendiren ve iyi test eden herkes ajanla gerçek ürün çıkarabilir."
      ],
      "capAt": [0]
    },
    {
      "type": "activity",
      "topic": "2. Yarı · Birlikte Deneyelim",
      "title": "Siz ne yaptırmak isterdiniz?",
      "minutes": 5,
      "data": {
        "minutes": 3,
        "instruction": "Kendi işin veya bölümün için bir fikir seç. *Ne üretsin, nereden okusun, ne eklemesin* 3 cümlede yaz.",
        "example": "Topluluk etkinlik sayfası yap. Bilgileri etkinlikler.md'den al. Kayıt formu ve sahte etkinlik ekleme."
      },
      "notes": "29. Birlikte deneyelim: 3 dakika herkes kendi fikrini 3 sade cümleyle yazsın. Son 2 dakikada 2 kişinin fikrini salonda okuyup birlikte keskinleştirelim.",
      "guide": "3 dk yazım + 2 dk salondan 2 fikri okuyup 'daha net nasıl söylerdik?' diye geliştirin.",
      "caps": [
        "3 net cümleyle aklındaki fikri ajanın hemen yapabileceği işe çevirebilirsin."
      ],
      "capAt": [0]
    },
    {
      "type": "recap",
      "topic": "2. Yarı · 2. Gün Özeti",
      "title": "Bugünden aklımızda kalanlar",
      "minutes": 3,
      "data": {
        "points": [
          "Hemen 'yap' deme; önce planı gör, ne istemediğini baştan söyle.",
          "Tek bir temiz nottan site, küçük araç, tablo ya da sunum üretebilirsin.",
          "Hata çıkınca 'bozuk' deme: ne yaptım, ne bekledim, ne oldu diye tarif et."
        ],
        "next": "Yarın: Her seferinde baştan anlatmamak — İkinci Beyin, kural dosyaları ve çoklu ajan."
      },
      "notes": "30. 2. Gün kapanış: Bugün sıfırdan çalışan iş çıkarmayı gördük. Yarın bu işi kalıcı sisteme çevireceğiz: ajan bizi nasıl hatırlıyor, birden fazla ajan aynı anda nasıl çalışıyor göreceğiz.",
      "guide": "Kısa soru-cevap yapıp 2. günü kapatın."
    }
  ]
};
