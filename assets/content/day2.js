window.DECK = {
  "slides": [
    {
      "type": "cover",
      "title": "Nitelikli Yapay Zekâ Ajanı Kullanımı",
      "minutes": 3,
      "data": {
        "day": 2,
        "days": 3,
        "question": "Ajanı dinleyerek değil, 7 canlı şovla usta gibi nasıl yönetiriz?",
        "names": "Arda Özhan · Muhammed Emin Efe"
      },
      "notes": "1. Giriş (1. Yarı · 60 dk): Bugün uzun uzun teori okumuyoruz. İlk 5 dakikada doğrudan canlı şovla başlıyoruz; her 10–15 dakikada bir gerçek bir işi ajanla canlı yapıp aradaki kuralları anında çıkaracağız.",
      "guide": "Hızlı açılış yapıp 2 dakika içinde doğrudan Canlı 1'e geçin."
    },
    {
      "type": "demo",
      "topic": "1. Yarı · Canlı Şov 1 (Dakika 5)",
      "title": "Dağınık 12 dosyayı tek komutla düzenleme",
      "minutes": 9,
      "data": {
        "goal": "Slayta boğmadan *12 karışık öğrenci dosyasını* gözünüzün önünde düzenletelim.",
        "promptTitle": "Canlı 1 · Önce plan iste",
        "prompt": "1-daginik-klasor/ içindeki tüm dosyaları incele. Mantıklı alt klasörlere ayırmak için plan çıkar. Henüz taşıma veya silme yapma; önce tabloyu göster.",
        "notice": [
          "12 dosyayı tek tek okuyup doğru grupladı mı?",
          "Onay almadan hiçbir dosyaya dokundu mu?",
          "Onay verince kaç saniyede düzenledi?"
        ],
        "fallback": "Masaüstündeki 2. gün / 1-daginik-klasor üzerinden adım adım inceleyelim."
      },
      "notes": "2. Canlı 1: Salonu hemen uyandırıyoruz. Masaüstündeki 2. gün/1-daginik-klasor içinde ders notu, eski/yeni CV, staj formu ve fatura karışık 12 dosya var. Önce planı görüp onaylayacağız, sonra 10 saniyede düzenleteceğiz.",
      "guide": "PROMPTLAR.md Demo 1 komutlarını canlı çalıştırın.",
      "caps": [
        "Elle 20 dakika sürecek klasör temizliği, ajanla 10 saniyede biter."
      ],
      "capAt": [0]
    },
    {
      "type": "bigtype",
      "topic": "1. Yarı · Az Önce Ne Yaptık?",
      "title": "Önce *plan*, sonra onay.",
      "minutes": 5,
      "data": {
        "tiles": [
          ["1", "Dosyaları okusun"],
          ["2", "Planı sana göstersin"],
          ["3", "Onaylayınca uygulasın"]
        ]
      },
      "notes": "3. Az önce ne yaptık?: Gördünüz mü? 'Hemen taşı' demedik. Önce plan istedik, gözümüzle onayladık, sonra yaptırdık. Silme, taşıma ve gönderme işlerinde altın kural budur.",
      "guide": "Az önceki canlı demoya işaret ederek 1 dakikada netleştirin."
    },
    {
      "type": "demo",
      "topic": "1. Yarı · Canlı Şov 2: Kapışma",
      "title": "Kötü prompt vs. iyi prompt canlı kapışması",
      "minutes": 10,
      "data": {
        "goal": "Önce *tek satır kötü istek*, sonra *net istek* verip farkı yan yana görelim.",
        "promptTitle": "1) Kötü istek  →  2) İyi istek",
        "prompt": "Kötü: 'Bana modern portfolyo yap.'\nİyi: 'Yalnız profil.md ile tek sayfa vitrin yap. Sahte proje, form ve gradyan yok. Bilmediğini sor.'",
        "notice": [
          "Kötü istekte hangi sahte bilgileri uydurdu?",
          "İyi istekte çıktı ne kadar sade ve doğru oldu?",
          "Aradaki fark araçtan mı, bizim cümlemizden mi?"
        ],
        "fallback": "Kötü çıktının sahte verileriyle profil.md tabanlı temiz çıktıyı kıyaslayalım."
      },
      "notes": "4. Canlı 2 — Kapışma: En öğretici şov bu. Önce kötü isteği verip ajanın uydurduğu sahte projelere ve çalışmayan formlara birlikte gülüyoruz. Sonra 3 satırlık iyi istekle bambaşka sonucu anında görüyoruz.",
      "guide": "Kötü promptun sahte '50+ mutlu müşteri' veya çalışmayan form eklemesini salona gösterin.",
      "caps": [
        "Aynı ajan, aynı model: farkı yaratan şey senin verdiğin 3 net sınır."
      ],
      "capAt": [0]
    },
    {
      "type": "checklist",
      "topic": "1. Yarı · Farkı Ne Yarattı?",
      "title": "İyi ajan görevinin 4 parçası",
      "minutes": 6,
      "data": {
        "items": [
          {
            "text": "Kaynak dosya ver: Bağlam yoksa ajan boşlukları kafasından uydurur.",
            "state": "ok",
            "tag": "Kaynak"
          },
          {
            "text": "Denenebilir hedef yaz: 'Güzel olsun' yerine kontrol edebileceğin ölçüt ver.",
            "state": "ok",
            "tag": "Hedef"
          },
          {
            "text": "Yasak listesi + 'bilmediğini sor': İstemediğin fazlalıkları baştan kes.",
            "state": "warn",
            "tag": "Sınır"
          }
        ]
      },
      "notes": "5. Farkı ne yarattı?: Uzun kural listeleri ezberlemeye gerek yok. Az önce gözümüzle gördük: gerçek kaynak + net hedef + kısa yasak listesi + 'bilmediğini sor' = temiz sonuç.",
      "guide": "Az önceki kapışmadan bu 4 parçayı hızlıca özetleyin.",
      "caps": [
        "Kaynak + net hedef + yasak listesi + 'bilmediğini sor' = profesyonel sonuç."
      ],
      "capAt": [0]
    },
    {
      "type": "demo",
      "topic": "1. Yarı · Canlı Şov 3: Araştırma",
      "title": "5 makale notundan karşılaştırma tablosu",
      "minutes": 11,
      "data": {
        "goal": "5 makaleden *tek komutla tablo* çıkaralım ve bilinçli eksikleri yakalayalım.",
        "promptTitle": "Canlı 3 · Bilmediğini sor testi",
        "prompt": "2-makale-ve-notlar/ klasöründeki 5 dosyayı oku. Yazar, Yıl, Örneklem ve Ana Bulgu tablosu hazırla. Eksikse 'belirsiz' yaz; çelişki varsa önce bana sor.",
        "notice": [
          "2. makalede yayın yılı olmadığını yakaladı mı?",
          "4. makaledeki iki farklı örneklem sayısını sordu mu?",
          "Ham dosyalara dokunmadan yeni .md kaydetti mi?"
        ],
        "fallback": "2-makale-ve-notlar/ dosyalarındaki gizli 2 tuzağı birlikte inceleyelim."
      },
      "notes": "6. Canlı 3: Bu örnek bütün bölümlerin (mühendislik, İİBF, fen-edebiyat) en çok işine yarayan kullanım. 2. makalede yıl yok, 4. makalede 40 pilot ve 210 ana çalışma var — bakalım ajan yakalayacak mı?",
      "guide": "PROMPTLAR.md Demo 2'yi çalıştırıp ajanın 2. ve 4. makaledeki tepkisini salona gösterin.",
      "caps": [
        "Kod yazmasan bile 5 makaleden dakikalar içinde doğrulanmış tablo çıkarabilirsin."
      ],
      "capAt": [0]
    },
    {
      "type": "bigtype",
      "topic": "1. Yarı · Ajan Neden Sapıtır?",
      "title": "Sohbet uzayınca ajan *dağılır*.",
      "minutes": 8,
      "data": {
        "tiles": [
          ["Hafıza", "Eski mesajlar ve hatalar pencereyi şişirir"],
          ["Unutma", "Baştaki kurallar geride kalmaya başlar"],
          ["Çözüm", "İnatlaşma; temiz oturum aç, 3 cümle özet ver"]
        ]
      },
      "notes": "7. Ajan neden dağılır?: Aynı sohbette 40 mesaj kavga etmek en sık yapılan hatadır. Ajan 2–3 kez aynı hatada takılıyorsa tartışma; yeni temiz oturum açıp net özet ver.",
      "guide": "Kendi yaşadığın bir 'sohbet şişti, yeni oturumda 10 saniyede çözüldü' örneğini anlat."
    },
    {
      "type": "quiz",
      "topic": "1. Yarı · Hızlı Test",
      "title": "Ajan aynı hatada 3 kez takıldıysa?",
      "minutes": 8,
      "data": {
        "question": "Uzun bir sohbette ajan aynı hatayı 3 kez üst üste tekrarladı. En doğru hamle nedir?",
        "options": [
          "Aynı sohbette büyük harflerle daha sert yazmak",
          "Temiz yeni oturum açıp mevcut durumu ve hatayı 3 cümlede net vermek",
          "Ajandan tamamen vazgeçmek",
          "Eski sohbetin tamamını kopyalayıp tekrar yapıştırmak"
        ],
        "answer": 1,
        "why": "Şişmiş sohbet dikkat dağıtır; temiz oturumda kısa özet + hata çıktısı vermek anında çözer."
      },
      "notes": "8. Hızlı quiz (1. Yarı kapanış): İlk yarıyı hızlı bir el kaldırma sorusuyla kapatıyoruz. Aradan sonra en eğlenceli 4 canlı şova geçeceğiz: ders notundan vize quiz uygulaması, web sitesi, ekran görüntüsüyle düzeltme ve salondan canlı istek!",
      "guide": "Oylamayı yapıp 10 dakikalık araya çıkın.",
      "caps": [
        "Ajan döngüye girerse tartışma; temiz oturum aç ve net özet ver."
      ],
      "capAt": [0]
    },
    {
      "type": "break",
      "title": "dakika ara",
      "minutes": 10,
      "data": {
        "minutes": 10,
        "back": "Dönüşte 4 canlı şov: ders notundan vize quiz uygulaması, web sitesi, ekran görüntüsü ve salon isteği!"
      },
      "notes": "10 dakika ara. Dönüşte 5-vize-quiz ve 3-web-sitesi klasörlerini hazır tutun.",
      "guide": "Dönüş saatini söyleyin."
    },
    {
      "type": "demo",
      "topic": "2. Yarı · Canlı Şov 4: Vize Hazırlık",
      "title": "Ders notundan 1 dakikada quiz uygulaması",
      "minutes": 11,
      "data": {
        "goal": "Sıkıcı bir *ders notunu* 1 dakikada tarayıcıda çalışan *interaktif vize testine* çevirelim.",
        "promptTitle": "Canlı 4 · Ders notundan vize uygulaması",
        "prompt": "5-vize-quiz/ders-notu.md dosyasını oku. Yalnız bu nottan 6 soruluk, şık işaretlenince doğru/yanlış ve kısa açıklama gösteren tek sayfalık quiz.html yap.",
        "notice": [
          "Sorular gerçekten ders notundan mı çıktı?",
          "Şık seçince anında doğru/yanlış ve skor gösteriyor mu?",
          "Bunu kendi vize/final notlarınla 1 dakikada yapabilir misin?"
        ],
        "fallback": "Oluşan quiz.html dosyasını açıp salondan 2 soruyu birlikte çözelim."
      },
      "notes": "10. Canlı 4 (2. Yarı · 60 dk): Üniversite öğrencisinin en sevdiği kullanım bu. Ders notunu verip 1 dakikada tarayıcıda çalışan, puan tutan, açıklamalı vize çalışma testi yaptırıyoruz ve 2 sorusunu sınıfla çözüyoruz!",
      "guide": "PROMPTLAR.md Demo 4 (5-vize-quiz) komutunu çalıştırıp quiz.html'i tarayıcıda açın, salondan 2 soru çözdürün.",
      "caps": [
        "Kendi ders notunu 1 dakikada interaktif çalışma uygulamasına çevirebilirsin."
      ],
      "capAt": [0]
    },
    {
      "type": "demo",
      "topic": "2. Yarı · Canlı Şov 5: Web Sitesi",
      "title": "Tek .md dosyasından sıfırdan web sitesi",
      "minutes": 11,
      "data": {
        "goal": "Sadece *profil.md* ile çalışan, filtrelenebilir *kişisel proje vitrini* ürettirelim.",
        "promptTitle": "Canlı 5 · Temiz portfolyo üretimi",
        "prompt": "Yalnız 3-web-sitesi/profil.md verisiyle Türkçe tek sayfa portfolyo yap. 3 proje kartı ve 'Tümü / Web / Veri' filtresi olsun. Sahte bilgi, form ve gradyan yok.",
        "notice": [
          "Tüm bilgiler profil.md ile birebir tutuyor mu?",
          "Kategori filtresi tıklandığında doğru kartları bırakıyor mu?",
          "Telefonda daraltınca taşma olmadan okunuyor mu?"
        ],
        "fallback": "Hazır örnek vitrini açıp kodunu ve filtreyi birlikte deneyelim."
      },
      "notes": "11. Canlı 5 — Web sitesi: Şimdi aynı kurallarla 3-web-sitesi/profil.md dosyasından çalışan bir proje vitrini üretiyoruz. Kod bilmeyen biri bile tek bir notla kendi sitesini çıkarabilir.",
      "guide": "PROMPTLAR.md Demo 3 komutunu çalıştırın; takılırsa 'Örnek siteyi aç' bağlantısını kullanın.",
      "caps": [
        "Tek bir temiz .md dosyasından dakikalar içinde çalışan web sitesi çıkar."
      ],
      "capAt": [0]
    },
    {
      "type": "chat",
      "topic": "2. Yarı · Canlı Şov 6: Görsel + Hata Tarifi",
      "title": "Ekran görüntüsü ve 3 parçalı hata tarifi",
      "minutes": 9,
      "data": {
        "app": "Ajan · Canlı Düzeltme",
        "messages": [
          {
            "from": "user",
            "text": "[ekran-goruntusu.png] 'Web' düğmesine bastım. Beklediğim: seçili düğme koyu zemin beyaz yazı olsun. Olan: hangisi seçili belli olmuyor. Yalnız style.css düzelt.",
            "beat": 0
          },
          {
            "from": "ai",
            "text": "Görüntüde gördüm. Yalnız style.css içindeki aktif düğme stilini güncelledim, filtre koduna dokunmadım.",
            "beat": 1
          }
        ],
        "note": "10 satır yazma: *1 ekran görüntüsü* + *ne yaptım, ne bekledim, ne oldu*."
      },
      "notes": "12. Canlı 6 — Görsel + hata tarifi: Çıkan sitede salondan bir değişiklik seçip ekran görüntüsü ya da 3 parçalı tarifle canlı düzelttirelim. Çalışan diğer yerlere dokunmadan 10 saniyede güncellendiğini görsünler.",
      "guide": "Canlı sitede 1 görsel değişikliği (renk/düğme/başlık) anında yaptırıp tarayıcıyı yenileyin."
    },
    {
      "type": "compare",
      "topic": "2. Yarı · Şablonu Kırmak",
      "title": "Robot dilini ve AI şablonunu nasıl kırarız?",
      "minutes": 6,
      "data": {
        "left": {
          "label": "Belli olan AI çıktısı",
          "items": [
            "'Günümüz dijital dünyasında...' gibi şişkin cümleler.",
            "Mor gradyan, ağır gölge, her yerde emoji.",
            "Sahte sayılar ve yapay övgüler."
          ]
        },
        "right": {
          "label": "Özgün ve temiz iş",
          "items": [
            "Kısa, düz, kendi sesinle sade Türkçe.",
            "Sade renk, net yazı boyutu, gereksiz efekt yok.",
            "Yalnız gerçek veri ve dürüst anlatım."
          ],
          "focus": [0, 1, 2]
        },
        "verdict": "Hem ödevde hem tasarımda klişeyi yasakla; yönü sen ver."
      },
      "notes": "13. Şablonu kırmak: Bugün herkes AI kullanıyor; fark yaratan şey 'ilk çıkan robot metni veya mor gradyan şablonu olduğu gibi teslim etmemek'.",
      "guide": "Klişe AI cümlelerinden 1–2 komik örnek verip salonu güldürün.",
      "caps": [
        "Klişe cümleleri ve gereksiz efektleri yasakladığında işin hemen ayrışır."
      ],
      "capAt": [0]
    },
    {
      "type": "quiz",
      "topic": "2. Yarı · Hızlı Kontrol",
      "title": "Hangi istek gerçekten denenebilir?",
      "minutes": 5,
      "data": {
        "question": "Ajanın yaptığı işi hızlıca kontrol edebilmek için hangisini yazmak doğrudur?",
        "options": [
          "Çok modern ve dikkat çekici bir araç yap.",
          "Kullanıcı deneyimi akıcı olsun.",
          "Puan 50 altındaysa 'Tekrar çalış', üstündeyse 'Geçtin' yazsın.",
          "Şık ve profesyonel görünsün."
        ],
        "answer": 2,
        "why": "C seçeneği açık bir davranış söyler; deneyip çalıştı/çalışmadı diye saniyede anlarsın."
      },
      "notes": "14. Hızlı quiz: Sıfat yerine denenebilir davranış yazmak, kod bilmeyen birinin bile ajanı profesyonel gibi yönetmesini sağlar.",
      "guide": "Hızlı oylama yapıp doğrudan Canlı 7'ye geçin.",
      "caps": [
        "Denenebilir davranış yazarsan kod bilmeden bile sonucu saniyede test edersin."
      ],
      "capAt": [0]
    },
    {
      "type": "demo",
      "topic": "2. Yarı · Canlı Şov 7: Salonun Fikri",
      "title": "Salondan 1 kişinin fikrini canlı yaptıralım",
      "minutes": 9,
      "data": {
        "goal": "Sizin seçtiğiniz *mini aracı veya ufak oyunu* 3 dakikada canlı üretelim.",
        "promptTitle": "Canlı 7 · Salonun seçtiği iş",
        "prompt": "4-salon-denemesi/ içine salondan seçilen fikri (ör. GNO hesaplayıcı, Pomodoro sayacı veya ufak tarayıcı oyunu) tek HTML dosyası olarak yap. Önce 3 maddelik plan sun.",
        "notice": [
          "Önce 3 maddelik planı sundu mu?",
          "Tarayıcıda açılınca gerçekten çalışıyor mu?",
          "Salondan 1 ek özellik isteyince kaç saniyede ekledi?"
        ],
        "fallback": "GNO (not ortalaması) hesaplayıcı veya Pomodoro sayacını 2 dakikada canlı üretelim."
      },
      "notes": "15. Canlı 7 — Salonun fikri: Günün en eğlenceli anı! 'Ne yaptıralım?' diye soruyoruz (GNO hesaplayıcı, Pomodoro sayacı, ufak bir yılan/hafıza oyunu ya da kendi bölümlerinden bir araç) — 3 dakikada çalışır hâle getirip ekranda deniyoruz.",
      "guide": "4-salon-denemesi/ klasöründe salondan gelen fikri canlı ürettirin.",
      "caps": [
        "Aklına gelen herhangi bir küçük aracı dakikalar içinde çalışır hâle getirebilirsin."
      ],
      "capAt": [0]
    },
    {
      "type": "activity",
      "topic": "2. Yarı · Mini Görev",
      "title": "Kendi işin için 4 satırlık görev yaz",
      "minutes": 5,
      "data": {
        "minutes": 3,
        "instruction": "Bu hafta yapacağın gerçek bir iş seç. *Kaynak, hedef, yasak ve kontrol* kuralını 4 satırda yaz.",
        "example": "Kaynak: vize-notu.pdf · Hedef: 10 soruluk quiz.html · Yasak: not dışı bilgi yok · Kontrol: önce planı göster."
      },
      "notes": "16. Mini atölye: 3 dakika herkes bu hafta gerçekten kullanacağı bir iş için 4 satırlık ajan görevi yazsın. Son 2 dakikada 2 örneği okuyalım.",
      "guide": "3 dk yazım + 2 dk gönüllü okuma.",
      "caps": [
        "4 net satır: kaynak + hedef + yasak + kontrol."
      ],
      "capAt": [0]
    },
    {
      "type": "recap",
      "topic": "2. Yarı · 2. Gün Özeti",
      "title": "Bugünden aklımızda kalanlar",
      "minutes": 4,
      "data": {
        "points": [
          "Önce plan yaptır, gerçek kaynak ver, yasaklarını baştan söyle.",
          "Sohbet şişerse temiz oturum aç; hatayı ekran görüntüsü + 3 parçada bildir.",
          "Klasör, makale tablosu, vize quiz'i, web sitesi: hepsi aynı ajan disipliniyle çıkar."
        ],
        "next": "Yarın: İkinci Beyin (Obsidian), AGENTS.md, Skill ve çoklu ajan (Yazar · Kodcu · Denetçi)."
      },
      "notes": "17. Kapanış: Bugün 7 canlı şovla tek bir ajanı usta gibi yönetmeyi gördük. Yarın son gün: bu işi kalıcı sisteme (ikinci beyin, kural dosyası, skill ve çoklu ajan) çevireceğiz.",
      "guide": "Kısa soru-cevap yapıp 2. günü kapatın."
    }
  ]
};
