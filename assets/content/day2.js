window.DECK = {
  "slides": [
    {
      "type": "cover",
      "title": "Nitelikli Yapay Zekâ Ajanı Kullanımı",
      "minutes": 4,
      "data": {
        "day": 2,
        "days": 3,
        "question": "Bir fikri ajanla sıfırdan çalışan bir işe nasıl çeviririz?",
        "names": "Arda Özhan · Muhammed Emin Efe"
      },
      "notes": "1. Giriş (1. Yarı · 60 dk): Hoş geldiniz. Dün ajanın ne olduğunu, nereden kullanıldığını ve bilgisayarda neler yapabildiğini gördük. Bugün elimizdeki bir fikri ajanla sıfırdan çalışan bir ürüne çevireceğiz.",
      "guide": "Dünden aklında en çok ne kaldığını salondan 2 kişiye sorarak ısınma yapın."
    },
    {
      "type": "bigtype",
      "topic": "1. Yarı · Dün ve Bugün",
      "title": "Dün ne yaptık, bugün *ne yapacağız*?",
      "minutes": 6,
      "data": {
        "tiles": [
          ["Dün", "Ajanı tanıdık, video ve not çıkardık"],
          ["Bugün", "Sıfırdan canlı site ve araç üreteceğiz"],
          ["Yarın", "Kendi kalıcı ajan sistemimizi kuracağız"]
        ]
      },
      "notes": "2. Dün ne yaptık, bugün ne yapacağız?: Dün zihin modelini kurduk ve ilk görevleri verdik. Bugün bir tık ileri geçip ajana sıfırdan çalışan bir web sitesi, küçük araçlar ve tablolar ürettireceğiz.",
      "guide": "Üç gün arasındaki bağlantıyı 30 saniyede netleştirin."
    },
    {
      "type": "illustration",
      "topic": "1. Yarı · Neler Üretebiliriz?",
      "title": "Yapay zekâ ajanı ile neler üretebiliriz?",
      "minutes": 8,
      "data": {
        "panels": [
          {
            "kind": "idea",
            "caption": "Sadece sohbet değil",
            "lines": [
              "Aklındaki fikri çalışan dosyaya ve ekrana dökebilirsin."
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
              "Açılıp kullanılan işler",
              "Sadece taslak değil, çalışan sonuç"
            ]
          }
        ]
      },
      "notes": "3. Neler üretebiliriz?: Ajan sadece yazılımcıların büyük kod yazdığı bir araç değil. Kişisel portfolyo sitesi, küçük bir ders aracı, PDF'lerden özet tablo ya da sunum — hepsini aynı mantıkla üretebilirsin.",
      "guide": "Farklı bölümlerden öğrencilerin hemen işine yarayacak 2–3 örnek verin.",
      "caps": [
        "Site, küçük araç, veri tablosu ya da sunum: hepsi aynı ajan mantığıyla üretilir."
      ],
      "capAt": [0]
    },
    {
      "type": "chat",
      "topic": "1. Yarı · Hemen Yap Tuzağı",
      "title": "Hemen 'yap' demek neden kötü sonuç verir?",
      "minutes": 8,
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
            "text": "Hazır! İçine 6 sahte proje, çalışmayan iletişim formu, sahte müşteri yorumu ve mor gradyan ekledim.",
            "beat": 1
          }
        ],
        "note": "Sen yön vermezsen ajan *boşlukları kafasına göre* doldurur."
      },
      "notes": "4. Hemen 'yap' demek neden kötü sonuç verir?: Çoğu kişi tek satır yazıp hemen sonuç bekliyor. O zaman ajan senin yerine karar veriyor; içine hiç istemediğin sahte bilgiler, gereksiz formlar ve klişe tasarımlar dolduruyor.",
      "guide": "Salona 'Yapay zekâdan isteyip de aşırı abartılı, sahte dolu çıktı alan oldu mu?' diye sorun."
    },
    {
      "type": "bigtype",
      "topic": "1. Yarı · Önce Plan Yaptırmak",
      "title": "Önce *plan*, sonra üretim.",
      "minutes": 8,
      "data": {
        "tiles": [
          ["1", "Dosyaları okusun"],
          ["2", "Planı sana göstersin"],
          ["3", "Onaylayınca başlasın"]
        ]
      },
      "notes": "5. Önce plan yaptırmak: En iyi alışkanlık budur. Ajana önce 'henüz dosya yazma, ne yapacağını kısaca anlat' de. Yanlış bir yol seçtiyse daha başlamadan 10 saniyede düzeltirsin.",
      "guide": "Planı 30 saniye okumanın sonradan 30 dakika uğraşmaktan çok daha kolay olduğunu vurgulayın."
    },
    {
      "type": "compare",
      "topic": "1. Yarı · Ne İstediğini ve Ne İstemediğini Söylemek",
      "title": "Ajana ne istediğini ve ne istemediğini söylemek",
      "minutes": 9,
      "data": {
        "left": {
          "label": "Belirsiz istek",
          "items": [
            "Güzel bir site yap.",
            "Modern görünsün.",
            "Gerekli her şeyi koy."
          ]
        },
        "right": {
          "label": "Net istek + yasaklar",
          "items": [
            "Yalnız profil.md içindeki 3 projeyi koy.",
            "Kategori filtresi ('Tümü', 'Web', 'Veri') çalışsın.",
            "Kayıt formu, sahte proje ve uydurma link olmasın."
          ],
          "focus": [0, 1, 2]
        },
        "verdict": "Ne istemediğini söylemek, ne istediğini söylemek kadar işe yarar."
      },
      "notes": "6. Ne istediğini ve ne istemediğini söylemek: Ajanlar fazla fazla eklemeyi sever. 'Form ekleme, uydurma bilgi koyma, bilmediğin yer varsa bana sor' dediğinde çıktı bir anda tertemiz olur.",
      "guide": "Sağdaki 3 cümlenin ne kadar sade ama ne kadar net olduğuna dikkat çekin.",
      "caps": [
        "Gerçek kaynağını ver, ne istemediğini baştan söyle."
      ],
      "capAt": [0]
    },
    {
      "type": "compare",
      "topic": "1. Yarı · Şablon Görüntüyü Kırmak",
      "title": "Yapay zekâ şablon görüntüsünden nasıl kurtuluruz?",
      "minutes": 9,
      "data": {
        "left": {
          "label": "Belli olan AI şablonu",
          "items": [
            "Aynı mor gradyan, ağır gölgeler, her yerde ikon.",
            "Abartılı sloganlar ve sahte sayılar.",
            "Telefonda taşan, sıkışık ekran."
          ]
        },
        "right": {
          "label": "Temiz ve özgün iş",
          "items": [
            "Sade renk, net yazı boyutu, bol nefes alanı.",
            "Yalnız gerçek projeler ve dürüst anlatım.",
            "Hem bilgisayarda hem telefonda rahat okuma."
          ],
          "focus": [0, 1, 2]
        },
        "verdict": "İlk çıkan şablonu olduğu gibi alma; yönü sen ver."
      },
      "notes": "7. Yapay zekâ şablon görüntüsünden nasıl kurtuluruz?: Bugün internetteki pek çok site ilk bakışta 'bunu AI yapmış' diye bağırıyor. Gradyan ve gölgeyi yasaklayıp sade bir yön verdiğinde işin hemen profesyonel görünür.",
      "guide": "Klişe AI görüntüsünü salona sade örneklerle hatırlatın.",
      "caps": [
        "Sade renk, gerçek veri ve gözle kontrol: şablon görüntüyü böyle kırarız."
      ],
      "capAt": [0]
    },
    {
      "type": "terminal",
      "topic": "1. Yarı · Başlamadan Önce Plan",
      "title": "Dosya yazdırmadan önce planı onaylamak",
      "minutes": 8,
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
      "notes": "8. Planı onaylamak (1. Yarı kapanış): İşte temiz başlangıç budur. Ajan dosyayı okudu, eksiği gördü, planı sundu ve bizden onay bekliyor. Aradan sonra onayı verip canlı siteyi birlikte üreteceğiz.",
      "guide": "İlk 60 dakikayı toparlayıp 10 dakikalık araya geçin.",
      "caps": [
        "Ajan eksik bilgiyi uydurmak yerine soruyorsa doğru yoldasın."
      ],
      "capAt": [0]
    },
    {
      "type": "break",
      "title": "dakika ara",
      "minutes": 10,
      "data": {
        "minutes": 10,
        "back": "Dönüşte tek bir .md dosyasından canlı web sitesi ve küçük araçlar üreteceğiz."
      },
      "notes": "10 dakika ara. Dönüşte ikinci konuşmacı sahneyi devralacak ve canlı üretime geçeceğiz.",
      "guide": "Canli-Demolar/2-gun-proje-vitrini klasörünü ve ajan oturumunu hazır tutun."
    },
    {
      "type": "demo",
      "topic": "2. Yarı · Tek .md'den Web Sitesi",
      "title": "Tek bir .md dosyasından web sitesi yaptıralım",
      "minutes": 10,
      "data": {
        "goal": "Elinde sadece *profil.md* varken çalışan bir web sitesi ürettirelim.",
        "promptTitle": "Ajana verdiğimiz komut",
        "prompt": "Yalnız profil.md verisiyle Türkçe tek sayfa portfolyo yap. Üstte ad, bölüm ve kısa özet; altta 3 proje kartı ve çalışan kategori filtresi ('Tümü', 'Web', 'Veri') olsun. Sahte proje, form ve klişe gradyan olmasın. index.html ve style.css yaz.",
        "notice": [
          "Tüm bilgiler profil.md ile tutuyor mu?",
          "Kategori filtresi gerçekten çalışıyor mu?",
          "Tasarım sade ve okunabilir mi?"
        ],
        "fallback": "Hazır örnek siteyi açıp kodunu ve görünümünü birlikte inceleyelim."
      },
      "notes": "9. Tek bir .md dosyasından web sitesi yaptıralım (2. Yarı · 60 dk): Şimdi canlı başlıyoruz. Klasörde sadece profil.md var. Komutu verip ajanın index.html ve style.css dosyalarını üretmesini canlı izleyeceğiz.",
      "guide": "Notlar/canli-demo-promptlari.md içindeki 2. gün promptlarını çalıştırın; takılırsa 'Örnek siteyi aç' bağlantısını kullanın.",
      "caps": [
        "Tek bir temiz Markdown notundan dakikalar içinde çalışan site çıkabilir."
      ],
      "capAt": [0]
    },
    {
      "type": "editor",
      "topic": "2. Yarı · Çıkan Siteyi İnceleyelim",
      "title": "Çıkan siteyi tarayıcıda ve kodda inceleyelim",
      "minutes": 7,
      "data": {
        "app": "VS Code",
        "cursor": true,
        "from": "profil.md",
        "open": "index.html",
        "panel": "Dosya Mantığı",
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
      "notes": "10. Çıkan siteyi inceleyelim: Kod bilmesen bile bu üç dosyanın görevini bilmen yeter. Veri değişecekse profil.md, görünüm değişecekse style.css güncellenir.",
      "guide": "Tarayıcıda siteyi açıp salondan ilk gözlemleri alın: ne iyi olmuş, neyi değiştirelim?",
      "caps": [
        "Veri, içerik ve görünüm ayrı durduğunda siteyi değiştirmek çok kolaylaşır."
      ],
      "capAt": [0]
    },
    {
      "type": "chat",
      "topic": "2. Yarı · Hatayı Anlatıp Düzelttirmek",
      "title": "Hatayı ajana nasıl anlatıp düzelttiririz?",
      "minutes": 7,
      "data": {
        "app": "Ajan · Düzeltme",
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
        "note": "'Bozuk olmuş' deme; *ne yaptım, ne bekledim, ne oldu* diye söyle."
      },
      "notes": "11. Hatayı ajana nasıl anlatırız?: 'Çalışmıyor, tekrar yap' dersen ajan çalışan yerleri de bozabilir. 3 şeyi net söylediğinde saniyeler içinde tam o yeri düzeltir.",
      "guide": "Kısa ve net hata tarifinin neden çok daha hızlı sonuç verdiğini vurgulayın."
    },
    {
      "type": "terminal",
      "topic": "2. Yarı · Canlı Tasarım ve Özellik Ekleme",
      "title": "Canlı tasarım ve özellik ekleme",
      "minutes": 7,
      "data": {
        "app": "Terminal · İyileştirme",
        "cursor": true,
        "lines": [
          { "kind": "cmd", "text": "ajan \"secili filtre dugmesi koyu zemin beyaz yazi olsun, yalniz style.css degissin\"" },
          { "kind": "out", "text": "style.css guncellendi (4 satir)" },
          { "kind": "say", "text": "Kontrol: Tumu -> Web -> Veri gecisleri test edildi" },
          { "kind": "ok", "text": "Degisiklik tamam, diger bolumler korundu." }
        ]
      },
      "notes": "12. Canlı tasarım ve özellik ekleme: Şimdi salondan gelen bir isteği (örneğin düğme rengi, kart başlığı veya küçük bir arama kutusu) canlıda ajana yaptırıp anında tarayıcıda yenileyelim.",
      "guide": "Salondan 1 küçük görsel veya özellik isteği alıp canlı uygulayın.",
      "caps": [
        "Adım adım küçük değişiklikler isteyerek ürünü canlıda istediğin hâle getirirsin."
      ],
      "capAt": [0]
    },
    {
      "type": "checklist",
      "topic": "2. Yarı · Telefon ve Bilgisayar Kontrolü",
      "title": "Telefonda ve bilgisayarda son kontrol",
      "minutes": 7,
      "data": {
        "items": [
          {
            "text": "Tüm filtre düğmeleri ('Tümü', 'Web', 'Veri') doğru çalışıyor mu?",
            "state": "warn",
            "tag": "Çalışma"
          },
          {
            "text": "Bir yeri düzeltirken başka bir yer bozulmuş mu?",
            "state": "warn",
            "tag": "Yan etki"
          },
          {
            "text": "Telefon ekranında (dar görünüm) taşma olmadan okunuyor mu?",
            "state": "warn",
            "tag": "Mobil"
          }
        ]
      },
      "notes": "13. Telefonda ve bilgisayarda kontrol: Ajan 'bitti' dediğinde iş bitmez. Tarayıcıyı daraltıp telefon görünümüne bakmak ve tüm düğmelere tekrar basmak 20 saniye sürer ama bütün sürprizleri yakalar.",
      "guide": "Tarayıcı penceresini daraltarak mobil görünümü canlı gösterin.",
      "caps": [
        "Bilgisayarda harika duran sayfa telefonda taşabilir; mutlaka daraltıp bak."
      ],
      "capAt": [0]
    },
    {
      "type": "compare",
      "topic": "2. Yarı · Sadece Web Sitesi Değil",
      "title": "Küçük araç, script, PDF tablosu ve sunum",
      "minutes": 7,
      "data": {
        "left": {
          "label": "Küçük araç ve script",
          "items": [
            "Klasördeki yüzlerce dosyayı tek komutla isimlendir.",
            "CSV / Excel verisini temizleyip grafik çıkar.",
            "Ders veya bütçe hesabı için küçük araç yap."
          ]
        },
        "right": {
          "label": "PDF, tablo ve sunum",
          "items": [
            "5 makale PDF'inden karşılaştırma tablosu üret.",
            "Dağınık ders notundan temiz sunum taslağı çıkar.",
            "Rapor ve ödev biçimlendirmesini hızlandır."
          ],
          "focus": [0, 1, 2]
        },
        "verdict": "Bugün site yaptık ama aynı yöntemle her türlü işi üretebilirsin."
      },
      "notes": "14. Sadece site mi?: Hayır. Kod yazmayan bir bölümde olsan bile PDF'lerden tablo çıkarma, Excel temizleme ya da sunum hazırlama işlerinde aynı plan → üretim → kontrol düzeni birebir çalışır.",
      "guide": "Kod dışı bölümlerdeki öğrenciler için 1–2 somut örnek verin.",
      "caps": [
        "Aynı ajan disipliniyle hem kod/araç hem de PDF, tablo ve sunum üretebilirsin."
      ],
      "capAt": [0]
    },
    {
      "type": "activity",
      "topic": "2. Yarı · Birlikte Deneyelim",
      "title": "Siz ne yaptırmak isterdiniz?",
      "minutes": 10,
      "data": {
        "minutes": 6,
        "instruction": "Kendi işin veya bölümün için bir fikir seç. *Ne üretsin, nereden okusun, ne eklemesin* 3 cümlede yaz.",
        "example": "Topluluk etkinlik sayfası yap. Bilgileri etkinlikler.md'den al. Kayıt formu ve sahte etkinlik ekleme."
      },
      "notes": "15. Siz ne yaptırmak isterdiniz?: 6 dakika herkes kendi fikrini 3 sade cümleyle yazsın. Son 4 dakikada 2 kişinin fikrini salonda okuyup birlikte daha net hâle getirelim (vakit kalırsa birini canlı başlatalım).",
      "guide": "6 dk yazım + 4 dk salondan 2 fikri alıp birlikte keskinleştirin.",
      "caps": [
        "3 net cümleyle aklındaki fikri ajanın hemen yapabileceği işe çevirebilirsin."
      ],
      "capAt": [0]
    },
    {
      "type": "recap",
      "topic": "2. Yarı · 2. Gün Özeti",
      "title": "Bugünden aklımızda kalanlar",
      "minutes": 5,
      "data": {
        "points": [
          "Hemen 'yap' deme; önce planı gör, ne istemediğini baştan söyle.",
          "Tek bir temiz not dosyasından çalışan site, araç ya da tablo üretebilirsin.",
          "Hata çıkınca 'bozuk' deme: ne yaptım, ne bekledim, ne oldu diye tarif et."
        ],
        "next": "Yarın: Her seferinde baştan anlatmamak — İkinci Beyin, kural dosyaları ve çoklu ajan."
      },
      "notes": "2. Gün kapanış: Bugün tek bir ajanla sıfırdan çalışan bir iş çıkardık. Yarın bu işi kalıcı bir sisteme çevireceğiz: ajan bizi ve projemizi nasıl hatırlıyor, birden fazla ajan aynı anda nasıl çalışıyor göreceğiz.",
      "guide": "Kısa soru-cevap yapıp 2. günü kapatın."
    }
  ]
};
