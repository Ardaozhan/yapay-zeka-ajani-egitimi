/* Style frames: one slide per scene type. Content only, no layout code. */
window.DECK = { slides: [
  { type: 'cover', title: 'Yapay zekâ ve ajanlar nedir, neden öğrenmeliyiz?',
    data: { day: 1, days: 3, question: 'Bunu hangi işlerimde kullanabilirim?' },
    notes: 'Açılış. Üç günde ne yapacağımızı söyle. Bugünün sorusunu sesli oku, cevabı akşam birlikte vereceğiz.' },

  { type: 'bigtype', title: 'Yapay zekâ, gördüğü *örneklerden* sıradakini *tahmin eder*.',
    data: { demo: { intro: 'Telefonda yazarken çıkan kelime önerileri gibi:', prefix: 'Yarın sabah arkadaşımla',
      steps: [ { options: [ { w: 'okula', p: 55 }, { w: 'kahvaltıya', p: 24 }, { w: 'sinemaya', p: 8 } ], pick: 0 },
               { options: [ { w: 'gideceğiz', p: 71 }, { w: 'buluşacağız', p: 18 }, { w: 'yürüyeceğiz', p: 6 } ], pick: 0 } ],
      outro: 'Cümle, arka arkaya yapılan küçük tahminlerle büyür.' } },
    notes: 'Önce cümleyi oku. Sonra telefondaki öneri çubuğunu hatırlat. Her kelime ayrı bir tahmin; model bir şey "bilmiyor", en olası olanı seçiyor.' },

  { type: 'chat', title: 'Sohbette yapay zekâ metni yazar, gerisini sen yaparsın.',
    sub: 'Yazdığın isteğe cevap verir, başka bir şey yapmaz.',
    data: { app: 'Sohbet',
      messages: [ { from: 'user', text: 'Cuma akşamı atölye için kısa bir duyuru yazar mısın?' },
        { from: 'ai', text: 'Tabii! Cuma 18.00\'de atölyede buluşuyoruz. Katılmak için bana yazman yeterli. Gelirken dizüstü bilgisayarını getir.' },
        { from: 'user', text: 'Bunu dosyaya kaydedip arkadaşlara gönderir misin?' },
        { from: 'ai', text: 'Bunu yapamam. Metni kopyalayıp kendin kaydetmen ve göndermen gerekir.' } ],
      note: 'Kopyalamak, kaydetmek ve göndermek *sende*.' },
    notes: 'Yapay zekâ konuşuyor ama dosyalara dokunamıyor. İşin geri kalanı hep bizde kalıyor.' },

  { type: 'compare', title: 'Aynı iş, sohbette ve ajanda farklı sonuçlanır.', sub: 'Görev: atölye duyurusunu hazırla.',
    data: { left: { label: 'Sohbet', items: [ 'Duyuru metnini yazar', 'Metni sen kopyalarsın', 'Dosyayı sen oluşturursun', 'Göndermek de sende' ] },
      right: { label: 'Ajan', items: [ 'Programı dosyadan okur', 'Duyuruyu kendisi dosyaya yazar', 'Eksik görürse düzeltir', 'Bitince ne yaptığını söyler' ], focus: [ 1, 3 ] },
      verdict: 'Sohbet cevap verir. Ajan işi yapar.' },
    notes: 'İki sütunu sırayla göster. Sarı vurgulanan iki satır farkın kendisi.' },

  { type: 'terminal', title: 'Terminal, bilgisayara yazıyla komut verdiğin penceredir.',
    data: { app: 'Terminal', lines: [
      { kind: 'cmd', text: 'cd atolye' }, { kind: 'say', text: 'atolye klasörünün içine girdik' },
      { kind: 'cmd', text: 'ls' }, { kind: 'out', text: 'program.md    kayit.csv' }, { kind: 'say', text: 'klasördeki dosyalar listelendi' },
      { kind: 'cmd', text: 'claude "program.md\'den duyuru yaz"' }, { kind: 'out', text: 'program.md okunuyor...' }, { kind: 'ok', text: 'duyuru.md yazıldı' } ] },
    notes: 'Üç komut: klasöre gir, içine bak, ajanı çalıştır. Kısa tut, ezberletmeye çalışma.' },

  { type: 'folder', title: 'Klasör, bir işin dosyalarını tek yerde tutar.',
    data: { folder: 'atolye', caption: 'Atölye için açtığımız klasör', files: [
      { name: 'program.md', note: 'Etkinliğin saatleri' }, { name: 'kayit.csv', note: 'Kayıt olanlar' }, { name: 'duyuru.md', note: 'Ajanın yazdığı metin', state: 'new' } ] },
    notes: 'Klasör açılınca içindekiler çıkıyor. Yeni dosyayı ajan ekledi.' },

  { type: 'editor', title: 'Ajan dosyayı senin gözünün önünde yazar.',
    data: { app: 'VS Code', from: 'program.md', open: 'duyuru.md',
      files: [ { name: 'program.md' }, { name: 'kayit.csv' }, { name: 'duyuru.md', isNew: true } ],
      fromContent: [ '18.00 Karşılama', '18.30 Atölye', '19.30 Soru-cevap' ],
      content: [ '# Cuma akşamı atölyedeyiz', '', 'Cuma 18.00\'de salon B\'de', 'buluşuyoruz. 18.30\'da atölye,', '19.30\'da soru-cevap var.', '', 'Dizüstü bilgisayarını getir.' ],
      agentSteps: [ 'program.md dosyasını okuyor', 'duyuru.md dosyasını yazıyor', 'Yazdığını kontrol ediyor' ] },
    notes: 'Soldaki dosyalar, ortada yazılan metin, sağda ajanın adımları. Aynı anda üçünü göster.' },

  { type: 'split', title: 'Birbirine bağlı olmayan işler aynı anda yapılabilir.',
    data: { parallel: true, task: 'Atölye için duyuru, uygulama örnekleri ve sık sorulan soruları hazırla.',
      subtasks: [ { title: 'Duyuru metni', output: 'duyuru.md hazır', sec: 12 }, { title: 'Uygulama örnekleri', output: 'ornekler.md hazır', sec: 18 }, { title: 'Sık sorulan sorular', output: 'sss.md hazır', sec: 9 } ],
      modeNote: 'Üçü birbirini beklemez, aynı anda çalışır.', result: 'Üç dosya hazır. Ana ajan tutarlılığı kontrol etti.' },
    notes: 'Yardımcı ajan = ana ajanın küçük bir iş verdiği başka bir ajan. Toplam süre en uzun işin süresi kadar.' },

  { type: 'split', title: 'Bir iş diğerinin sonucuna bağlıysa sırayla yapılır.',
    data: { parallel: false, task: 'Programı kesinleştir, duyuruyu yaz, sonra görev listesini çıkar.',
      subtasks: [ { title: 'Programı kesinleştir', output: 'program.md tamam', sec: 8 }, { title: 'Duyuruyu yaz', output: 'duyuru.md hazır', sec: 10 }, { title: 'Görev listesini çıkar', output: 'gorevler.md hazır', sec: 7 } ],
      modeNote: 'Her iş, öncekinin sonucunu kullanır.', result: 'Program, duyuru ve görev listesi tutarlı.' },
    notes: 'Ok işaretleri sırayı gösteriyor. Aynı işi paralel yapsaydık, duyuru eski programa bakabilirdi.' },

  { type: 'notes', title: 'Notların birbirine bağlıysa aradığını hemen bulursun.',
    data: { app: 'Obsidian', links: [ [ 0, 1 ], [ 1, 2 ] ],
      notes: [ { title: 'Atölye planı', lines: [ 'Cuma 18.00, salon B.', 'Kimler gelecek? [[Kayıt listesi]]' ] },
               { title: 'Kayıt listesi', lines: [ '24 kişi kayıt oldu.', 'Hepsine [[Duyuru taslağı]] gidecek.' ] },
               { title: 'Duyuru taslağı', lines: [ 'Cuma akşamı atölyedeyiz!', 'Saat 18.00, salon B.' ] } ] },
    notes: 'Kendi çalışma sistemimden örnek. Not içindeki mor yazı başka bir nota gidiyor; sağdaki harita bağlantıları gösteriyor.' },

  { type: 'checklist', title: 'Ajanın yaptığı işi teslim etmeden önce kontrol et.',
    data: { items: [ { text: 'Tarih ve saat doğru mu?', note: 'Cuma 18.00 yazıyor', state: 'ok' }, { text: 'İsimler ve yazım doğru mu?', state: 'ok' },
      { text: 'İstediğim her şey var mı?', note: 'Kayıt bağlantısı eksik', state: 'warn' }, { text: 'Bilmediği bir şeyi uydurmuş mu?', note: 'Salon adını biz vermedik, kendisi yazmış', state: 'fix' } ] },
    notes: 'Üç durum: doğru, bak, düzelt. Son satır en önemlisi: uydurma bilgi.' },

  { type: 'illustration', title: 'Bir fikri birkaç adımda yapılacak işe çevirebilirsin.',
    data: { panels: [ { kind: 'idea', caption: 'Fikir', lines: [ 'Bir etkinlik yapmak istiyorum' ] },
      { kind: 'program', caption: 'Program', lines: [ '18.00|Karşılama', '18.30|Atölye', '19.30|Sorular' ] },
      { kind: 'tasks', caption: 'Görev listesi', lines: [ 'Ece|Salonu hazırla', 'Mert|Sesi kur', 'Deniz|Duyuruyu at' ] },
      { kind: 'announce', caption: 'Duyuru', lines: [ 'Cuma 18.00', 'Atölyede buluşuyoruz!' ] } ] },
    notes: 'Tek cümlelik fikirden dört çıktıya. İkinci gün bunu canlı yapacağız.' },

  { type: 'quiz', title: 'Birlikte bir soruya bakalım.',
    data: { question: 'Ajan duyuruyu yazdı. Göndermeden önce ne yaparsın?',
      options: [ 'Hemen herkese gönderirim', 'Tarih, saat ve isimleri kontrol ederim', 'Teşekkür edip kapatırım', 'Baştan yazdırırım' ], answer: 1,
      why: 'Yapay zekâ yanılabilir. Gönderdiğin şeyden sen sorumlusun, önce sen kontrol et.' },
    notes: 'Önce 20 saniye düşündür, elle oylat. Sonra cevabı aç.' },

  { type: 'demo', title: 'Şimdi aynı işi ajana yaptırıyorum.',
    data: { goal: 'Atölye programından duyuru ve görev listesi çıkaracağım.',
      prompt: 'program.md dosyasını oku. Cuma akşamı atölye için kısa bir duyuru yaz, ayrı bir dosyada görev listesi çıkar. Bilmediğin bir şeyi uydurma.',
      notice: [ 'Hangi dosyaları açtı?', 'Bilgileri programdan mı aldı?', 'Yanlış ya da eksik ne var?' ],
      fallback: 'Bağlantı koparsa önceden kaydettiğim videoyu açarım.' },
    notes: 'Canlı gösterim. İstemi sesli oku, çalışırken izleyicilere üç soruya dikkat ettir.' },

  { type: 'activity', title: 'Şimdi sıra sende.',
    data: { minutes: 5, instruction: 'Günlük hayatında ajana yaptırmak isteyeceğin üç işi kâğıda yaz.',
      example: 'Ödevim için kaynak listesi çıkarmak, sınıf grubuna duyuru yazmak, haftalık çalışma planı hazırlamak.' },
    notes: 'Süre başlasın. Dolaşıp birkaç kâğıda bak, ilginç örnekleri sona sakla.' },

  { type: 'break', title: 'dakika ara', data: { minutes: 10, back: '15.20\'de devam ediyoruz' }, notes: 'Çay, su, telefon. Saati tahtaya yaz.' },

  { type: 'recap', title: 'Bugün neler öğrendik?',
    data: { points: [ 'Yapay zekâ, gördüğü örneklerden sıradakini tahmin eder ve bazen yanılır.', 'Ajan, verdiğin görevi parçalara bölüp araçlarla kendisi yapar.', 'Yaptığı işi göndermeden önce sen kontrol edersin.' ],
      next: 'Bir fikri gerçek bir işe nasıl çeviririz?' },
    notes: 'Üç cümleyi birlikte oku. Yarının sorusuyla bitir.' }
] };
