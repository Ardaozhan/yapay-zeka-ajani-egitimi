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
      "notes": "1. Giriş (1. Yarı · 60 dk): Son güne hoş geldiniz. 1. Yarıda tek bir ajanla kendi kalıcı düzenimizi (Obsidian ikinci beyin, AGENTS.md ve Skill) kuracağız. Aradan sonra 2. Yarıda işi büyütüp çoklu ajan ve paralel çalışmaya geçeceğiz.",
      "guide": "Bugünün iki net parçası olduğunu söyleyin: 1. Yarı = Hafıza + Kural + Skill · 2. Yarı = Çoklu Ajan."
    },
    {
      "type": "chat",
      "topic": "1. Yarı · Sorun: Yeni Sohbet Dünü Unutur",
      "title": "Her yeni sohbette baştan anlatma derdi",
      "data": {
        "app": "Yeni Sohbet",
        "messages": [
          {
            "from": "user",
            "text": "Dün konuştuğumuz projedeki filtreyi güncelle ve mobil taşmayı düzelt.",
            "beat": 0
          },
          {
            "from": "ai",
            "text": "Hangi projeden bahsediyorsun? Önceki kararları ve dosyaları göremiyorum.",
            "beat": 1
          }
        ],
        "note": "Yeni sohbet *dünü hatırlamaz*; hafızayı kendi bilgisayarında dosya olarak kurarsın."
      },
      "minutes": 4,
      "notes": "2. Sorun: Büyük bir işte en yorucu şey her yeni sohbette her şeyi sıfırdan anlatmaktır. Çözüm uygulamanın hafızasına güvenmek değil, notlarını kendi klasöründe tutmaktır.",
      "guide": "Salona 'Aynı projeyi yeni sohbette defalarca anlatmaktan sıkılan var mı?' diye sorun."
    },
    {
      "type": "compare",
      "topic": "1. Yarı · Çözüm: Kendi Not Klasörün",
      "title": "Sohbet geçmişi değil, kendi not klasörün",
      "data": {
        "left": {
          "label": "Sohbet geçmişine güvenmek",
          "items": [
            "Eski kararlar yüzlerce mesajın arasında kaybolur.",
            "Başka bir ajana geçince bütün geçmiş orada kalır.",
            "Her yeni sohbette her şeyi baştan anlatırsın."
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
      "notes": "3. Kendi not klasörün: Yarın daha iyi bir yapay zekâ çıksa bile notların kendi bilgisayarında düz .md dosyası olarak durduğu için sıfırdan başlamazsın.",
      "guide": "Platforma bağımlı olmamanın önemini 1 cümlede vurgulayın.",
      "caps": [
        "Hafızayı uygulamaya değil, kendi bilgisayarındaki .md notlarına emanet et."
      ],
      "capAt": [0]
    },
    {
      "type": "notes",
      "topic": "1. Yarı · İkinci Beyin Nedir?",
      "title": "İkinci beyin: Obsidian ve bağlı .md notları",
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
      "notes": "4. İkinci beyin nedir?: Proje notlarını, kararlarını ve nerede kaldığını birbirine [[...]] ile bağlı düz .md dosyalarında tutmaya 'ikinci beyin' diyoruz. Obsidian ücretsiz ve çok rahat çalışır.",
      "guide": "Notlar arası bağlantıları animasyon üzerinde sade biçimde gösterin.",
      "caps": [
        "İkinci beyin, notlarını ve kararlarını kendi bilgisayarında düzenli tutmaktır."
      ],
      "capAt": [0]
    },
    {
      "type": "checklist",
      "topic": "1. Yarı · Obsidian 2 Dakikada Kurulum",
      "title": "Obsidian nasıl kurulur ve ajana bağlanır?",
      "data": {
        "items": [
          {
            "text": "obsidian.md adresinden ücretsiz indir; hesap açmak ve eklenti kurmak şart değil.",
            "state": "ok",
            "tag": "1 · İndir"
          },
          {
            "text": "'Open folder as vault' deyip klasörünü seç; Ctrl+G ile not haritanı gör.",
            "state": "ok",
            "tag": "2 · Aç"
          },
          {
            "text": "Ajanı bağlamak için eklenti gerekmez; ajanı aynı klasörde açman yeter.",
            "state": "ok",
            "tag": "3 · Bağla"
          }
        ]
      },
      "minutes": 4,
      "notes": "5. Obsidian 2 dakikada kurulum: Obsidian'ın 'vault' dediği şey zaten düz bir Windows klasörü. Eklenti, tema, karmaşık ayar gerekmez — ilk ay saf hâliyle kullanmak en iyisi.",
      "guide": "Öğrencilere 'eklenti kurmaya takılmayın, düz klasör olarak açın' uyarısını verin.",
      "caps": [
        "Obsidian kasası düz bir klasördür; aynı klasörü ajanda açınca bağlantı tamamdır."
      ],
      "capAt": [0]
    },
    {
      "type": "demo",
      "topic": "1. Yarı · Canlı Demo 1: Tek Komutla Kurulum",
      "title": "Ajanla 15 saniyede İkinci Beyin kurduralım",
      "minutes": 6,
      "data": {
        "goal": "Elle klasör açmakla uğraşma; *tek promptla* ajana kendi İkinci Beynini kurdur.",
        "promptTitle": "Canlı Demo 1 · Sıfırdan İkinci Beyin",
        "prompt": "Burada 'ikinci-beyin' klasörü kur: AGENTS.md, Ana-Sayfa.md, Proje.md, Son-Oturum.md ve 1 skill ekle. [[...]] ile bağla ve yolunu genel kurala tanıt.",
        "notice": [
          "15 saniyede bağlı tüm notları oluşturdu mu?",
          "Obsidian'da Ctrl+G yapınca grafik hemen çıktı mı?",
          "Artık sadece 'beynimden oku' diyebilir miyiz?"
        ],
        "fallback": "Klasörü Obsidian'da 'Open folder as vault' ile açıp Ctrl+G grafiğini gösterelim."
      },
      "notes": "6. Canlı Demo 1: En güzel kısım bu — öğrenciler tek tek klasör açmak zorunda değil. Bu tek promptu ajana verdiklerinde ajan tüm yapıyı 15 saniyede kurup Obsidian'a hazır veriyor.",
      "guide": "PROMPTLAR.md içindeki Demo 0/1 kurulum promptunu canlı çalıştırıp Obsidian'da Ctrl+G basın!",
      "caps": [
        "Tek promptla İkinci Beynini kur; Obsidian'da açıp Ctrl+G ile haritanı gör."
      ],
      "capAt": [0]
    },
    {
      "type": "compare",
      "topic": "1. Yarı · Farklı Klasörden Erişim",
      "title": "Farklı projedeyken ajan beynimi nasıl bulur?",
      "data": {
        "left": {
          "label": "Yolu tanıtmadıysan",
          "items": [
            "'Obsidian'daki beynimden oku' dersen ajan bulamaz.",
            "Klasörün Masaüstü mü Belgeler mi olduğunu bilmez.",
            "Her seferinde tam klasör yolunu yazman gerekir."
          ]
        },
        "right": {
          "label": "Genel kurala 1 kez yazdıysan",
          "items": [
            "CLAUDE.md / AGENTS.md / User Rules'a yolu 1 kez yaz.",
            "Hangi proje klasöründe olursan ol 'beynimden oku' de.",
            "İş bitince 'beynime kaydet' de, direkt oraya yazsın."
          ],
          "focus": [0, 1, 2]
        },
        "verdict": "Klasör yolunu bir kez tanıt; ömür boyu sadece 'beynimden oku' de."
      },
      "minutes": 4,
      "notes": "7. Farklı klasörden erişim: Hiç hook veya kod bilmene gerek yok. Genel kural dosyasına klasör yolunu bir kez yazdırdığında ajan her projede beynini otomatik bulur.",
      "guide": "Hook olmadan sadece 2 satırlık genel kuralla bunun çözüldüğünü netleştirin.",
      "caps": [
        "Hook yok, kod yok: klasör yolunu genel kurala 1 kez yazmak yeter."
      ],
      "capAt": [0]
    },
    {
      "type": "compare",
      "topic": "1. Yarı · Kural Dosyası (AGENTS.md)",
      "title": "Kural dosyası: AGENTS.md ve CLAUDE.md",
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
      "notes": "8. Kural dosyası nedir?: Proje klasörüne koyduğun AGENTS.md veya CLAUDE.md dosyasını ajan her açılışta otomatik okur. Her seferinde aynı uyarıları tekrar yazmazsın.",
      "guide": "Kalıcı kural ile bugünkü tek seferlik istek farkını gösterin.",
      "caps": [
        "Kural dosyası, ajanın her oturumda otomatik uyduğu çalışma rehberidir."
      ],
      "capAt": [0]
    },
    {
      "type": "demo",
      "topic": "1. Yarı · Canlı Demo 2: AGENTS.md Testi",
      "title": "Kural dosyası varken ajan nasıl davranır?",
      "minutes": 6,
      "data": {
        "goal": "Ajanın *AGENTS.md* dosyasını okuyup kurallara otomatik nasıl uyduğunu görelim.",
        "promptTitle": "Canlı Demo 2 · 1-kural-testi/ klasörü",
        "prompt": "1-kural-testi/AGENTS.md ve gorev-notu.md dosyalarını oku. Görevi yapmadan önce nasıl ilerleyeceğini 3 maddede özetle ve eksik varsa sor.",
        "notice": [
          "Onay almadan hiçbir dosya yazmadı mı?",
          "Kayıt linkinin eksik olduğunu yakalayıp sordu mu?",
          "Promptta uzun kural yazmamız gerekti mi?"
        ],
        "fallback": "Masaüstündeki 3. gün / 1-kural-testi/AGENTS.md dosyasını açıp 5 kuralı inceleyelim."
      },
      "notes": "9. Canlı Demo 2: Promptta hiç 'plan sun, Türkçe konuş, uydurma' yazmadık — ama ajan bunların hepsini AGENTS.md'den okuyup otomatik uyguluyor.",
      "guide": "Masaüstündeki 3. gün / 1-kural-testi/ klasöründe PROMPTLAR.md Demo 1 komutunu çalıştırın.",
      "caps": [
        "Kuralları AGENTS.md'ye yazdığında her oturumda tek satırla aynı kaliteyi alırsın."
      ],
      "capAt": [0]
    },
    {
      "type": "checklist",
      "topic": "1. Yarı · Skill Nedir?",
      "title": "Skill: tekrarlayan işi tek komuta indirmek",
      "data": {
        "items": [
          {
            "text": "Sık yaptığın işi (ders raporu, CV, ödev kontrol) tek rehber dosyasına yaz.",
            "state": "ok",
            "tag": "Şablon"
          },
          {
            "text": "Her seferinde 20 satır anlatmak yerine sadece o skill dosyasını göster.",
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
      "notes": "10. Skill nedir?: AGENTS.md genel kurallarındır; Skill ise sık yaptığın belirli bir işin (ör. ders raporu) hazır tarifidir.",
      "guide": "AGENTS.md = genel kurallar, Skill = belirli işin tarifi ayrımını 1 cümlede verin.",
      "caps": [
        "Sık yaptığın işi bir kez tarif et, her seferinde tek komutla çalıştır."
      ],
      "capAt": [0]
    },
    {
      "type": "demo",
      "topic": "1. Yarı · Canlı Demo 3: Skill Çalıştırma",
      "title": "Tek komutla ders raporu skill'i çalıştıralım",
      "minutes": 6,
      "data": {
        "goal": "20 satır yazmadan *skills/ders-raporu.md* şablonuyla düzenli rapor çıkaralım.",
        "promptTitle": "Canlı Demo 3 · 2-skill-ornek/ klasörü",
        "prompt": "2-skill-ornek/skills/ders-raporu.md skill dosyasını uygula. Kaynak: 2-skill-ornek/lab-notu.md. Çıktıyı 2-skill-ornek/rapor.md olarak hazırla.",
        "notice": [
          "Rapor başlıkları skill şablonuyla birebir aynı mı?",
          "Eksik işlemci modelini uydurmadan belirtti mi?",
          "Aynı skill haftaya başka bir derste de çalışır mı?"
        ],
        "fallback": "2-skill-ornek/skills/ders-raporu.md şablonunu açıp yapısını birlikte inceleyelim."
      },
      "notes": "11. Canlı Demo 3: Sadece 2 satır yazdık ama ajan 5 bölümlü rapor yapısını, tabloyu, kelime sınırını ve kontrol listesini skill'den okuyup birebir uyguladı.",
      "guide": "Masaüstündeki 3. gün / 2-skill-ornek/ klasöründe PROMPTLAR.md Demo 2 komutunu çalıştırın.",
      "caps": [
        "2 satır komut + 1 skill dosyası = her seferinde aynı standartta çıktı."
      ],
      "capAt": [0]
    },
    {
      "type": "checklist",
      "topic": "1. Yarı · Dış Araçlar (MCP)",
      "title": "Ajan dosya dışına nasıl çıkar? (MCP)",
      "data": {
        "items": [
          {
            "text": "Tarayıcı (Playwright): Siteyi açar, tıklar, ekran görüntüsü alıp kontrol eder.",
            "state": "ok",
            "tag": "Tarayıcı"
          },
          {
            "text": "Notlar ve Drive: Obsidian veya Google Drive içinde doğrudan arama yapar.",
            "state": "ok",
            "tag": "Bilgi"
          },
          {
            "text": "Ajanların USB-C prizi: MCP sayesinde her araca tek standartla bağlanır.",
            "state": "ok",
            "tag": "MCP"
          }
        ]
      },
      "minutes": 3,
      "notes": "12. MCP mantığı: Ajan sadece klasördeki dosyaları görmez; MCP dediğimiz ortak bağlantı priziyle tarayıcıya, GitHub'a, Drive'a veya not sistemine bağlanabilir.",
      "guide": "MCP'yi teknik detaya boğmadan 'ajanların USB-C prizi' diye özetleyin.",
      "caps": [
        "MCP, ajanın dosya dışındaki uygulamalara bağlanma prizidir."
      ],
      "capAt": [0]
    },
    {
      "type": "quiz",
      "topic": "1. Yarı · Hızlı Kontrol",
      "title": "Farklı klasörde 'beynimden oku' ne zaman çalışır?",
      "data": {
        "question": "Başka bir proje klasöründeyken sadece 'Obsidian'daki beynimden oku' demek için ne gerekir?",
        "options": [
          "Her seferinde tüm notları kopyalayıp yapıştırmak",
          "İkinci beyin klasör yolunu genel kural dosyasına 1 kez yazmak",
          "Ücretli Obsidian eklentisi satın almak",
          "Bilgisayarı yeniden başlatmak"
        ],
        "answer": 1,
        "why": "Genel kural dosyasına yolu 1 kez tanıttığında ajan her projede ikinci beyninin yerini otomatik bilir."
      },
      "minutes": 4,
      "notes": "13. Hızlı quiz: İlk yarıyı tek soruyla pekiştirelim. Hook yok, ücretli eklenti yok — genel kurala tek satır yol yazmak yeter.",
      "guide": "Hızlı el kaldırmayla oylama yapın.",
      "caps": [
        "Yolu 1 kez tanıt, her projede 'beynimden oku' ve 'beynime kaydet' de."
      ],
      "capAt": [0]
    },
    {
      "type": "bigtype",
      "topic": "1. Yarı · 1. Yarı Özeti",
      "title": "Tek ajanlı *kişisel sistemin* hazır.",
      "data": {
        "tiles": [
          ["Hafıza", "Obsidian + bağlı .md notları"],
          ["Kural", "AGENTS.md ile otomatik disiplin"],
          ["Skill", "Tekrarlayan işe tek komut"]
        ]
      },
      "minutes": 3,
      "notes": "14. 1. Yarı kapanış: İlk yarıda tek bir ajanla kendi kalıcı sistemimizi kurduk. Aradan sonra vites büyütüyoruz: tek ajan yetmediğinde çoklu ajan ve paralel çalışmaya geçeceğiz.",
      "guide": "İlk 60 dakikayı toparlayıp 10 dakikalık araya çıkın."
    },
    {
      "type": "break",
      "title": "dakika ara",
      "data": {
        "minutes": 10,
        "back": "2. Yarıda çoklu ajan, paralel çalışma, canlı orkestrasyon ve kapanış atölyesi."
      },
      "minutes": 10,
      "notes": "10 dakika ara. Dönüşte 3-demo-vault klasörünü hazır tutun.",
      "guide": "Dönüş saatini söyleyin."
    },
    {
      "type": "bigtype",
      "topic": "2. Yarı · Tek Ajan Neden Yetmiyor?",
      "title": "İş büyüyünce tek ajan *yetmez*.",
      "data": {
        "tiles": [
          ["Şişer", "Sohbet uzadıkça baştaki kuralları unutur"],
          ["Körleşir", "Yazan ajan kendi hatasını zor görür"],
          ["Yavaşlar", "İlgisiz işler tek kuyrukta birbirini bekler"]
        ]
      },
      "minutes": 4,
      "notes": "16. Tek ajan neden yetmiyor? (2. Yarı · 60 dk): Küçük işlerde tek ajan harika. Ama iş büyüyünce aynı sohbette hem metin, hem tasarım, hem kod, hem kontrol yaptırmak kaliteyi düşürür.",
      "guide": "Tek kişiye 5 farklı iş yığma benzetmesiyle 2. yarıyı açın."
    },
    {
      "type": "split",
      "topic": "2. Yarı · Sıralı Çalışma Sorunu",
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
      "notes": "17. Sıralı çalışma: Önce tek ajanın tek kuyrukta nasıl beklediğini görelim. Birbiriyle ilgisi olmayan işler bile sırayla yapılıyor.",
      "guide": "37 saniyelik süreyi bir sonraki slaytla kıyaslamak için işaret edin.",
      "caps": [
        "Bağımsız işleri tek kuyruğa yığmak hem zaman hem odak kaybettirir."
      ],
      "capAt": [0]
    },
    {
      "type": "split",
      "topic": "2. Yarı · Çoklu Ajan ve Rol Ayrımı",
      "title": "İşi rollere böl: Yazar, Kodcu, Denetçi",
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
      "notes": "18. Rol ayrımı: İşi rollere böldüğünde yazar sadece metne, kodcu sadece koda, denetçi sadece kontrole odaklanır. Hem iş aynı anda biter hem hata azalır.",
      "guide": "Sürenin 37 sn'den 15 sn'ye düşmesini ve her rolün temiz bağlamda çalışmasını vurgulayın.",
      "caps": [
        "İşi rollere böldüğünde her ajan tek işe odaklanır ve aynı anda ilerler."
      ],
      "capAt": [0]
    },
    {
      "type": "parallel",
      "topic": "2. Yarı · Paralel Çalışma Kuralı",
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
      "notes": "19. Altın kural: Aynı anda birden fazla ajan çalıştırırken iki ajan asla aynı dosyaya dokunmaz. Herkes kendi dosyasında çalışınca kimse kimsenin işini ezmez.",
      "guide": "İki ajan aynı dosyaya yazarsa birbirinin işini ezeceğini hatırlatın.",
      "caps": [
        "Altın kural: aynı anda çalışan iki ajana asla aynı dosyayı verme."
      ],
      "capAt": [0]
    },
    {
      "type": "quiz",
      "topic": "2. Yarı · Denetçi Rolü",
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
      "notes": "20. Denetçi neden ayrı olmalı?: Kendi yazını okurken yazım hatasını zor görürsün ama arkadaşın hemen yakalar. Ajanlarda da durum birebir aynıdır.",
      "guide": "Hızlı oylama yapıp canlı sisteme geçin.",
      "caps": [
        "Üretenle denetleyeni ayırmak, gizli hataları yakalamanın en kolay yoludur."
      ],
      "capAt": [0]
    },
    {
      "type": "folder",
      "topic": "2. Yarı · Benim Gerçek Sistemim (Demo)",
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
      "notes": "21. Gerçek sistemim: Kendi gerçek düzenimin birebir küçük kopyası burada. Gizli bir yazılım yok: sadece 4 tane sade Markdown dosyası var.",
      "guide": "Masaüstü / 3. gün / 3-demo-vault içindeki 4 dosyayı 1 dakika içinde ekranda gösterin.",
      "caps": [
        "Büyük görünen sistemin kalbinde sadece 4 temiz Markdown dosyası var."
      ],
      "capAt": [0]
    },
    {
      "type": "demo",
      "topic": "2. Yarı · Canlı Demo 4: Orkestrasyon",
      "title": "Nottan bağlam çekip işi rollere bölelim",
      "data": {
        "goal": "Ajan önce *notları okusun*, sonra işi *iki role* bölüp yürütüp denetlesin.",
        "promptTitle": "Canlı Demo 4 · 3-demo-vault/ klasörü",
        "prompt": "3-demo-vault/ notlarını oku. Yazar yalnız metin.md'yi kısaltsın, Kodcu yalnız style.css mobil taşmasını çözsün. Bitince Denetçi rapor çıkarsın.",
        "notice": [
          "Ajan önceki kararları nottan yakaladı mı?",
          "Yazar ve Kodcu yalnız kendi dosyasına mı dokundu?",
          "Denetçi eksikleri ayrı gözle kontrol etti mi?"
        ],
        "fallback": "3-demo-vault/ içindeki dosyalar üzerinden her adımın çıktısını birlikte inceleyelim."
      },
      "minutes": 8,
      "notes": "22. Canlı Demo 4: Şimdi PROMPTLAR.md içindeki 3-demo-vault komutunu veriyoruz. Ajanın önce notları okuyup kaldığımız yeri anlamasını, sonra işi iki role bölmesini canlı izleyelim.",
      "guide": "3-demo-vault/ klasöründe canlı orkestrasyonu çalıştırın.",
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
      "notes": "23. Terminalde orkestra akışı: Her şey gözünün önünde ve okunabilir. Hangi notun okunduğunu, kimin hangi dosyaya dokunduğunu ve denetçi sonucunu tek ekranda görüyorsun.",
      "guide": "Terminaldeki her satırı az önceki canlı demoyla eşleştirin.",
      "caps": [
        "Şeffaf dosyalar ve net komutlarla tüm akış baştan sona izlenebilir."
      ],
      "capAt": [0]
    },
    {
      "type": "chat",
      "topic": "2. Yarı · Denetçi Kontrolü",
      "title": "Denetçi kontrolü: test edilmeden teslim yok",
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
        "note": "İlk biten parçayı görüp tamam sanma; *birleşik son hâl* kontrol edilir."
      },
      "minutes": 4,
      "notes": "24. Denetçi kontrolü: İki parça birleşince denetçi son hâli kurallara göre kontrol eder, sonra sen onaylarsın.",
      "guide": "Metin değişiminin mobil düzeni nasıl etkileyebileceğini kısaca örnekleyin."
    },
    {
      "type": "demo",
      "topic": "2. Yarı · Canlı Demo 5: Hafıza Kapanışı",
      "title": "Biten işi nota yaz, yeni oturumda devam et",
      "minutes": 6,
      "data": {
        "goal": "Oturumu kapatırken *son-oturum.md* dosyasını güncelleyip taze oturumda devam edelim.",
        "promptTitle": "Canlı Demo 5 · Kapanış ve hatırlama",
        "prompt": "Denetim raporunu onaylıyorum. Tamamlanan işleri, doğrulamayı ve sıradaki adımı 3-demo-vault/son-oturum.md dosyasına 3 maddede kaydet.",
        "notice": [
          "3 kısa maddeyle net kapanış yazdı mı?",
          "Yeni oturum 5 saniyede kaldığı yeri bildi mi?",
          "Haftaya sıfırdan anlatman gerekir mi?"
        ],
        "fallback": "son-oturum.md dosyasının önceki ve sonraki hâlini yan yana inceleyelim."
      },
      "notes": "25. Canlı Demo 5: Döngüyü kapatan 15 saniye budur. Oturumu kapatırken son-oturum.md güncellenir; sonra taze bir oturum açıp 'beynimden oku, nerede kalmıştık?' dediğinde 5 saniyede hatırlar.",
      "guide": "Kapanış notunu yazdırıp yeni temiz sohbette hatırlama testini canlı gösterin.",
      "caps": [
        "Oturumu kapatırken 3 satır not bırak; haftaya kaldığın saniyeden devam et."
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
      "notes": "26. Ücretsiz başlangıç: Obsidian, VS Code ve GitHub Student Pack ile hiç para ödemeden bugün öğrendiğin tüm düzeni hemen kurabilirsin.",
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
      "minutes": 3,
      "notes": "27. Güvenlik ve gizlilik: Ajan çok hızlı çalışır; o yüzden gizli bilgilerini dışarıda tutmak ve geri dönüşü olmayan işleri onayına bağlamak şarttır.",
      "guide": "Bugün kendi gerçek vault'umuz yerine neden 3-demo-vault kullandığımızı canlı örnek verin.",
      "caps": [
        "Hızlı ajan, net güvenlik sınırları içinde güvenle kullanılır."
      ],
      "capAt": [0]
    },
    {
      "type": "activity",
      "topic": "2. Yarı · İlk Kural Dosyanı Yaz",
      "title": "Kendi ilk AGENTS.md taslağını yaz",
      "minutes": 4,
      "data": {
        "minutes": 3,
        "instruction": "Aktif bir dersin veya projen için *5 satırlık AGENTS.md* kural dosyası yaz.",
        "example": "1. İkinci beyin yolu · 2. Önce plan göster · 3. Bilmediğini sor · 4. Türkçe anlat · 5. Son-Oturum.md'yi güncelle."
      },
      "notes": "28. Atölye: 3 dakika herkes kendi gerçek projesi veya dersi için 5 satırlık kural dosyası yazsın. Son 1 dakikada 1–2 örneği okuyalım.",
      "guide": "3 dk yazım + 1 dk gönüllü paylaşım.",
      "caps": [
        "5 net kural, yüzlerce uzun sohbetten daha çok iş görür."
      ],
      "capAt": [0]
    },
    {
      "type": "checklist",
      "topic": "2. Yarı · Bu Akşam 10 Dakika",
      "title": "Eve gidince yapacağın 3 şey",
      "data": {
        "items": [
          {
            "text": "Obsidian'ı indir, ajanına tek promptla 'ikinci-beyin' klasörünü kurdur.",
            "state": "ok",
            "tag": "1"
          },
          {
            "text": "Klasör yolunu genel kural dosyasına 1 kez tanıt ('beynimden oku' hazır).",
            "state": "ok",
            "tag": "2"
          },
          {
            "text": "GitHub Student Pack'i aç ve bu hafta 1 gerçek ödevini bu düzenle bitir.",
            "state": "ok",
            "tag": "3"
          }
        ]
      },
      "minutes": 2,
      "notes": "29. Eve gidince 3 şey: Bilgi uygulanmazsa 1 haftada uçup gider. Bu akşam 10 dakikanı ayırıp ilk ikinci beynini kur.",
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
          "3. Gün: İkinci beyin, AGENTS.md, Skill ve çoklu ajanla kendi sistemini kur."
        ],
        "next": "Bu akşam tek promptla kendi İkinci Beynini kur ve ilk işini başlat."
      },
      "minutes": 2,
      "notes": "30. Kapanış: Üç gün boyunca araç isimlerinden çok, araçlar değişse de geçerli kalacak pratik bir düzen kurduk. Katılımınız için teşekkürler — tüm sorularınızı alabiliriz.",
      "guide": "Son soru-cevap ve kapanış."
    }
  ]
};
