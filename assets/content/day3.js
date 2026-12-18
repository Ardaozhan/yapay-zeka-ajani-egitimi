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
      "notes": "1. Giriş (1. Yarı · 60 dk): Son güne hoş geldiniz. İlk gün ajanı tanıdık, dün tek bir ajanı usta gibi yönettik. Bugün zirvedeyiz: kendi kalıcı ajan sistemimizi (İkinci Beyin, AGENTS.md, Skill ve çoklu ajan orkestrasyonu) 4 canlı demoyla kurup çalıştıracağız.",
      "guide": "Salona 'Aynı projeyi yeni sohbette 5. kez baştan anlatmaktan sıkılan var mı?' diye sorarak açın."
    },
    {
      "type": "bigtype",
      "topic": "1. Yarı · Bugünün Büyük Resmi",
      "title": "Tek seferlik sohbetten *kalıcı sisteme*.",
      "data": {
        "tiles": [
          ["Hafıza", "Notların kendi bilgisayarında durur"],
          ["Kurallar", "AGENTS.md + Skill bir kez yazılır"],
          ["Roller", "Tek ajana yığma, paralel çalıştır"]
        ]
      },
      "minutes": 4,
      "notes": "2. Bugünün hedefi: Bugün 3 parçayı birleştireceğiz: dosya tabanlı hafıza, kalıcı kural/skill dosyaları ve çoklu ajan. Bunları kurduğunda araç değişse bile düzenin sende kalır.",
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
      "minutes": 4,
      "notes": "5. İkinci beyin nedir?: Proje notlarını, kararlarını ve nerede kaldığını birbirine bağlı düz .md dosyalarında tutmaya 'ikinci beyin' diyoruz. Obsidian ücretsiz ve çok rahat ama düz bir klasör bile aynı işi görür.",
      "guide": "Notlar arası bağlantıları animasyon üzerinde sade biçimde gösterin.",
      "caps": [
        "İkinci beyin, kararlarını ve notlarını kendi bilgisayarında düzenli tutmaktır."
      ],
      "capAt": [0]
    },
    {
      "type": "compare",
      "topic": "1. Yarı · Kural Dosyası (AGENTS.md)",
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
      "minutes": 4,
      "notes": "6. Kural dosyası nedir?: Proje klasörüne koyduğun AGENTS.md veya CLAUDE.md dosyasını ajan her açılışta otomatik okur. Her seferinde 'Türkçe konuş, plan sun, uydurma' diye tekrar yazmazsın.",
      "guide": "Kalıcı kural ile bugünkü tek seferlik istek farkını netleştirin.",
      "caps": [
        "Kural dosyası, ajanın her oturumda otomatik uyduğu çalışma rehberidir."
      ],
      "capAt": [0]
    },
    {
      "type": "demo",
      "topic": "1. Yarı · Canlı Demo 1: AGENTS.md Farkı",
      "title": "Kural dosyası varken ajan nasıl davranır?",
      "minutes": 6,
      "data": {
        "goal": "Ajanın *AGENTS.md* dosyasını okuyup kurallara anında nasıl uyduğunu canlı görelim.",
        "promptTitle": "Canlı Demo 1 · 1-kural-testi/ klasörü",
        "prompt": "1-kural-testi/AGENTS.md ve gorev-notu.md dosyalarını oku. Görevi yapmadan önce kurallara göre nasıl ilerleyeceğini 3 maddede özetle.",
        "notice": [
          "Onay almadan dosya yazmadı mı?",
          "Dil ve biçim kuralına otomatik uydu mu?",
          "Aynı uyarıları promptta tekrar yazmamız gerekti mi?"
        ],
        "fallback": "Masaüstündeki 3. gün / 1-kural-testi/AGENTS.md dosyasını açıp 5 kuralı birlikte inceleyelim."
      },
      "notes": "7. Canlı Demo 1: Sadece anlatmıyoruz, hemen canlı test ediyoruz. Promptta hiç 'plan sun, Türkçe konuş, uydurma' yazmadık — ama ajan bunların hepsini AGENTS.md'den okuyup otomatik uyguluyor.",
      "guide": "Masaüstündeki 3. gün / 1-kural-testi/ klasöründe PROMPTLAR.md Demo 1 komutunu çalıştırın.",
      "caps": [
        "Kuralları AGENTS.md'ye yazdığında her oturumda tek satırla aynı kaliteyi alırsın."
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
            "text": "Her seferinde 20 satır anlatmak yerine sadece o skill dosyasının adını söyle.",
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
      "notes": "8. Skill nedir?: Haftada birkaç kez aynı tür işi yapıyorsan (ör. ders raporu veya ödev formatı) adımlarını kısa bir Markdown dosyasına yazıyorsun. Buna 'skill' deniyor.",
      "guide": "AGENTS.md'nin proje genel kuralları, Skill'in ise belirli bir işin tarifi olduğunu vurgulayın.",
      "caps": [
        "Sık yaptığın işi bir kez yaz, her seferinde tek komutla çalıştır."
      ],
      "capAt": [0]
    },
    {
      "type": "demo",
      "topic": "1. Yarı · Canlı Demo 2: Skill Çalıştırma",
      "title": "Tek komutla ders raporu skill'i çalıştıralım",
      "minutes": 6,
      "data": {
        "goal": "20 satır prompt yazmadan *skills/ders-raporu.md* şablonuyla düzenli rapor çıkaralım.",
        "promptTitle": "Canlı Demo 2 · 2-skill-ornek/ klasörü",
        "prompt": "2-skill-ornek/skills/ders-raporu.md skill dosyasını uygula. Kaynak: 2-skill-ornek/lab-notu.md. Çıktıyı 2-skill-ornek/rapor.md olarak hazırla.",
        "notice": [
          "Rapor başlıkları skill şablonuyla birebir aynı mı?",
          "Robot klişeleri ve uydurma sayı yok mu?",
          "Aynı skill haftaya başka bir derste de çalışır mı?"
        ],
        "fallback": "2-skill-ornek/skills/ders-raporu.md şablonunu açıp yapısını birlikte inceleyelim."
      },
      "notes": "9. Canlı Demo 2: Bakın komutum sadece 2 satır. Ama ajan arka planda 15 maddelik rapor formatımızı, dil kurallarımızı ve kontrol listemizi skill dosyasından okuyup birebir uyguluyor.",
      "guide": "Masaüstündeki 3. gün / 2-skill-ornek/ klasöründe PROMPTLAR.md Demo 2 komutunu çalıştırın.",
      "caps": [
        "2 satır komut + 1 skill dosyası = her seferinde aynı standartta çıktı."
      ],
      "capAt": [0]
    },
    {
      "type": "bigtype",
      "topic": "1. Yarı · Tek Ajan Neden Yetmiyor?",
      "title": "Tek ajan neden *yetmiyor*?",
      "data": {
        "tiles": [
          ["Şişer", "Sohbet uzadıkça baştaki kuralları unutur"],
          ["Körleşir", "Yazan ajan kendi hatasını zor görür"],
          ["Yavaşlar", "İlgisiz işler tek kuyrukta birbirini bekler"]
        ]
      },
      "minutes": 4,
      "notes": "10. Tek ajan neden yetmiyor?: Küçük işlerde tek ajan harika. Ama iş büyüyünce aynı sohbette hem metin, hem tasarım, hem kod, hem kontrol yaptırmak kaliteyi düşürür.",
      "guide": "Tek kişiye aynı anda 5 farklı iş yığma benzetmesini kullanın."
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
      "minutes": 3,
      "notes": "11. Sıralı çalışma: Önce tek ajanın tek kuyrukta nasıl beklediğini görelim. Birbiriyle ilgisi olmayan işler bile sırayla yapılıyor ve aynı sohbet şişiyor.",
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
      "minutes": 4,
      "notes": "12. Çoklu ajan ve rol ayrımı: İşi rollere böldüğünde yazar sadece metne, kodcu sadece koda, denetçi sadece kontrole odaklanır. Hem iş aynı anda biter hem hata azalır.",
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
      "minutes": 4,
      "notes": "13. Altın kural: Aynı anda birden fazla ajan çalıştırırken iki ajan asla aynı dosyaya dokunmaz. Herkes kendi dosyasında çalışınca kimse kimsenin işini ezmez.",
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
      "minutes": 3,
      "notes": "14. Denetçi neden ayrı olmalı?: Kendi yazını okurken yazım hatasını zor görürsün ama arkadaşın hemen yakalar. Ajanlarda da durum birebir aynıdır.",
      "guide": "Hızlı oylama yapıp kendi yazısını kontrol eden öğrenci benzetmesini verin.",
      "caps": [
        "Üretenle denetleyeni ayırmak, gizli hataları yakalamanın en kolay yoludur."
      ],
      "capAt": [0]
    },
    {
      "type": "checklist",
      "topic": "1. Yarı · Dış Araçlar (MCP)",
      "title": "Ajan dosya dışına nasıl çıkar? (MCP mantığı)",
      "data": {
        "items": [
          {
            "text": "Tarayıcı (Playwright): Siteyi açar, tıklar, ekran görüntüsü alıp kontrol eder.",
            "state": "ok",
            "tag": "Tarayıcı"
          },
          {
            "text": "Notlar ve Drive: Obsidian vault'unda veya Google Drive'da doğrudan arama yapar.",
            "state": "ok",
            "tag": "Bilgi"
          },
          {
            "text": "Tek ortak priz: MCP sayesinde her araca ayrı kod yazmadan bağlanır.",
            "state": "ok",
            "tag": "MCP"
          }
        ]
      },
      "minutes": 3,
      "notes": "15. MCP mantığı (1. Yarı kapanış): 'Peki ajan sadece klasördeki dosyaları mı görür?' Hayır. MCP dediğimiz ortak bağlantı standardıyla tarayıcıya, Obsidian notlarına, GitHub'a veya Drive'a bağlanabilir. Aradan sonra tüm sistemi canlı çalıştırıyoruz.",
      "guide": "MCP'yi 'ajanlar için USB-C prizi' diye 1 cümlede özetleyip 10 dakikalık araya çıkın.",
      "caps": [
        "MCP, ajanın dosya dışındaki araçlara (tarayıcı, notlar, GitHub) bağlanma prizidir."
      ],
      "capAt": [0]
    },
    {
      "type": "break",
      "title": "dakika ara",
      "data": {
        "minutes": 10,
        "back": "Dönüşte gerçek sistemin demo klasörüyle canlı orkestrasyon, denetim ve kapanış atölyesi."
      },
      "minutes": 10,
      "notes": "10 dakika ara. Dönüşte Masaüstü / 3. gün / 3-demo-vault klasörüyle canlı orkestrasyon yapacağız.",
      "guide": "3. gün demo klasörünü ve ajan oturumunu hazır tutun."
    },
    {
      "type": "folder",
      "topic": "2. Yarı · Gerçek Sistemim (Demo)",
      "title": "Benim gerçek sistemim nasıl çalışıyor?",
      "data": {
        "folder": "3-demo-vault",
        "caption": "Kişisel veriler olmadan, tüm sistemi gösteren 4 ana dosya",
        "cursor": true,
        "files": [
          { "name": "AGENTS.md", "note": "Kalıcı kurallar" },
          { "name": "proje.md", "note": "Proje hedefi ve kararlar" },
          { "name": "son-oturum.md", "note": "En son nerede kaldık?" },
          { "name": "profil.md", "note": "Gerçek proje bilgileri" }
        ]
      },
      "minutes": 4,
      "notes": "17. Gerçek sistemim (2. Yarı · 60 dk): Kendi gerçek düzenimin birebir küçük kopyasını hazırladık. İçinde gizli bir yazılım yok: sadece 4 tane sade Markdown dosyası var.",
      "guide": "Masaüstü / 3. gün / 3-demo-vault içindeki 4 dosyayı 1 dakika içinde ekranda gösterin.",
      "caps": [
        "Büyük görünen sistemin kalbinde sadece 4 temiz Markdown dosyası var."
      ],
      "capAt": [0]
    },
    {
      "type": "demo",
      "topic": "2. Yarı · Canlı Demo 3: Orkestrasyon",
      "title": "Nottan bağlam çekip işi rollere bölelim",
      "data": {
        "goal": "Ajan önce *notları okusun*, sonra işi *iki role* bölüp yürütüp denetlesin.",
        "promptTitle": "Canlı Demo 3 · 3-demo-vault/ klasörü",
        "prompt": "3-demo-vault/ notlarını oku. Yazar yalnız metin.md'yi kısaltsın, Kodcu yalnız style.css mobil taşmasını çözsün. Bitince Denetçi rapor çıkarsın.",
        "notice": [
          "Ajan önceki kararları nottan yakaladı mı?",
          "Yazar ve Kodcu yalnız kendi dosyasına mı dokundu?",
          "Denetçi eksikleri ayrı gözle kontrol etti mi?"
        ],
        "fallback": "3-demo-vault/ içindeki dosyalar üzerinden her adımın çıktısını birlikte inceleyelim."
      },
      "minutes": 8,
      "notes": "18. Canlı Demo 3 — Orkestrasyon: Şimdi PROMPTLAR.md içindeki 3. demo komutunu veriyoruz. Ajanın önce notları okuyup kaldığımız yeri anlamasını, sonra işi iki role bölmesini canlı izleyelim.",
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
          { "kind": "cmd", "text": "claude \"3-demo-vault oku, yazar ve kodcuyu paralel baslat\"" },
          { "kind": "out", "text": "Yuklendi: AGENTS.md + proje.md + son-oturum.md" },
          { "kind": "say", "text": "Paralel: yazar -> metin.md | kodcu -> style.css" },
          { "kind": "ok", "text": "Denetci PASS · Onay sonrasi son-oturum.md guncellendi" }
        ]
      },
      "minutes": 4,
      "notes": "19. Terminalde orkestra akışı: Her şey gözünün önünde ve okunabilir. Hangi notun okunduğunu, kimin hangi dosyaya dokunduğunu ve denetçi sonucunu tek ekranda görüyorsun.",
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
      "minutes": 4,
      "notes": "20. Rol sınırları: İyi bir orkestra şefi işçiye 'projeyi düzelt' demez; tam olarak hangi dosyaya dokunacağını, neyi değiştireceğini ve neyi koruyacağını yazar.",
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
      "minutes": 4,
      "notes": "21. Denetçi kontrolü: Paralel çalışmada ilk biten parçayı görüp işi tamam sanma. İkisi birleşince denetçi son hâli kurallara göre kontrol eder, sonra sen onaylarsın.",
      "guide": "Metin değişiminin mobil düzeni nasıl etkileyebileceğini kısaca örnekleyin."
    },
    {
      "type": "demo",
      "topic": "2. Yarı · Canlı Demo 4: Hafıza Kapanışı",
      "title": "Biten işi nota yaz, yeni oturumda devam et",
      "minutes": 6,
      "data": {
        "goal": "Oturumu kapatırken *son-oturum.md* dosyasını güncelleyip yeni oturumda 5 saniyede devam edelim.",
        "promptTitle": "Canlı Demo 4 · Kapanış ve taze açılış",
        "prompt": "Denetim raporunu onaylıyorum. Tamamlanan işleri, doğrulamayı ve sıradaki adımı 3-demo-vault/son-oturum.md dosyasına 3 maddede kaydet.",
        "notice": [
          "3 kısa maddeyle net kapanış yazdı mı?",
          "Yeni oturum 5 saniyede kaldığı yeri bildi mi?",
          "Haftaya sıfırdan anlatman gerekir mi?"
        ],
        "fallback": "son-oturum.md dosyasının önceki ve sonraki hâlini yan yana inceleyelim."
      },
      "notes": "22. Canlı Demo 4: Döngüyü kapatan 15 saniye budur. Oturumu kapatırken son-oturum.md güncellenir; sonra taze bir oturum açıp 'nerede kalmıştık?' dediğinde ajan 5 saniyede birebir hatırlar.",
      "guide": "PROMPTLAR.md Demo 4 komutunu çalıştırıp yeni temiz oturumda hatırlama testini yapın.",
      "caps": [
        "Oturumu kapatırken 3 satır not bırak; haftaya kaldığın saniyeden devam et."
      ],
      "capAt": [0]
    },
    {
      "type": "editor",
      "topic": "2. Yarı · Kapanış Notu Örneği",
      "title": "İyi bir son-oturum.md dosyası nasıl görünür?",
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
      "minutes": 4,
      "notes": "23. Kapanış notu örneği: Uzun rapor değil — sadece 3 satır: ne bitti, nasıl doğrulandı, sıradaki adım ne. Bu 3 satır bir sonraki oturumda 20 dakika kazandırır.",
      "guide": "3 satırlık sadeliği özellikle işaret edin.",
      "caps": [
        "3 satır yeter: ne bitti, nasıl doğrulandı, sıradaki adım ne?"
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
            "text": "3. Gün: Sık yaptığın tek bir iş için kısa bir skill dosyası oluştur.",
            "state": "ok",
            "tag": "Skill"
          }
        ]
      },
      "minutes": 4,
      "notes": "24. İlk 1 hafta planı: İlk gün dev sistem kurmaya çalışma. Bu 3 küçük adımı tek bir ders ödevinde ya da kendi projende denemen yeter.",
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
            "Paralel roller ve kendi skill arşivin.",
            "Büyük projelerde otomatik test ve denetim."
          ],
          "focus": [0, 1, 2]
        },
        "verdict": "Pahalı abonelik şart değil; doğru düzen ücretsiz araçta da harika çalışır."
      },
      "minutes": 4,
      "notes": "25. Ücretsiz başlangıç: 'Bunun için para ödemek şart mı?' diye çok soruluyor. Hayır. Obsidian, VS Code ve GitHub Student Pack ile ücretsiz başlayıp bu düzenin tamamını hemen kurabilirsin.",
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
      "notes": "26. Güvenlik ve gizlilik: Ajan çok hızlı çalışır; o yüzden gizli bilgilerini dışarıda tutmak ve geri dönüşü olmayan işleri onayına bağlamak her zaman şarttır.",
      "guide": "Bugün kendi gerçek vault'umuz yerine neden 3-demo-vault kullandığımızı canlı örnek olarak gösterin.",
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
      "minutes": 3,
      "notes": "27. Hızlı tekrar: Üç günün bütün mantığını tek soruda topladık. Artık yeni bir işe başlarken refleksiniz bu olacak.",
      "guide": "Salonda son kez el kaldırtarak enerjiyi yükseltin.",
      "caps": [
        "proje.md + AGENTS.md + önce plan = temiz başlangıç."
      ],
      "capAt": [0]
    },
    {
      "type": "activity",
      "topic": "2. Yarı · İlk Kural Dosyanı Yaz",
      "title": "Kendi ilk AGENTS.md taslağını yaz",
      "minutes": 6,
      "data": {
        "minutes": 4,
        "instruction": "Aktif bir dersin veya projen için *5 satırlık AGENTS.md* kural dosyası yaz.",
        "example": "1. Kaynak notlar/ klasörü · 2. Önce plan göster · 3. Bilmediğini sor · 4. Türkçe anlat · 5. Bitince kontrol listesi ver."
      },
      "notes": "28. İlk kural dosyanı yaz: 4 dakika herkes kendi gerçek projesi veya dersi için 5 satırlık kural dosyası yazsın. Son 2 dakikada 2 örneği birlikte okuyalım.",
      "guide": "4 dk yazım + 2 dk gönüllü paylaşımları alıp eksik onay/kontrol kuralı varsa birlikte ekleyin.",
      "caps": [
        "5 net kural, yüzlerce uzun sohbetten daha çok iş görür."
      ],
      "capAt": [0]
    },
    {
      "type": "checklist",
      "topic": "2. Yarı · Eğitimden Çıkarken",
      "title": "Bugün eve gidince yapacağın 3 şey",
      "data": {
        "items": [
          {
            "text": "Obsidian veya düz bir klasörde tek bir proje.md aç.",
            "state": "ok",
            "tag": "1"
          },
          {
            "text": "Az önce yazdığın 5 satırlık AGENTS.md dosyasını içine koy.",
            "state": "ok",
            "tag": "2"
          },
          {
            "text": "GitHub Student Pack'i aktif et ve bu hafta 1 gerçek ödevini bu düzenle bitir.",
            "state": "ok",
            "tag": "3"
          }
        ]
      },
      "minutes": 2,
      "notes": "29. Eve gidince 3 şey: Bilgi uygulanmazsa 1 haftada uçup gider. Bu akşam sadece 10 dakikanı ayırıp ilk klasörünü ve 5 satırlık kural dosyanı aç.",
      "guide": "Kısa, net bir kapanış çağrısı yapın.",
      "caps": [
        "10 dakikada kur, bu hafta 1 gerçek işinde dene."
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
          "2. Gün: Önce plan yaptır, farklı işler üret, hatayı 3 parçada bildir.",
          "3. Gün: İkinci beyin, AGENTS.md, Skill ve rol ayrımıyla kendi sistemini kur."
        ],
        "next": "Yarın bilgisayarı aç, tek bir projen için 5 satırlık AGENTS.md yaz ve başla."
      },
      "minutes": 3,
      "notes": "30. Kapanış: Üç gün boyunca araç isimlerinden çok, araçlar değişse de geçerli kalacak pratik bir düzen kurduk. Katılımınız için teşekkürler — tüm sorularınızı alabiliriz.",
      "guide": "Son soru-cevap ve kapanış."
    }
  ]
};
