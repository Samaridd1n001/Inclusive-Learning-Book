/* =====================================================================
   O'QUV REJASI (kurikulum) — daraja → oy → kun
   ---------------------------------------------------------------------
   Ingliz va rus tili: A1, A2 — 1 oydan; B1, B2, C1, C2 — 2 oydan (jami 10 oy = 300 kun).
   IT: umumiy ta'lim, 7 oy (210 kun), darajalarsiz — hamma 1-kundan boshlaydi.
   Har kuni 1 ta video + uy vazifasi. 1 oy = 30 kun.
   Video joylari: js/videos.js (kalit: «en-A1-001» = ingliz, A1, 1-kun).
   ===================================================================== */
(function () {
  const pad = n => String(n).padStart(3, '0');
  window.CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  window.LVL_NAME = { A1: "Boshlang'ich", A2: 'Elementar', B1: "O'rta", B2: "O'rtadan yuqori", C1: "Ilg'or", C2: 'Mukammal' };
  window.LVL_TORFL = { A1: 'ТЭУ (Элементарный)', A2: 'ТБУ (Базовый)', B1: 'ТРКИ-1 (Первый)', B2: 'ТРКИ-2 (Второй)', C1: 'ТРКИ-3 (Третий)', C2: 'ТРКИ-4 (Четвёртый)' };
  const DAYS_IN_MONTH = 30;
  const FOCUS = ['Grammatika', "Lug'at (Vocabulary)", 'Tinglab tushunish (Listening)', "O'qish (Reading)", 'Gapirish va yozish', 'Takrorlash'];

  // ---- Ingliz tili: har oyda 5 ta mavzu × 6 kun ----
  const EN = [
    ['A1', ['Greetings & introductions', 'Family, numbers & colours', 'Daily routine & telling the time', 'Food, shopping & prices', 'Home, city & directions']],
    ['A2', ['Past Simple: telling stories', 'Travel & transport', 'Health, body & feelings', 'Future plans (going to / will)', 'Comparing things & people']],
    ['B1', ['Present Perfect', 'Work & careers', 'Technology & media', 'Modal verbs & advice', 'Conditionals (0, 1)']],
    ['B1', ['Passive voice', 'Reported speech', 'Relative clauses', 'Education & learning', 'Environment & nature']],
    ['B2', ['Narrative tenses', 'Wishes, regrets & Conditionals 2/3', 'Business communication', 'News & media language', 'Opinions & debates']],
    ['B2', ['Causative & advanced passive', 'Phrasal verbs in context', 'Science & innovation', 'Culture & society', 'Formal writing']],
    ['C1', ['Inversion & emphasis', 'Nuance with modal verbs', 'Academic reading', 'Idioms & collocations', 'Abstract topics']],
    ['C1', ['Essay writing', 'Debate & persuasion', 'Global issues', 'Professional presentations', 'Cohesion & style']],
    ['C2', ['Tense subtleties & mastery', 'Literary texts', 'Register & tone', 'Precise vocabulary choice', 'Critical analysis']],
    ['C2', ['Paraphrase & translation', 'Speeches & rhetoric', 'Research writing', 'Humour & cultural nuance', 'Final mastery & exam preparation']]
  ];
  // ---- Rus tili (ТРКИ darajalari bo'yicha) ----
  const RU = [
    ['A1', ['Alifbo va talaffuz (Алфавит)', 'Tanishuv va salomlashish', 'Sanoqlar, vaqt va oila', "Kundalik so'zlar: ovqat va do'kon", 'Shahar va uy']],
    ['A2', ['Kelishiklar 1: Именительный, Винительный, Предложный', 'Harakat fe\'llari (идти / ехать)', "O'tgan va kelasi zamon", 'Sayohat va transport', 'Salomatlik va shifokor']],
    ['B1', ['Olti kelishikning to\'liq tizimi', 'Fe\'l turlari (совершенный / несовершенный вид)', 'Ish va kasb', 'Texnologiya va internet', 'Maslahat va buyruq (повелительное наклонение)']],
    ['B1', ['Sifatdosh va ravishdosh bilan tanishuv', 'Bog\'lovchilar va murakkab gap', "Ta'lim", 'Ekologiya', 'Rasmiy xat va ariza']],
    ['B2', ['Sifatdosh (причастия)', 'Ravishdosh (деепричастия)', 'Ish muloqoti', 'Ommaviy axborot vositalari', 'Munozara va fikr bildirish']],
    ['B2', ['Harakat fe\'llari prefikslari', 'Majhul nisbat konstruksiyalari', 'Fan va innovatsiya', 'Madaniyat va jamiyat', 'Rasmiy yozuv']],
    ['C1', ['Nutq uslublari (стили речи)', 'Fe\'l boshqaruvi nozikliklari', 'Akademik matn o\'qish', 'Frazeologizmlar', 'Mavhum mavzular']],
    ['C1', ['Esse yozish', 'Bahs va ishontirish', 'Global muammolar', 'Taqdimot qilish', 'Matn bog\'liqligi va uslub']],
    ['C2', ['Grammatik nozikliklar', 'Badiiy matn tahlili', 'Nutq registri va ohangi', 'Aniq lug\'at tanlash', 'Tanqidiy tahlil']],
    ['C2', ['Tarjima va parafraz', 'Notiqlik san\'ati', 'Ilmiy yozuv', 'Hazil va madaniy nozikliklar', 'Yakuniy tayyorgarlik (ТРКИ)']]
  ];
  // ---- IT: 7 oylik umumiy ta'lim (oyiga 15 mavzu × 2 kun: nazariya + amaliyot) ----
  const IT = [
    ['Kompyuter savodxonligi', ['Kompyuter tuzilishi (hardware)', 'Protsessor, xotira va saqlash qurilmalari', 'Operatsion tizimlar (Windows / Linux)', 'Fayl va papkalar bilan ishlash', 'Klaviatura va tez yozish', 'Dastur o\'rnatish va yangilash', 'Internet va brauzerlar', 'Qidiruv va ma\'lumot topish', 'Elektron pochta', 'Bulutli xizmatlar (Drive, Docs)', 'Ofis: matn muharriri', 'Ofis: jadvallar', 'Ofis: taqdimotlar', 'Periferiya va nosozliklarni bartaraf etish', 'Raqamli xavfsizlik asoslari']],
    ['Kompyuter fanlari asoslari va mantiq', ['Algoritm nima', 'Blok-sxemalar', 'Sanoq sistemalari (ikkilik, o\'n oltilik)', 'Ma\'lumot turlari', 'Mantiq va shartlar', 'Takrorlash (sikl) g\'oyasi', 'Muammoni bo\'laklarga ajratish', 'Psevdokod', 'Ma\'lumotlar tuzilmalari tushunchasi', 'Kompyuter tarmoqlari asoslari', 'IP, DNS va HTTP', 'Veb qanday ishlaydi', 'Dasturlash tillari turlari', 'Terminal (komanda qatori)', 'Versiyalarni boshqarish (Git) tushunchasi']],
    ['Dasturlash asoslari (Python)', ['Python o\'rnatish va birinchi dastur', 'O\'zgaruvchilar', 'Sonlar va matnlar', 'Kiritish va chiqarish', 'Shartli operatorlar', 'Sikllar (for, while)', 'Ro\'yxatlar', 'Lug\'atlar va to\'plamlar', 'Funksiyalar', 'Modullar va kutubxonalar', 'Fayllar bilan ishlash', 'Xatolar va debugging', 'OOP ga kirish', 'Mini-loyiha: kalkulyator', 'Mini-loyiha: oddiy o\'yin']],
    ['Veb-dasturlash (frontend asoslari)', ['HTML asoslari', 'CSS asoslari', 'Layout: Flexbox va Grid', 'Responsive (moslashuvchan) dizayn', 'Formalar', 'JavaScript asoslari', 'DOM bilan ishlash', 'Hodisalar (events)', 'Fetch va API', 'JSON', 'Veb-sayt loyihasi', 'Accessibility (qulaylik)', 'Brauzer DevTools', 'Hosting va joylashtirish', 'Portfolio sayt']],
    ['Backend va ma\'lumotlar bazasi', ['Server nima', 'Flask ga kirish', 'Routing', 'REST API', 'Autentifikatsiya asoslari', 'SQL ga kirish', 'SELECT va INSERT', 'Jadvallar va bog\'lanishlar', 'SQLite amaliyoti', 'ORM tushunchasi', 'Git va GitHub amaliyoti', 'Testlash asoslari', 'Deployment (VPS)', 'Maxfiy kalitlar va sozlamalar', 'Full-stack mini loyiha']],
    ['Ma\'lumotlar, sun\'iy intellekt va xavfsizlik', ['Ma\'lumot bilan ishlash', 'Jadvallar: ilg\'or imkoniyatlar', 'Python pandas ga kirish', 'Vizualizatsiya', 'Statistika asoslari', 'Sun\'iy intellekt nima', 'Mashinaviy o\'rganish tushunchasi', 'AI vositalari va prompt yozish', 'Kiberxavfsizlik asoslari', 'Parollar va 2-bosqichli himoya', 'Fishing va firibgarlik', 'Shifrlash tushunchasi', 'Bulutli texnologiyalar', 'Konteynerlar (Docker) tushunchasi', 'Linux buyruqlari']],
    ['Amaliyot va karyera', ['Loyihani rejalashtirish', 'Agile va Scrum', 'Kod sifati va code review', 'Hujjatlashtirish', 'Yakuniy loyiha: g\'oya', 'Yakuniy loyiha: dizayn', 'Yakuniy loyiha: yozish', 'Yakuniy loyiha: sinash', 'Portfolio tayyorlash', 'GitHub profil', 'CV va LinkedIn', 'Intervyu savollari', 'Frilans va ish topish', 'Keyingi yo\'nalishni tanlash (frontend, backend, data, DevOps)', 'Yakuniy taqdimot']]
  ];

  // ---- To'liq reja (A1 / 1-oydan) ----
  function build(tr) {
    const months = [];
    if (tr === 'it') IT.forEach((m, i) => months.push({ level: 'M' + (i + 1), name: m[0], topics: m[1], idx: 0, bigName: (i + 1) + '-oy: ' + m[0] }));
    else (tr === 'ru' ? RU : EN).forEach(m => { const prev = months.filter(x => x.level === m[0]).length; months.push({ level: m[0], name: m[0], topics: m[1], idx: prev }); });
    return months;
  }
  const FULL = { en: build('en'), ru: build('ru'), it: build('it') };

  const cache = {};
  function plan(tr, startLevel) {
    const k = tr + ':' + startLevel; if (cache[k]) return cache[k];
    let ms = FULL[tr]; const si = ms.findIndex(m => m.level === startLevel); ms = ms.slice(si < 0 ? 0 : si);
    const out = [];
    ms.forEach((m, mi) => {
      for (let d = 1; d <= DAYS_IN_MONTH; d++) {
        const lvDay = m.idx * DAYS_IN_MONTH + d, key = tr + '-' + m.level + '-' + pad(lvDay);
        let title, focus;
        if (tr === 'it') {
          if (d === DAYS_IN_MONTH) { title = 'Oy yakuni: takrorlash va mini-loyiha'; focus = 'Takrorlash'; }
          else { const i = Math.floor((d - 1) / 2), th = (d - 1) % 2 === 0; title = m.topics[i] + (th ? ' — nazariya' : ' — amaliyot'); focus = th ? 'Nazariya' : 'Amaliyot'; }
        } else {
          const th = m.topics[Math.floor((d - 1) / 6)]; focus = FOCUS[(d - 1) % 6];
          title = d === DAYS_IN_MONTH ? 'Oylik yakuniy test — ' + m.level + ' (' + (m.idx + 1) + '-oy)' : th + ' — ' + focus;
          if (d === DAYS_IN_MONTH) focus = 'Test';
        }
        out.push({ n: out.length + 1, key, level: m.level, month: mi + 1, lvMonth: m.idx + 1, mDay: d, lvDay, title, focus, theme: m.name, block: (tr === 'it' ? m.bigName : m.level + ' · ' + (m.idx + 1) + '-oy') });
      }
    });
    return (cache[k] = out);
  }
  window.CURR = {
    plan, DAYS_IN_MONTH,
    startLevel(u, tr) {
      if (tr === 'it') return 'M1';
      const l = ((u.tests && u.tests[tr]) || {}).level || ''; const m = String(l).match(/[ABC][12]/); return m ? m[0] : 'A1';
    },
    full: FULL,
    blocks(tr, startLevel) { const p = plan(tr, startLevel), out = []; p.forEach(d => { if (!out.length || out[out.length - 1].name !== d.block) out.push({ name: d.block, from: d.n, to: d.n, level: d.level }); else out[out.length - 1].to = d.n; }); return out; }
  };

  // ---- Boshlang'ich daraja testi: har yo'nalish uchun 10 ta savol (A1 → C2) ----
  window.PLACEMENT = window.PLACEMENT || {};
  PLACEMENT.en = [
    ['She ___ a teacher.', ['am', 'is', 'are', 'be'], 1],
    ['I ___ coffee every morning.', ['drink', 'drinks', 'drinking', 'drank'], 0],
    ['Yesterday we ___ to the park.', ['go', 'goes', 'went', 'going'], 2],
    ['This bag is ___ than that one.', ['cheap', 'cheaper', 'cheapest', 'more cheap'], 1],
    ['I ___ in Tashkent since 2015.', ['live', 'lived', 'have lived', 'am living'], 2],
    ['If it rains tomorrow, we ___ at home.', ['stay', 'will stay', 'stayed', 'would stay'], 1],
    ['The report ___ by the time you arrive.', ['will finish', 'will have been finished', 'finishes', 'is finishing'], 1],
    ['I wish I ___ more time yesterday.', ['have', 'had', 'had had', 'would have'], 2],
    ['Not until he left ___ how much he missed her.', ['he realised', 'did he realise', 'he did realise', 'realised he'], 1],
    ['Scarcely had she sat down ___ the phone rang.', ['than', 'when', 'then', 'as'], 1]
  ];
  PLACEMENT.ru = [
    ['«Привет» so\'zi qanday ma\'noni bildiradi?', ['Salom', 'Rahmat', 'Xayr', 'Kechirasiz'], 0],
    ['Меня ___ Али.', ['зовут', 'зовёт', 'зову', 'звать'], 0],
    ['Я иду ___ школу.', ['в', 'на', 'у', 'с'], 0],
    ['Вчера я ___ в кино.', ['ходил', 'хожу', 'пойду', 'ходит'], 0],
    ['Я не вижу ___ в комнате.', ['никто', 'никого', 'никому', 'никем'], 1],
    ['Вчера я весь вечер ___ книгу.', ['прочитал', 'читал', 'прочту', 'читать'], 1],
    ['Человек, ___ я вчера видел, — мой сосед.', ['которого', 'который', 'которому', 'которым'], 0],
    ['Если бы я знал, я ___ бы тебе.', ['помог', 'помогал', 'помогу', 'помочь'], 0],
    ['Qaysi so\'z «неукоснительно» ga ma\'nodosh?', ['qat\'iy, so\'zsiz', 'tez', 'tasodifan', 'sekin'], 0],
    ['Qaysi gap to\'g\'ri?', ['Он оплатил за проезд.', 'Он оплатил проезд.', 'Он оплатил проезда.', 'Он оплатил о проезд.'], 1]
  ];
  // natija → daraja (10 ta savoldan)
  window.levelOf = (tr, s) => tr === 'it' ? 'M1' : CEFR[s <= 2 ? 0 : s <= 4 ? 1 : s <= 6 ? 2 : s <= 8 ? 3 : s === 9 ? 4 : 5];
  window.levelIdx = (tr, lvl) => Math.max(0, CEFR.indexOf((String(lvl).match(/[ABC][12]/) || ['A1'])[0]));
})();
