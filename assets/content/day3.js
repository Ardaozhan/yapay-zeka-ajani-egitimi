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
      "minutes": 4,
      "notes": "1. Giriş (1. Yarı · 60 dk): Son güne hoş geldiniz. İlk gün ajanı tanıdık, dün sıfırdan iş çıkardık. Bugün en keyifli kısımdayız: kendi kalıcı ajan sistemimizi (ikinci beyin, kural dosyaları, skill ve çoklu ajan) nasıl kurduğumuzu göreceğiz.",
      "guide": "Salona 'Aynı projeyi yeni sohbette defalarca baştan anlatmaktan sıkılan var mı?' diye sorarak başlayın."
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
      "minutes": 7,
      "notes": "2. Baştan anlatma sorunu: Büyük bir işte en yorucu şey her yeni sohbette sıfırdan anlatmaktır. Çözüm uygulamanın hafızasına güvenmek değil, kararları kendi klasöründe düz notlarda tutmaktır.",
      "guide": "Sohbet geçmişinde aramak yerine kendi not dosyanı göstermenin farkını vurgulayın."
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
      "minutes": 9,
      "notes": "3. İkinci beyin nedir?: Proje notlarını, aldığın kararları ve nerede kaldığını birbirine bağlı düz Markdown (.md) dosyalarında tutmaya 'ikinci beyin' diyoruz. Obsidian ücretsiz ve harika ama düz bir klasör bile aynı işi görür.",
      "guide": "Notların birbirine nasıl bağlandığını animasyon üzerinde sade biçimde gösterin.",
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
      "minutes": 8,
      "notes": "4. Ajan notlarımı nasıl okuyor?: Yeni bir oturum açtığında uzun uzun açıklama yazmıyorsun. Sadece 'proje.md ve son-oturum.md dosyalarını oku' diyorsun; ajan 5 saniyede tüm geçmişi yükleyip kaldığın yerden devam ediyor.",
      "guide": "Hangi ajanı kullanırsan kullan (Claude, Codex, Antigravity) hepsinin aynı .md dosyalarını okuyabildiğini vurgulayın.",
      "caps": [
        "Notların düz .md olduğu için hangi ajana geçersen geç 5 saniyede devam edersin."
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
      "minutes": 8,
      "notes": "5. Kural dosyası nedir?: Proje klasörüne koyduğun AGENTS.md veya CLAUDE.md dosyasını ajan her açılışta otomatik okur. Böylece her seferinde 'Türkçe konuş, plan sun, uydurma' diye tekrar tekrar yazmazsın.",
      "guide": "Kalıcı kural ile o günkü kısa istek arasındaki ayrımı bir örnekle pekiştirin.",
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
            "text": "Sık yaptığın işi (ders raporu, CV düzeltme, kod kontrol) tek bir rehbere yaz.",
            "state": "ok",
            "tag": "Şablon"
          },
          {
            "text": "Her seferinde 20 satır anlatmak yerine sadece o şablonun adını söyle.",
            "state": "ok",
            "tag": "Hız"
          },
          {
            "text": "Bir hata gördüğünde rehbere 1 satır ekle; bir dahaki sefere aynı hatayı yapmaz.",
            "state": "ok",
            "tag": "Öğrenme"
          }
        ]
      },
      "minutes": 8,
      "notes": "6. Skill nedir?: Haftada birkaç kez aynı tür işi yapıyorsan, onun adımlarını kısa bir Markdown dosyasına yazıyorsun. Buna 'skill' diyoruz. Böylece ajana her seferinde sıfırdan tarif etmek yerine 'rapor şablonunu uygula' diyorsun.",
      "guide": "Ders raporu hazırlama veya ödev kontrol etme gibi öğrenciye yakın bir skill örneği verin.",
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
      "minutes": 8,
      "notes": "7. Tek ajan neden yetmiyor?: Küçük işlerde tek ajan harika. Ama iş büyüyünce aynı sohbette hem metin, hem tasarım, hem kod, hem kontrol yaptırmak kaliteyi düşürür. Tıpkı tek kişiye 5 iş yığmak gibidir.",
      "guide": "Uzun sohbette ajanın neden dağıldığını kendi deneyimlerinden 1 örnekle anlatın."
    },
    {
      "type": "split",
      "topic": "1. Yarı · Çoklu Ajan ve Paralel İş",
      "title": "Çoklu ajan ve rol ayrımı (Yazar, Kodcu, Denetçi)",
      "data": {
        "parallel": true,
        "task": "Portfolyoyu yenile: metinleri kısalt, telefon düzenini düzelt ve teslim öncesi kontrol et.",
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
      "minutes": 8,
      "notes": "8. Çoklu ajan ve paralel iş (1. Yarı kapanış): İşi rollere böldüğünde yazar sadece metne, kodcu sadece koda, denetçi sadece kontrole odaklanır. Hem iş aynı anda biter hem hata azalır. Aradan sonra bunu canlı göstereceğiz.",
      "guide": "Paralel çalışma animasyonunu oynatıp 10 dakikalık araya çıkın.",
      "caps": [
        "İşi rollere böldüğünde her ajan tek işe odaklanır ve aynı anda ilerler."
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
      "notes": "10 dakika ara. Dönüşte ikinci konuşmacı güvenli demo-vault klasörüyle canlı sistemi gösterecek.",
      "guide": "Canli-Demolar/3-gun-demo-vault klasörünü hazır tutun."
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
      "minutes": 7,
      "notes": "9. Benim gerçek sistemim nasıl çalışıyor? (2. Yarı · 60 dk): Kendi gerçek düzenimin birebir küçük kopyasını hazırladık. İçinde sihirli bir şey yok: sadece 4 tane sade Markdown dosyası var.",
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
      "minutes": 10,
      "notes": "10. Canlı demo: Şimdi Notlar/canli-demo-promptlari.md içindeki 3. gün komutunu veriyoruz. Ajanın önce notları okuyup kaldığımız yeri anlamasını, sonra işi iki role bölmesini canlı izleyelim.",
      "guide": "3. gün canlı demo promptlarını adım adım çalıştırın.",
      "caps": [
        "Notu oku → rollere böl → denetle → onayla: bütün sistem bu 4 adımdan oluşur."
      ],
      "capAt": [0]
    },
    {
      "type": "parallel",
      "topic": "2. Yarı · Aynı Anda Çalışma Kuralı",
      "title": "Paralel çalışmada dosya sınırı",
      "data": {
        "source": "proje.md",
        "result": "Onaylı sürüm",
        "jobs": [
          { "task": "Yazar", "file": "metin.md" },
          { "task": "Kodcu", "file": "style.css" },
          { "task": "Denetçi", "file": "rapor.md" }
        ]
      },
      "minutes": 7,
      "notes": "11. Paralel çalışmada dosya sınırı: Aynı anda birden fazla ajan çalıştırırken tek altın kural vardır: iki ajan aynı dosyaya dokunmaz. Herkes kendi dosyasında çalışınca kimse kimsenin işini ezmez.",
      "guide": "İki ajanın aynı dosyayı açarsa birbirinin yazdığını silebileceğini kısaca hatırlatın.",
      "caps": [
        "Altın kural: aynı anda çalışan iki ajana asla aynı dosyayı verme."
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
      "minutes": 7,
      "notes": "12. Denetçi ajana kontrol ettirme: İşi yapan ajana 'doğru mu?' diye sorarsan genelde 'evet harika oldu' der. Ama ayrı bir denetçi rolüne sadece kuralları ve çıktıyı verdiğinde gizli hataları çok rahat yakalar.",
      "guide": "Denetçinin dosya değiştirmeyen, sadece rapor veren ayrı bir göz olduğunu vurgulayın."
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
      "minutes": 7,
      "notes": "13. Biten işi tekrar nota kaydetme: Oturumu kapatırken 15 saniye ayırıp 'ne bitti, sıradaki ne' diye son-oturum.md dosyasına yazdırıyoruz. Bir hafta sonra geri geldiğinde kaldığın saniyeden devam edersin.",
      "guide": "Döngünün böyle kapandığını (nottan oku → yap → nota geri yaz) vurgulayın.",
      "caps": [
        "Oturumu kapatırken 3 satır not bırak; haftaya sıfırdan başlamazsın."
      ],
      "capAt": [0]
    },
    {
      "type": "compare",
      "topic": "2. Yarı · Nereden Başlarsın?",
      "title": "Ücretsiz ve öğrenci araçlarıyla nereden başlarsın?",
      "data": {
        "left": {
          "label": "Ücretsiz başlangıç",
          "items": [
            "Obsidian veya düz klasör (tamamen ücretsiz).",
            "GitHub Student Pack, VS Code ve ücretsiz kotalar.",
            "Tek bir proje.md + 5 satır AGENTS.md ile başla."
          ]
        },
        "right": {
          "label": "İş büyüdükçe",
          "items": [
            "Claude Code, Codex veya Antigravity ile terminal/uygulama.",
            "Paralel roller ve kendi skill şablonların.",
            "Büyük projelerde otomatik test ve denetim."
          ],
          "focus": [0, 1, 2]
        },
        "verdict": "Pahalı abonelik şart değil; doğru düzen ücretsiz araçta da harika çalışır."
      },
      "minutes": 7,
      "notes": "14. Nereden başlarsın?: 'Bunları yapmak için para ödemek şart mı?' diye çok soruluyor. Hayır. Obsidian, VS Code ve öğrenci paketleriyle ücretsiz başlayıp, bugün öğrendiğin tüm yöntemleri hemen kullanabilirsin.",
      "guide": "GitHub Student Pack'i henüz almayan öğrencilere mutlaka almalarını hatırlatın.",
      "caps": [
        "Önemli olan pahalı araç değil; kurduğun basit ve düzenli çalışma alışkanlığı."
      ],
      "capAt": [0]
    },
    {
      "type": "activity",
      "topic": "2. Yarı · İlk Kural Dosyanı Yaz",
      "title": "Kendi ilk kural dosyanı yaz",
      "minutes": 10,
      "data": {
        "minutes": 6,
        "instruction": "Aktif bir dersin veya projen için *5 satırlık AGENTS.md* kural dosyası yaz.",
        "example": "1. Kaynak notlar/ klasörü · 2. Önce plan göster · 3. Bilmediğini sor · 4. Türkçe anlat · 5. Bitince kontrol listesi ver."
      },
      "notes": "15. Kendi ilk kural dosyanı yaz: 6 dakika herkes kendi gerçek projesi veya dersi için 5 satırlık kural dosyası yazsın. Son 4 dakikada 2–3 örneği birlikte okuyalım.",
      "guide": "6 dk yazım + 4 dk gönüllü paylaşımları alıp eksik onay/kontrol kuralı varsa birlikte ekleyin.",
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
      "minutes": 5,
      "notes": "Kapanış: Üç gün boyunca araç isimlerinden çok, araçlar değişse de geçerli kalacak pratik bir düzen kurduk. Katılımınız için teşekkürler — tüm sorularınızı alabiliriz.",
      "guide": "Son soru-cevap ve kapanış."
    }
  ]
};
