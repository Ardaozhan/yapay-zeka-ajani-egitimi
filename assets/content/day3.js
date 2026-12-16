window.DECK = {
  "slides": [
    {
      "type": "cover",
      "title": "Nitelikli Yapay Zekâ Ajanı Kullanımı",
      "data": {
        "day": 3,
        "days": 3,
        "question": "Her seferinde baştan anlatmadan kendi ajan sistemimizi nasıl kurarız?",
        "names": "Arda Özhan · Muhammed Emin Efe"
      },
      "minutes": 3,
      "notes": "1. Giriş (1. Yarı · 60 dk): Son güne hoş geldiniz. İlk gün ajanı tanıdık, dün sıfırdan iş çıkardık. Bugün kendi kalıcı ajan sistemimizi (ikinci beyin, kural dosyaları, skill ve çoklu ajan) kuracağız.",
      "guide": "Salona 'Aynı projeyi yeni sohbette defalarca baştan anlatmaktan sıkılan var mı?' diye sorarak başlayın."
    },
    {
      "type": "bigtype",
      "topic": "1. Yarı · Bugünün Hedefi",
      "title": "Tek seferlik sohbetten *kalıcı sisteme*.",
      "data": {
        "tiles": [
          ["Hafıza", "Notların kendi bilgisayarında durur"],
          ["Kurallar", "Bir kez yazarsın, her gün uyar"],
          ["Roller", "Tek ajana yığma, işi böl"]
        ]
      },
      "minutes": 4,
      "notes": "2. Bugünün hedefi: Bugün 3 parçayı birleştireceğiz: kalıcı hafıza, kural dosyaları ve çoklu ajan. Bunları kurduğunda araç değişse bile sistemin sende kalır.",
      "guide": "Üç ayağı (hafıza, kurallar, roller) 30 saniyede özetleyin."
    },
    {
      "type": "chat",
      "topic": "1. Yarı · Baştan Anlatma Sorunu",
      "title": "Her yeni sohbette her şeyi baştan anlatma sorunu",
      "data": {
        "app": "Yeni Sohbet",
        "messages": [
          {
            "from": "user",
            "text": "Dün konuştuğumuz portfolyodaki filtreyi güncelle ve mobil taşmayı düzelt.",
            "beat": 0
          },
          {
            "from": "ai",
            "text": "Hangi portfolyodan bahsediyorsun? Önceki kararları ve dosyaları göremiyorum.",
            "beat": 1
          }
        ],
        "note": "Yeni sohbet *dünü hatırlamaz*; hafızayı kendi bilgisayarında dosya olarak kurarsın."
      },
      "minutes": 4,
      "notes": "3. Baştan anlatma sorunu: Büyük bir işte en yorucu şey her yeni sohbette sıfırdan anlatmaktır. Çözüm uygulamanın hafızasına güvenmek değil, kararları kendi klasöründe düz notlarda tutmaktır.",
      "guide": "Sohbet geçmişinde aramak yerine kendi not dosyanı göstermenin farkını vurgulayın."
    },
    {
      "type": "compare",
      "topic": "1. Yarı · Sohbet Geçmişi vs. Kendi Klasörün",
      "title": "Uygulamanın hafızası mı, kendi not klasörün mü?",
      "data": {
        "left": {
          "label": "Sohbet geçmişine güvenmek",
          "items": [
            "Eski kararlar yüzlerce mesajın arasında kaybolur.",
            "Başka bir ajana geçince bütün geçmiş orada kalır.",
            "Her yeni sohbette her şeyi tekrar anlatırsın."
          ]
        },
        "right": {
          "label": "Kendi .md not klasörün",
          "items": [
            "Tüm kararlar kendi bilgisayarında düz metin durur.",
            "Claude, Codex, Antigravity hepsi aynı notu okur.",
            "Yeni oturum 5 saniyede kaldığın yerden devam eder."
          ],
          "focus": [0, 1, 2]
        },
        "verdict": "Araçlar değişir; kendi klasöründeki .md hafızan sende kalır."
      },
      "minutes": 4,
      "notes": "4. Kendi not klasörün: Yarın bambaşka, daha iyi bir yapay zekâ çıksa bile notların kendi bilgisayarında düz .md dosyası olarak durduğu için sıfırdan başlamazsın.",
      "guide": "Platforma bağımlı olmamanın önemini sade bir örnekle anlatın.",
      "caps": [
        "Hafızayı uygulamaya değil, kendi bilgisayarındaki .md notlarına emanet et."
      ],
      "capAt": [0]
    },
    {
      "type": "notes",
      "topic": "1. Yarı · İkinci Beyin Nedir?",
      "title": "İkinci beyin nedir? (Obsidian ve .md notları)",
      "data": {
        "app": "Obsidian · İkinci Beyin",
        "notes": [
          {
            "title": "Proje-Vitrini",
            "lines": [
              "Hedef: staj başvuruları için sade vitrin.",
              "Tasarım kararları: [[Kararlar]]",
              "En son nerede kaldık: [[Son-Oturum]]"
            ]
          },
          {
            "title": "Kararlar",
            "lines": [
              "Bilgisayarda 3 kart, telefonda tek sütun.",
              "Kayıt formu ve sahte bilgi yok.",
              "Çalışma kuralları: [[Kurallar]]"
            ]
          },
          {
            "title": "Kurallar",
            "lines": [
              "Önce plan göster, onay almadan yazma.",
              "Bilmediğin şeyi tahmin etme, bana sor.",
              "Bitince tarayıcıda kontrol et."
            ]
          },
          {
            "title": "Son-Oturum",
            "lines": [
              "Kategori filtresi bitti ve test edildi.",
              "Sıradaki iş: telefonda kart taşmasını düzelt."
            ]
          }
        ],
        "links": [
          [0, 1],
          [1, 2],
          [0, 3]
        ]
      },
      "minutes": 5,
      "notes": "5. İkinci beyin nedir?: Proje notlarını, kararlarını ve nerede kaldığını birbirine bağlı düz .md dosyalarında tutmaya 'ikinci beyin' diyoruz. Obsidian ücretsiz ve çok rahat ama düz bir klasör bile aynı işi görür.",
      "guide": "Notlar arası bağlantıları animasyon üzerinde sade biçimde gösterin.",
      "caps": [
        "İkinci beyin, kararlarını ve notlarını kendi bilgisayarında düzenli tutmaktır."
      ],
      "capAt": [0]
    },
    {
      "type": "editor",
      "topic": "1. Yarı · Ajan Notları Nasıl Okuyor?",
      "title": "Ajan benim notlarımı nasıl okuyor?",
      "data": {
        "app": "VS Code / Obsidian",
        "cursor": true,
        "from": "proje.md",
        "open": "son-oturum.md",
        "panel": "Oturum Başlangıcı",
        "files": [
          { "name": "AGENTS.md" },
          { "name": "proje.md" },
          { "name": "son-oturum.md" }
        ],
        "fromContent": [
          "# Proje: Portfolyo Vitrini",
          "Kaynak: profil.md (3 gerçek proje)",
          "Masaüstü: 3 sütun · Telefon: tek sütun",
          "Kayıt formu yok"
        ],
        "content": [
          "# Son Oturum",
          "- Filtre tamamlandı",
          "- Açık iş 1: metin.md kısalacak",
          "- Açık iş 2: style.css mobil taşma"
        ],
        "agentSteps": [
          "AGENTS.md kurallarını oku",
          "proje.md ve son-oturum.md aç",
          "Kaldığın yerden devam et"
        ]
      },
      "minutes": 5,
      "notes": "6. Ajan notlarımı nasıl okuyor?: Yeni bir oturum açtığında uzun uzun yazmıyorsun. Sadece 'proje.md ve son-oturum.md dosyalarını oku' diyorsun; ajan 5 saniyede kaldığın yerden devam ediyor.",
      "guide": "Ajanın sadece birkaç küçük dosyayı okuyarak bütün bağlamı nasıl aldığını gösterin.",
      "caps": [
        "Yeni oturumda uzun açıklama yok: ilgili 2–3 notu göster, devam et."
      ],
      "capAt": [0]
    },
    {
      "type": "compare",
      "topic": "1. Yarı · Kural Dosyası",
      "title": "Kural dosyası nedir? (AGENTS.md ve CLAUDE.md)",
      "data": {
        "left": {
          "label": "Kural dosyası (Bir kez yazılır)",
          "items": [
            "Benimle Türkçe konuş, kodu İngilizce yaz.",
            "Onayım olmadan dosya silme veya yazma.",
            "Kaynakta olmayan bilgiyi uydurma."
          ]
        },
        "right": {
          "label": "Bugünkü istek (Kısa ve net)",
          "items": [
            "Telefondaki kart taşmasını düzelt.",
            "Yalnız style.css dosyasına dokun.",
            "Bitince bana ne değiştiğini özetle."
          ],
          "focus": [0, 1, 2]
        },
        "verdict": "Her gün tekrar ettiğin kuralları bir kez dosyaya yaz, kurtul."
      },
      "minutes": 5,
      "notes": "7. Kural dosyası nedir?: Proje klasörüne koyduğun AGENTS.md veya CLAUDE.md dosyasını ajan her açılışta otomatik okur. Her seferinde 'Türkçe konuş, plan sun, uydurma' diye tekrar yazmazsın.",
      "guide": "Kalıcı kural ile bugünkü tek seferlik istek farkını netleştirin.",
      "caps": [
        "Kural dosyası, ajanın her oturumda otomatik uyduğu çalışma rehberidir."
      ],
      "capAt": [0]
    },
    {
      "type": "checklist",
      "topic": "1. Yarı · Skill Nedir?",
      "title": "Skill nedir? Tekrarlayan işi tek komuta indirmek",
      "data": {
        "items": [
          {
            "text": "Sık yaptığın işi (ders raporu, CV düzeltme, kod kontrol) tek rehbere yaz.",
            "state": "ok",
            "tag": "Şablon"
          },
          {
            "text": "Her seferinde 20 satır anlatmak yerine sadece o şablonun adını söyle.",
            "state": "ok",
            "tag": "Hız"
          },
          {
            "text": "Bir hata gördüğünde rehbere 1 satır ekle; bir dahaki sefere tekrar etmez.",
            "state": "ok",
            "tag": "Öğrenme"
          }
        ]
      },
      "minutes": 4,
      "notes": "8. Skill nedir?: Haftada birkaç kez aynı tür işi yapıyorsan adımlarını kısa bir Markdown dosyasına yazıyorsun. Buna 'skill' deniyor. Her seferinde sıfırdan tarif etmek yerine şablonu çağırıyorsun.",
      "guide": "Ders raporu hazırlama veya ödev kontrol etme gibi öğrenciye yakın bir örnek verin.",
      "caps": [
        "Sık yaptığın işi bir kez yaz, her seferinde tek komutla çalıştır."
      ],
      "capAt": [0]
    },
    {
      "type": "bigtype",
      "topic": "1. Yarı · Tek Ajan Neden Yetmiyor?",
      "title": "Tek ajan neden *yetmiyor*?",
      "data": {
        "tiles": [
          ["Sohbet şişer", "Uzadıkça baştaki kuralları unutmaya başlar"],
          ["Kendi hatasını görmez", "Yazan ajan kendi işine kolayca 'tamam' der"],
          ["Yavaş kalır", "İlgisiz işler tek kuyrukta birbirini bekler"]
        ]
      },
      "minutes": 4,
      "notes": "9. Tek ajan neden yetmiyor?: Küçük işlerde tek ajan harika. Ama iş büyüyünce aynı sohbette hem metin, hem tasarım, hem kod, hem kontrol yaptırmak kaliteyi düşürür.",
      "guide": "Uzun sohbette ajanın neden dağıldığını kendi deneyimlerinden 1 örnekle anlatın."
    },
    {
      "type": "split",
      "topic": "1. Yarı · Sıralı Çalışma Sorunu",
      "title": "Tek ajan her işi sırayla bekler",
      "data": {
        "parallel": false,
        "task": "Portfolyoyu yenile: metinleri kısalt, telefon düzenini düzelt ve kontrol et.",
        "modeNote": "Tek ajanda her adım bir öncekinin bitmesini bekler.",
        "subtasks": [
          {
            "title": "Adım 1 · Metin kısaltma",
            "sec": 12,
            "output": "metin.md bitti"
          },
          {
            "title": "Adım 2 · Mobil CSS düzeltme",
            "sec": 15,
            "output": "style.css bitti"
          },
          {
            "title": "Adım 3 · Son kontrol",
            "sec": 10,
            "output": "rapor.md bitti"
          }
        ],
        "result": "Üç bağımsız iş tek kuyrukta 37 saniye sürer."
      },
      "minutes": 4,
      "notes": "10. Sıralı çalışma: Önce tek ajanın tek kuyrukta nasıl beklediğini görelim. Birbiriyle ilgisi olmayan işler bile sırayla yapılıyor ve aynı sohbet şişiyor.",
      "guide": "37 saniyelik toplam süreyi bir sonraki slayttaki paralel süreyle kıyaslamak için işaret edin.",
      "caps": [
        "Bağımsız işleri tek kuyruğa yığmak hem zaman hem odak kaybettirir."
      ],
      "capAt": [0]
    },
    {
      "type": "split",
      "topic": "1. Yarı · Çoklu Ajan ve Rol Ayrımı",
      "title": "Çoklu ajan ve rol ayrımı (Yazar, Kodcu, Denetçi)",
      "data": {
        "parallel": true,
        "task": "Portfolyoyu yenile: metinleri kısalt, telefon düzenini düzelt ve kontrol et.",
        "modeNote": "Her rol kendi dosyasında aynı anda çalışır.",
        "subtasks": [
          {
            "title": "Yazar · metin.md",
            "sec": 12,
            "output": "3 proje özeti tek cümleye indi"
          },
          {
            "title": "Kodcu · style.css",
            "sec": 15,
            "output": "Telefonda tek sütun düzeltildi"
          },
          {
            "title": "Denetçi · kontrol",
            "sec": 10,
            "output": "Kurallar ve taşma kontrol edildi"
          }
        ],
        "result": "Ana ajan işleri böler, sonuçları toplar ve senin onayına sunar."
      },
      "minutes": 5,
      "notes": "11. Çoklu ajan ve rol ayrımı: İşi rollere böldüğünde yazar sadece metne, kodcu sadece koda, denetçi sadece kontrole odaklanır. Hem iş aynı anda biter hem hata azalır.",
      "guide": "Sürenin 37 sn'den 15 sn'ye düşmesini ve her rolün temiz bağlamda çalışmasını vurgulayın.",
      "caps": [
        "İşi rollere böldüğünde her ajan tek işe odaklanır ve aynı anda ilerler."
      ],
      "capAt": [0]
    },
    {
      "type": "parallel",
      "topic": "1. Yarı · Paralel Çalışma Kuralı",
      "title": "Aynı anda çalışmanın tek altın kuralı",
      "data": {
        "source": "proje.md",
        "result": "Onaylı sürüm",
        "jobs": [
          { "task": "Yazar", "file": "metin.md" },
          { "task": "Kodcu", "file": "style.css" },
          { "task": "Denetçi", "file": "rapor.md" }
        ]
      },
      "minutes": 5,
      "notes": "12. Altın kural: Aynı anda birden fazla ajan çalıştırırken iki ajan asla aynı dosyaya dokunmaz. Herkes kendi dosyasında çalışınca kimse kimsenin işini ezmez.",
      "guide": "İki ajanın aynı dosyayı açarsa birbirinin yazdığını silebileceğini hatırlatın.",
      "caps": [
        "Altın kural: aynı anda çalışan iki ajana asla aynı dosyayı verme."
      ],
      "capAt": [0]
    },
    {
      "type": "quiz",
      "topic": "1. Yarı · Denetçi Rolü",
      "title": "Denetçi neden ayrı bir ajan olmalı?",
      "data": {
        "question": "Son kontrolü kodu veya metni yazan ajandan ayırmanın ana faydası nedir?",
        "options": [
          "Daha uzun açıklama yazar.",
          "Önceki varsayımları taşımadan çıktıyı taze gözle ve kurallara göre kontrol eder.",
          "Dosyaları otomatik internete yükler.",
          "Daha hızlı yazar."
        ],
        "answer": 1,
        "why": "Yazan ajan kendi varsayımına körleşir; ayrı denetçi çıktıyı yalnız kaynak ve kurallarla kıyaslar."
      },
      "minutes": 4,
      "notes": "13. Denetçi neden ayrı olmalı?: Kendi yazını okurken yazım hatasını zor görürsün ama arkadaşın hemen yakalar. Ajanlarda da durum birebir aynıdır.",
      "guide": "Hızlı oylama yapıp kendi yazısını kontrol eden öğrenci benzetmesini verin.",
      "caps": [
        "Üretenle denetleyeni ayırmak, gizli hataları yakalamanın en kolay yoludur."
      ],
      "capAt": [0]
    },
    {
      "type": "checklist",
      "topic": "1. Yarı · Sade Başlama Kuralı",
      "title": "İlk gün dev sistem kurmaya çalışma",
      "data": {
        "items": [
          {
            "text": "Başlangıç için 1 proje.md + 5 satır AGENTS.md fazlasıyla yeter.",
            "state": "ok",
            "tag": "Basit başla"
          },
          {
            "text": "Aynı hatayı 2 kez yaşadığında onu 1 satırlık kurala çevir.",
            "state": "ok",
            "tag": "Büyüt"
          },
          {
            "text": "Son karar ve onay her zaman sende kalır; ajan yürütür, sen yönetirsin.",
            "state": "warn",
            "tag": "Kontrol"
          }
        ]
      },
      "minutes": 4,
      "notes": "14. Sade başla (1. Yarı kapanış): En büyük hata ilk gün karmaşık sistem kurup sıkılmaktır. Küçük kur, her gün kullan, ihtiyaç çıktıkça büyüt. Aradan sonra bunu canlı sistemde göreceğiz.",
      "guide": "İlk 60 dakikayı toparlayıp 10 dakikalık araya çıkın.",
      "caps": [
        "Küçük ve her gün kullandığın sistem, kullanılmayan dev sistemden iyidir."
      ],
      "capAt": [0]
    },
    {
      "type": "break",
      "title": "dakika ara",
      "data": {
        "minutes": 10,
        "back": "Dönüşte gerçek sistemin demo klasörüyle canlı orkestrasyon yapacağız."
      },
      "minutes": 10,
      "notes": "10 dakika ara. Dönüşte Canli-Demolar/3-gun-demo-vault klasörüyle canlı sistemi göstereceğiz.",
      "guide": "Demo klasörünü ve ajan oturumunu hazır tutun."
    },
    {
      "type": "folder",
      "topic": "2. Yarı · Gerçek Sistemim (Demo)",
      "title": "Benim gerçek sistemim nasıl çalışıyor?",
      "data": {
        "folder": "3-gun-demo-vault",
        "caption": "Kişisel veriler olmadan, tüm sistemi gösteren 4 ana dosya",
        "cursor": true,
        "files": [
          { "name": "AGENTS.md", "note": "Kalıcı kurallar" },
          { "name": "proje.md", "note": "Proje hedefi ve kararlar" },
          { "name": "son-oturum.md", "note": "En son nerede kaldık?" },
          { "name": "profil.md", "note": "Gerçek proje bilgileri" }
        ]
      },
      "minutes": 5,
      "notes": "16. Gerçek sistemim (2. Yarı · 60 dk): Kendi gerçek düzenimin birebir küçük kopyasını hazırladık. İçinde gizli bir yazılım yok: sadece 4 tane sade Markdown dosyası var.",
      "guide": "Klasördeki 4 dosyayı 1 dakika içinde ekranda açıp gösterin.",
      "caps": [
        "Büyük görünen sistemin kalbinde sadece 4 temiz Markdown dosyası var."
      ],
      "capAt": [0]
    },
    {
      "type": "demo",
      "topic": "2. Yarı · Canlı Orkestrasyon",
      "title": "Nottan bağlam çekip işi rollere bölelim",
      "data": {
        "goal": "Ajan önce *notları okusun*, sonra işi *iki role* bölüp yürütüp denetlesin.",
        "promptTitle": "Ana ajana verdiğimiz komut",
        "prompt": "AGENTS.md, proje.md ve son-oturum.md dosyalarını oku. İşi iki ayrı role böl: (1) Yazar yalnız metin.md özetlerini tek cümleye indirsin, (2) Kodcu yalnız style.css mobil taşmasını düzeltsin. İkisi bitince Denetçi kontrol raporu çıkarsın.",
        "notice": [
          "Ajan önceki kararları nottan yakaladı mı?",
          "Yazar ve Kodcu yalnız kendi dosyasına mı dokundu?",
          "Denetçi eksikleri ayrı gözle kontrol etti mi?"
        ],
        "fallback": "Demo klasöründeki dosyalar üzerinden her adımın çıktısını birlikte inceleyelim."
      },
      "minutes": 8,
      "notes": "17. Canlı orkestrasyon: Şimdi Notlar/canli-demo-promptlari.md içindeki 3. gün komutunu veriyoruz. Ajanın önce notları okuyup kaldığımız yeri anlamasını, sonra işi iki role bölmesini canlı izleyelim.",
      "guide": "3. gün canlı demo promptlarını adım adım çalıştırın.",
      "caps": [
        "Notu oku → rollere böl → denetle → onayla: bütün sistem bu 4 adımdan oluşur."
      ],
      "capAt": [0]
    },
    {
      "type": "terminal",
      "topic": "2. Yarı · Orkestra Çıktısı",
      "title": "Orkestra akışı terminalde nasıl görünür?",
      "data": {
        "app": "Terminal · Orkestra",
        "cursor": true,
        "lines": [
          { "kind": "cmd", "text": "claude \"3-gun-demo-vault oku, yazar ve kodcuyu paralel baslat\"" },
          { "kind": "out", "text": "Yuklendi: AGENTS.md + proje.md + son-oturum.md" },
          { "kind": "say", "text": "Paralel: yazar -> metin.md | kodcu -> style.css" },
          { "kind": "ok", "text": "Denetci PASS · Onay sonrasi son-oturum.md guncellendi" }
        ]
      },
      "minutes": 5,
      "notes": "18. Terminalde orkestra akışı: Her şey gözünün önünde ve okunabilir. Hangi notun okunduğunu, kimin hangi dosyaya dokunduğunu ve denetçi sonucunu tek ekranda görüyorsun.",
      "guide": "Terminaldeki her satırı az önceki canlı demoyla eşleştirin.",
      "caps": [
        "Şeffaf dosyalar ve net komutlarla tüm akış baştan sona izlenebilir."
      ],
      "capAt": [0]
    },
    {
      "type": "compare",
      "topic": "2. Yarı · Rol Sınırları",
      "title": "Yazara ve kodcuya verilen net sınırlar",
      "data": {
        "left": {
          "label": "Yazar görevi",
          "items": [
            "3 proje özetini tek cümleye indir.",
            "Yalnız metin.md dosyasına dokun.",
            "profil.md dışından özellik uydurma."
          ]
        },
        "right": {
          "label": "Kodcu görevi",
          "items": [
            "375px telefonda kart taşmasını çöz.",
            "Yalnız style.css dosyasına dokun.",
            "Masaüstü 3 sütun düzenini bozma."
          ],
          "focus": [0, 1, 2]
        },
        "verdict": "Net sınır = sıfır çakışma, sıfır gereksiz değişiklik."
      },
      "minutes": 5,
      "notes": "19. Rol sınırları: İyi bir orkestra şefi işçiye 'projeyi düzelt' demez; tam olarak hangi dosyaya dokunacağını, neyi değiştireceğini ve neyi koruyacağını yazar.",
      "guide": "İki tarafta da aynı 3 kalıbın (ne yap, hangi dosya, neyi bozma) bulunduğunu gösterin.",
      "caps": [
        "Her role 3 şey söylenir: ne yap, hangi dosyaya dokun, neyi koru."
      ],
      "capAt": [0]
    },
    {
      "type": "chat",
      "topic": "2. Yarı · Denetçi Kontrolü",
      "title": "Denetçi ajana kontrol ettirme",
      "data": {
        "app": "Denetçi",
        "messages": [
          {
            "from": "user",
            "text": "Yazar metin.md'yi bitirdi, siteyi hemen teslim edelim mi?",
            "beat": 0
          },
          {
            "from": "ai",
            "text": "Kodcu henüz mobil düzeni bitirmedi. İkisi birleşip telefonda taşma testi yapılmadan onay vermiyorum.",
            "beat": 1
          }
        ],
        "note": "Yazan ajan kendi hatasını zor görür; *ayrı denetçi* taze gözle bakar."
      },
      "minutes": 5,
      "notes": "20. Denetçi kontrolü: Paralel çalışmada ilk biten parçayı görüp işi tamam sanma. İkisi birleşince denetçi son hâli kurallara göre kontrol eder, sonra sen onaylarsın.",
      "guide": "Metin değişiminin mobil düzeni nasıl etkileyebileceğini kısaca örnekleyin."
    },
    {
      "type": "editor",
      "topic": "2. Yarı · Biten İşi Nota Kaydetme",
      "title": "Biten işi tekrar nota kaydetme",
      "data": {
        "app": "Obsidian · Kapanış",
        "cursor": true,
        "from": "proje.md",
        "open": "son-oturum.md",
        "panel": "Oturum Kapanışı",
        "files": [
          { "name": "proje.md" },
          { "name": "son-oturum.md", "isNew": true }
        ],
        "fromContent": [
          "# Proje: Portfolyo Vitrini",
          "Açık iş 1: metin.md kısalacak",
          "Açık iş 2: style.css mobil taşma"
        ],
        "content": [
          "# Son Oturum",
          "- Tamamlandı: metin.md + mobil düzen",
          "- Kontrol: Denetçi onayladı (0 taşma)",
          "- Sıradaki iş: Gerçek GitHub linklerini ekle"
        ],
        "agentSteps": [
          "Ne bittiğini 1 satır yaz",
          "Nasıl test edildiğini ekle",
          "Sıradaki işi nota bırak"
        ]
      },
      "minutes": 5,
      "notes": "21. Biten işi nota kaydetme: Oturumu kapatırken 15 saniye ayırıp 'ne bitti, sıradaki ne' diye son-oturum.md dosyasına yazdırıyoruz. Bir hafta sonra geri geldiğinde kaldığın saniyeden devam edersin.",
      "guide": "Döngünün böyle kapandığını (nottan oku → yap → nota geri yaz) vurgulayın.",
      "caps": [
        "Oturumu kapatırken 3 satır not bırak; haftaya sıfırdan başlamazsın."
      ],
      "capAt": [0]
    },
    {
      "type": "checklist",
      "topic": "2. Yarı · Yarın Nereden Başlarsın?",
      "title": "İlk 1 haftalık başlangıç planı",
      "data": {
        "items": [
          {
            "text": "1. Gün: Aktif bir dersin veya projen için 10 satırlık proje.md aç.",
            "state": "ok",
            "tag": "Hafıza"
          },
          {
            "text": "2. Gün: Klasöre 5 satırlık AGENTS.md ekle (dil, plan, uydurma yasağı).",
            "state": "ok",
            "tag": "Kural"
          },
          {
            "text": "3. Gün: Küçük bir gerçek işi plan → üretim → kontrol döngüsünden geçir.",
            "state": "ok",
            "tag": "Uygulama"
          }
        ]
      },
      "minutes": 4,
      "notes": "22. İlk 1 hafta planı: Eğitimden çıkınca en önemli şey ertesi gün uygulamaya geçmek. Bu 3 adımı tek bir ders ödevinde ya da kendi projende denemen yeter.",
      "guide": "Göz korkutmayan, yarın sabah hemen yapılabilecek 3 adım olduğunu vurgulayın.",
      "caps": [
        "En iyi sistem, yarın sabah tek bir gerçek işinde kullanmaya başladığın sistemdir."
      ],
      "capAt": [0]
    },
    {
      "type": "compare",
      "topic": "2. Yarı · Ücretsiz ve Öğrenci Araçları",
      "title": "Ücretsiz başlangıç ile ileri düzen",
      "data": {
        "left": {
          "label": "Ücretsiz / Öğrenci başlangıcı",
          "items": [
            "Obsidian veya düz klasör (tamamen ücretsiz).",
            "GitHub Student Pack, VS Code ve ücretsiz kotalar.",
            "Tek bir proje.md + 5 satır AGENTS.md ile tam verim."
          ]
        },
        "right": {
          "label": "İş büyüdükçe",
          "items": [
            "Claude Code, Codex veya Antigravity abonelikleri.",
            "Paralel roller ve kendi skill şablonların.",
            "Büyük projelerde otomatik test ve denetim."
          ],
          "focus": [0, 1, 2]
        },
        "verdict": "Pahalı abonelik şart değil; doğru düzen ücretsiz araçta da harika çalışır."
      },
      "minutes": 5,
      "notes": "23. Ücretsiz başlangıç: 'Bunun için para ödemek şart mı?' diye çok soruluyor. Hayır. Obsidian, VS Code ve GitHub Student Pack ile ücretsiz başlayıp bu düzenin tamamını hemen kurabilirsin.",
      "guide": "GitHub Student Pack'i öğrenci mailiyle ücretsiz alabileceklerini hatırlatın.",
      "caps": [
        "Farkı yaratan şey pahalı abonelik değil; kurduğun basit çalışma düzenidir."
      ],
      "capAt": [0]
    },
    {
      "type": "checklist",
      "topic": "2. Yarı · Güvenlik ve Gizlilik",
      "title": "Ajan kullanırken asla unutma",
      "data": {
        "items": [
          {
            "text": "Şifre, API anahtarı, kimlik ve banka bilgisini ajan sohbetine yapıştırma.",
            "state": "warn",
            "tag": "Gizlilik"
          },
          {
            "text": "Sunum veya paylaşımda gerçek özel notların yerine ayrı demo klasörü kullan.",
            "state": "warn",
            "tag": "Demo"
          },
          {
            "text": "Silme, e-posta gönderme ve yayınlama işini her zaman kendi onayında tut.",
            "state": "warn",
            "tag": "Onay"
          }
        ]
      },
      "minutes": 4,
      "notes": "24. Güvenlik ve gizlilik: Ajan çok hızlı çalışır; o yüzden gizli bilgilerini dışarıda tutmak ve geri dönüşü olmayan işleri onayına bağlamak her zaman şarttır.",
      "guide": "Bugün kendi gerçek vault'umuz yerine neden demo-vault kullandığımızı canlı örnek olarak gösterin.",
      "caps": [
        "Hızlı ajan, net güvenlik sınırları içinde güvenle kullanılır."
      ],
      "capAt": [0]
    },
    {
      "type": "quiz",
      "topic": "2. Yarı · Hızlı Tekrar",
      "title": "Yeni bir projede ilk ne yaparsın?",
      "data": {
        "question": "Yeni bir dönem projesine ajanla başlarken en doğru ilk adım hangisidir?",
        "options": [
          "Tek satır yazıp bütün projeyi bir anda kodlatmak",
          "Klasöre kısa bir proje.md ve 5 satırlık AGENTS.md koyup önce plan istemek",
          "Her seferinde eski sohbetleri kopyalayıp yeni sohbete yapıştırmak",
          "Hata çıkınca tüm dosyaları silmek"
        ],
        "answer": 1,
        "why": "Kısa bir proje notu, 5 satırlık kural ve önce plan istemek üç günün bütün özünü tek adımda toplar."
      },
      "minutes": 4,
      "notes": "25. Hızlı tekrar: Üç günün bütün mantığını tek soruda topladık. Artık yeni bir işe başlarken refleksiniz bu olacak.",
      "guide": "Salonda son kez el kaldırtarak enerjiyi yükseltin.",
      "caps": [
        "proje.md + AGENTS.md + önce plan = temiz başlangıç."
      ],
      "capAt": [0]
    },
    {
      "type": "activity",
      "topic": "2. Yarı · İlk Kural Dosyanı Yaz",
      "title": "Kendi ilk kural dosyanı yaz",
      "minutes": 6,
      "data": {
        "minutes": 4,
        "instruction": "Aktif bir dersin veya projen için *5 satırlık AGENTS.md* kural dosyası yaz.",
        "example": "1. Kaynak notlar/ klasörü · 2. Önce plan göster · 3. Bilmediğini sor · 4. Türkçe anlat · 5. Bitince kontrol listesi ver."
      },
      "notes": "26. İlk kural dosyanı yaz: 4 dakika herkes kendi gerçek projesi veya dersi için 5 satırlık kural dosyası yazsın. Son 2 dakikada 2 örneği birlikte okuyalım.",
      "guide": "4 dk yazım + 2 dk gönüllü paylaşımları alıp eksik onay/kontrol kuralı varsa birlikte ekleyin.",
      "caps": [
        "5 net kural, yüzlerce uzun sohbetten daha çok iş görür."
      ],
      "capAt": [0]
    },
    {
      "type": "recap",
      "topic": "2. Yarı · Üç Günün Özeti",
      "title": "Üç günden aklımızda kalanlar",
      "data": {
        "points": [
          "1. Gün: Sohbetten ajana geç — dosya, video ve .md notlarla çalış.",
          "2. Gün: Önce plan yaptır, sıfırdan çalışan iş üret, net hata bildir.",
          "3. Gün: İkinci beyin, kural dosyası ve rol ayrımıyla kendi sistemini kur."
        ],
        "next": "Yarın bilgisayarı aç, tek bir projen için 5 satırlık AGENTS.md yaz ve başla."
      },
      "minutes": 4,
      "notes": "27. Kapanış: Üç gün boyunca araç isimlerinden çok, araçlar değişse de geçerli kalacak pratik bir düzen kurduk. Katılımınız için teşekkürler — tüm sorularınızı alabiliriz.",
      "guide": "Son soru-cevap ve kapanış."
    }
  ]
};
