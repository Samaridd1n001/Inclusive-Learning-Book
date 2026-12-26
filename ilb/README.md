# Inclusive Learning Book (ILB) — To'siqsiz ta'lim sayti

Nogironligi bor va imkoniyati cheklangan insonlar uchun ingliz tili, rus tili va IT bo'yicha onlayn ta'lim platformasi (frontend prototipi).

## Ishga tushirish
Server shart emas: `index.html` faylini brauzerda (Chrome tavsiya) oching.
Yoki:  `python3 -m http.server 8000`  → http://localhost:8000

## Fayllar
- `index.html` — asosiy sahifa
- `css/style.css` — dizayn (3 ta tarif temasi, yuqori kontrast va h.k.)
- `js/app.js` — butun mantiq (kirish testi, sahifalar, to'lov, tarif temalari)
- `js/data.js` — darslar mavzulari, kitoblar, filmlar, test savollari
- `manifest.json`, `sw.js`, `icon.svg` — PWA (http(s) orqali joylanganda o'rnatiladigan ilova va oflayn kesh)
- `js/config.js` — **SIZ TAHRIRLAYDIGAN FAYL**: video silkalari, kitob silkalari, narxlar, jamoa, aloqa

## Video silka qo'yish (50 + 50 + 50)
`js/config.js` ichida `LESSON_LINKS.en[0] = "https://youtu.be/XXXXXXXXXXX";` ko'rinishida qo'ying
(0 = 1-dars, 49 = 50-dars). YouTube, Vimeo va .mp4 silkalar qo'llab-quvvatlanadi.
Kitoblar uchun `BOOK_LINKS` xuddi shunday. Bo'sh joylarda "Tez orada" ko'rinadi.

## Sayt oqimi
1. Birinchi kirish: sessiya bor bo'lsa — to'g'ri saytga; yo'q bo'lsa: "Kirish" yoki "Yangiman".
2. Yangi foydalanuvchi: yo'nalish tanlaydi (Ingliz/Rus/IT) → 6 savolli daraja testi → hisob yaratish (qulaylik turi ixtiyoriy).
3. Sahifalar: Menyu · Darslar · Kutubxona · Filmlar · Bugungi darslar (+ Tariflar).

## Tariflar va dizayn
| Tarif | Dizayn | Ochiq kontent |
|---|---|---|
| Bepul | Jonli rangli fon, braille nuqtalar, suzuvchi belgilar | 10 dars, 10 kitob, 7 kunlik reja, 10 so'zli kartalar |
| Oylik (100 000 so'm) | "Aurora": gradient, zarrachalar, kursor nuri, 3D kartalar | Hammasi, XP ×1.5, sertifikat |
| Yillik (800 000 so'm) | "Shoh": yulduzlar, uchar yulduzlar, oltin kursor izi, 👑 | Hammasi, XP ×2, oltin sertifikat |

Obuna muddati tugasa dizayn avtomatik bepul holatga qaytadi.
Profil (yuqori o'ng) → "Demo asboblari" orqali obunani 8 soniyada tugatib ko'rish mumkin.

## To'lov (SKELET — demo)
Uzcard, Humo, Payme, Click oynasi bor. Haqiqiy pul yechilmaydi.
Demo: karta `8600…` (Uzcard) yoki `9860…` (Humo), 16 xona; SMS kod `123456`.
**Haqiqiy ulash uchun:** Payme Business (Merchant API), Click (SHOP-API) yoki Uzcard/Humo uchun
ekvayring provayder bilan shartnoma tuzib, backend (Flask/Django) orqali ulang. Karta ma'lumotlarini
hech qachon o'z serveringizda saqlamang.

## Muhim eslatmalar (demo cheklovlar)
- Foydalanuvchilar, progress, obuna — brauzer `localStorage`ida saqlanadi (backend yo'q). Parol faqat demo uchun oddiy hash.
- Uy vazifasi "AI tekshiruvi" — demo hisoblash; haqiqiy AI/o'qituvchi backend keyin ulanadi.
- Imo-ishora avatari, AI yordamchi, oflayn rejim — slaydda bor, saytda "Tez orada" deb belgilangan.
- Qulaylik: yuqori kontrast, katta matn, dislekslarga qulay shrift, animatsiyani o'chirish, ovozli o'qish, ovozli buyruqlar (Chrome), klaviatura navigatsiyasi.
- Narxlar (59 000 / 499 000 so'm) — taxminiy, `js/config.js`da o'zgartiring.
- Jamoa a'zolari "Ism Familiya" deb qoldirilgan — `js/config.js` → `TEAM`.
- Kitoblar/filmlar ro'yxati — namunaviy; kitoblar uchun haqiqiy fayl silkalarini qo'ying (mualliflik huquqiga e'tibor bering).

## v2 yangiliklari
- 12 savollik daraja testi (oson → qiyin), ketma-ket 3 xatoda to'xtaydi; natija bo'yicha 5 daraja va tavsiya etilgan boshlang'ich dars.
- Kutubxona: har yo'nalishga 50 ta haqiqiy mashhur kitob (muallif bilan). Ochiq domen kitoblar Gutenberg/Vikimanbaga, ba'zilari bepul rasmiy sahifaga, qolganlari Open Library qidiruviga yo'naltiriladi. Mualliflik huquqi himoyasidagi kitoblarning to'liq matni saytga joylanmaydi; o'z faylingiz bo'lsa `BOOK_LINKS` ga yozing.
- Yangi: Mashq markazi (lug'at kartalari, xotira o'yini, Pomodoro), XP/daraja/yutuqlar/streak, qidiruv (Ctrl+K), ILB yordamchi (demo), sertifikat, saralash va dars yozuvlari, tarif dizaynini 12 soniya ko'rib chiqish, PWA.

## v3 yangiliklari
- FAQ: javob silliq ochiladi (balandlik + so'zma-so'z paydo bo'lish, yorug'lik chizig'i).
- Keng ekranlarda (≥1720px) yon panellar: chapda lug'at oqimi, o'ngda kunlik progress halqalari va iqtiboslar.
- Hero: emoji orbita o'rniga jonli "dars oynasi" (yo'nalishga mos matn, to'lqin, subtitr, Brayl, so'z orbitasi); har tarifda boshqa effekt (Oylik — aurora/neon, Yillik — oltin, toj, yulduzlar).
- Kutubxona: emoji o'rniga har kitobga noyob generativ SVG muqova (har tarifda boshqa effekt).
- Qidiruv: SVG belgilar, turlar bo'yicha filtr, belgilab ko'rsatish, klaviatura bilan boshqarish.
- Ilbo yordamchisi: animatsiyali avatar, yozayotgan indikator, so'zma-so'z javob, kontekstli javoblar, viktorina, kitob/film tavsiyasi, tarjima.

## v4 yangiliklari
- **Logo:** `img/logo.png` — asosiy brend belgisi (header, kirish oynasi, footer, favicon, PWA ikonkalari). Almashtirish: shu fayllarni (`img/*.png`) yangisiga o'zgartiring.
- **O'yinlar (Mashq markazi):** har soha uchun 6 tadan alohida o'yin (EN, RU, IT). Tarifga qarab: Bepul — 1 ta, Oylik — 3 ta, Yillik — 6 ta. Kodi: `js/app.js` → `GAMES`, `GD` (ma'lumotlar). Yangi savol qo'shish uchun `GD` ni to'ldiring.
- **Ovozli boshqaruv:** 🎙️ tugmasi (yoki Alt+M). O'zbek/rus/ingliz buyruqlari, videoni boshqarish (YouTube/Vimeo/mp4), doimiy tinglash (∞), buyruqni yozib berish maydoni. Buyruqlar ro'yxati: panel ichidagi «?».
- **Qulayliklar:** tezkor profillar, rang rejimlari, katta kursor, fokus ramkasi, havolalarni ajratish, matn oralig'i/qator balandligi, o'qish chizg'ichi, sodda ko'rinish, subtitr, vizual/tebranish signali, bosmasdan tanlash (dwell), vaqt chegarasiz o'yinlar, ovoz tezligi, klaviatura yorliqlari (Alt+1…7), oflayn holati.
- **Header** va «Imkoniyatlar» kartalari qayta ishlandi (SVG ikonlar, animatsiya).

## v5 yangiliklari
- **Saralanganlar**: kitob va filmlarda ❤️ tugmasi; foydalanuvchi profilida saqlanadi (sahifa yangilansa ham qoladi). Kutubxona va Filmlar sahifalarida «Barchasi / Saralanganlar / Ko'rilgan» tablari.
- **TalkBack**: Qulayliklar → «TalkBack». Tugmani 1 marta bossangiz nomini aytadi, 2 marta bossangiz ochiladi. Klaviatura (Tab) ham nomini aytadi.
- **Qulayliklarni o'chirish**: ekran pastida «N qulaylik yoqilgan» paneli — har birini alohida yoki «Hammasini o'chirish». Ovoz bilan: «qulayliklarni o'chir».
- **Filmlar**: har bir yo'nalishda 20 tadan.
- **Imo-ishora avatari (beta)**: lug'at asosidagi SVG avatar, matn kiritish, ilova gapirgan matnni ishoraga o'tkazish, mikrofon orqali jonli rejim. Ishoralar surdotarjimon tomonidan tekshirilishi shart; chinakam mashina tarjimasi emas.
- **Tarif limitlari** (`js/config.js` → `PLAN_LIMITS`): Bepul / Oylik / Yillik uchun dars, kitob, film, kun, o'yin, ishora, so'z miqdorlari alohida.
- Ovozli buyruqlar: talkback, qulayliklarni o'chir, imo-ishora, saralanganlar.

## v6 — O'quv rejasi (daraja → oy → kun)
- **Ingliz va rus tili**: boshida 10 ta savollik daraja testi (A1→C2). Daraja belgilangach, shu darajadan **C2 gacha** reja tuziladi: A1 va A2 — 1 oydan, B1, B2, C1, C2 — 2 oydan (A1 dan boshlasa 300 kun). Rus tili ham xuddi shu CEFR darajalarida (ТРКИ: ТЭУ, ТБУ, ТРКИ-1…4 ga mos).
- **IT**: daraja testi yo'q — 7 oylik (210 kun) umumiy kurs: kompyuter savodxonligi → mantiq → Python → veb → backend/ma'lumotlar bazasi → data/AI/xavfsizlik → loyiha va karyera.
- **Boshlanish sanasi** — ro'yxatdan o'tgan kun (yoki yo'nalishni birinchi tanlagan kun). Har kuni bitta yangi dars ochiladi; kelajak darslari qulflangan.
- **Video joylari**: `js/videos.js` (810 ta kalit: `en-A1-001`, `ru-B1-045`, `it-M3-012`). Silkani qo'shtirnoq ichiga yozing. Ro'yxat: `video-slots.csv`. Uy vazifasi matni (ixtiyoriy): `HOMEWORK` obyekti, xuddi shu kalit bilan.
- Dars mavzulari `js/curriculum.js` da; test savollari ham shu yerda (`PLACEMENT`).
- Tarif: Bepul — 7 kun, Oylik — 30 kun, Yillik — to'liq kurs.

## v7
- **Tarif**: Oylik va Yillik — bir xil to'liq ta'lim (dars, kitob, film, reja, imo-ishora, lug'at). Farq: o'yinlar (Bepul 3 / Oylik 8 / Yillik 14) va dizayn. Sozlama: `js/config.js` → `PLAN_LIMITS`.
- **O'yinlar**: har yo'nalishda 14 tadan (jami 42): ingliz — rasmli so'zlar, listening, antonim, predlog, tartibsiz fe'llar, true/false, raqamlar, mavzuli xotira; rus — rasmli so'zlar, аудирование, род, fe'l tuslanishi, predlog, true/false, sonlar, antonimlar; IT — mantiq darvozalari, Python qiymatlari, IT true/false, HTML/CSS/JS, kiberxavfsizlik, SQL, tarmoqlar, algoritm tartibi.
- **Imo-ishora avatari**: yangi yuz (ko'z pirpirashi, qarash, qosh, og'iz shakllari), 5 barmoqli qo'llar, nafas olish. 70 ta so'z (Bepul — 15, Oylik/Yillik — hammasi). TalkBack yoqilganda tugma nomi aytilganda avatar ham ishoralaydi.
- **Muhim**: ishoralar ikonik harakatlar asosida tuzilgan, surdotarjimon tomonidan TASDIQLANMAGAN. Haqiqiy O'zbek imo-ishora tili uchun mutaxassis videolarini `js/signclips.js` ga ulang (shu so'z uchun avatar o'rniga video ijro etiladi); tasdiqlanganlarni `SIGN_VERIFIED` ga qo'shing.

## v8
- Tarif nomlari: **Free / Pro / Premium** (ichki kalitlar o'zgarmadi: `free`, `monthly`, `yearly`; nomlar `PLAN_NAME` da).
- «Moliyaviy yordam», «B2B», «Davlat va korporativ» kartalari olib tashlandi.
- Aloqa: `js/config.js` → `CONTACT` (faqat `email` — ko'rsatilgan manzil va `phone`).
- Imo-ishora avatari: harakat izi (qo'l yo'li ko'rinadi), so'z harflariga mos lab harakati (mouthing), tirsak/yelka tabiiy bukilishi, qarash va bosh qo'l tomon burilishi, barmoq tirnoqlari, qo'l harakatida qisqa urg'u. So'zlar lug'ati hali tasdiqlanmagan — haqiqiy UzSL materiallari kelganda `SIGNS` ga yoki `js/signclips.js` ga qo'shiladi.

## v9 — imo-ishora: kitoblar asosida
Manbalar (foydalanuvchi yuborgan 5 ta kitob): Gallaudet Dictionary of ASL (2005), SASL (Wits), Simplified Signs (CC BY 4.0), Juicy English ASL printables, PRO-Sign CEFR (2016).
- Dactil alifbo A–Z va raqamlar 0–9 (avatar harflab ko'rsatadi; lug'atda yo'q so'z/ism avtomatik harflanadi).
- Yangi 32 ishora (jami 96): kar, eshituvchi, ishora, mayli, biz/ular/u, tanishmoq, yana, sekin, tez, o'rganmoq, xohlamoq, yoqtirmoq, do'st, bola, kasal, mashina, sovuq, mushuk, daraxt, o'tirmoq, bilmoq, 0 va 6–9. UY ishorasi Simplified Signs tavsifiga ko'ra qayta yozildi (tom cho'qqisi → qiya → devor).
- Gap tuzilishi: vaqt so'zi (bugun/kecha/ertaga) boshda, so'roq so'zi oxirda; «?» — qosh ko'tarilgan, so'roq so'zida qosh chimirilgan, «!» — qattiq yuz. Ishoralar orasida qo'l dam olish holatiga qaytmaydi (silliq o'tish).
- `js/signsrc.js` — har bir ishora inglizcha nomi qaysi kitobda uchrashini ko'rsatadi (avtomatik; faqat so'z mavjudligi, harakat aniqligi emas).
- Eslatma: kitoblar ASL/SASL; UzSL emas. Surdotarjimon tasdig'igacha ishoralar «tasdiqlanmagan» (`SIGN_VERIFIED`).
- Tariflar (Free/Pro/Premium) nomlari yuqoridagi eski bo'limlarda Bepul/Oylik/Yillik deb qolgan bo'lishi mumkin — joriy nomlar Free/Pro/Premium.

## v10 — Friday (AI yordamchi)
- Bot («Ilbo») o'rniga **Friday**: savollarga AI javob beradi, ILB haqidagi savollarga bilim bazasidan, boshqalariga internetdan.
  Viktorina, «mening holatim», bugungi reja, kitob/film tavsiyasi sayt ichida (tez va aniq) qoladi.
- **Ovoz bilan saytni boshqarish**: 🎙️ panelida tushunilmagan gaplar Friday'ga yuboriladi, u mavjud sayt buyruqlaridan birini tanlaydi.
- **«Friday» deb chaqirish**: 🎙️ panelidagi **F** tugmasi (Chrome/Edge). «Friday, darslarni och» yoki «Friday» deb, keyin buyruq ayting. O'chirish: yana F yoki «Friday, o'chir».
- Backend: `../friday-backend` (README bor). Manzil `js/config.js` → `FRIDAY_API`. Bo'sh bo'lsa, Friday faqat sayt ichki buyruqlari va avvalgi qoidali yordamchi bilan ishlaydi.
- Fayllar: `js/friday.js` (yangi), `js/app.js` (kichik ulanishlar), `js/config.js` (FRIDAY_API), `sw.js` (kesh v10).

## v11 — mehmon rejimi, ro'yxatdan o'tishda test, Google orqali kirish
- **Kirmasdan** ham: sayt tuzilishini ko'rish, Darslar/Kutubxona/Filmlar/Tariflar ro'yxati, qidiruv, qulayliklar (♿), imo-ishora avatari, TalkBack, ovozli buyruqlar va **Friday**.
- **Tizimga kirish shart** (aks holda «Tizimga kiring» oynasi): darsni ochish, kitobni ochish, «Bugungi darslar», «Mashq» (o'yin, lug'at kartalari), uy vazifasi, saralash, ko'rildi/o'qildi belgilari, obuna/to'lov, sertifikat, daraja testi. Ovozli buyruq va Friday orqali ham shu cheklov ishlaydi.
- **Ro'yxatdan o'tish**: yo'nalish tanlash → daraja testi → hisob yaratish (email+parol yoki Google). Test endi saytga kirganda emas, faqat ro'yxatdan o'tishda o'tkaziladi. Shundan so'ng **Free** tarif avtomatik yoqiladi.
- **Google**: `js/config.js` → `GOOGLE_CLIENT_ID`. Bo'sh bo'lsa (yoki sayt `file://` dan ochilsa) namunaviy Google oynasi chiqadi. Haqiqiy ulash: Google Cloud Console → OAuth client ID (Web) → Authorized JavaScript origins ga sayt manzilini yozing. Eslatma: hozir hisoblar brauzer `localStorage`ida; Google tokeni serverda tekshirilmaydi — haqiqiy loyihada backend (masalan Supabase Auth) kerak.
- Chiqish (logout) → mehmon rejimiga qaytadi.

## v12 — ma'lumotlar bazasi (Supabase) va imo-ishora mashqi
- **Baza**: `../supabase/README.md` (10 daqiqalik sozlash) + `../supabase/schema.sql`. `js/config.js` → `ILB_CLOUD_CFG` (url + anon kalit) bo'sh bo'lsa — sayt avvalgidek demo (brauzer xotirasi). To'ldirilsa: email+parol va **Google** (Supabase orqali) bilan kirish, profil/progress/XP serverda saqlanadi, qurilmalar o'rtasida sinxron. Obunani faqat server beradi (foydalanuvchi o'zi bera olmaydi); to'lov hozircha qo'lda (`schema.sql` oxiridagi namuna).
- Parol saytda saqlanmaydi (Supabase Auth). Parolni tiklash, email tasdiqlash qo'llab-quvvatlanadi. Kamera videosi hech qayerga yuborilmaydi.
- **Imo-ishora mashqi** (Mashq → o'yinlar ro'yxati oxirida): avatar ishora qiladi → so'zni toping → o'zingiz takrorlang. So'zlar tarifga moslangan (Free 15 ta, Pro/Premium — hammasi). Kamera ixtiyoriy: MediaPipe Hands qurilmada ishlaydi (`vendor/mediapipe`), faqat barmoqlar bukilishi (qo'l shakli) solishtiriladi; harakat va joy tekshirilmaydi. Kamerasiz — «Takrorladim» tugmasi. 3/8/14 o'yin limitiga kirmaydi.
- `vendor/` papkasi ~24 MB (qo'l aniqlash modeli). Ishoralar ASL/SASL kitoblariga asoslangan — UzSL bilan farq qilishi mumkin, surdotarjimon tasdig'i yo'q.

## v13 — Jonli darslar (Telegram)
- Sahifa `#/live` (menyuda «Jonli darslar», Alt+7, ovoz: «jonli darslarni och»). Jadval va havolalar `js/config.js` → `ILB_LIVE` da (Toshkent vaqti, UTC+5).
- Pro — haftasiga 1 marta (shanba), Premium — har 2 kunda (Du · Cho · Ju · Ya). 20:00–22:00 oynasi 3 ta daraja guruhiga bo'lingan (A1–A2 / B1–B2 / C1–C2; IT: 1–2 / 3–4 / 5–7-oylar), har yo'nalishda alohida. Guruh o'quvchining hozirgi darajasidan aniqlanadi.
- Telegram kanal havolasi dars boshlanishiga 15 daqiqa qolganda ochiladi; hisoblagich, «Hozir jonli» holati, kalendarga (.ics) qo'shish. Faqat `https://t.me/...` havolalari qabul qilinadi.
- Free va mehmon jadvalni ko'radi, qatnasha olmaydi. ⚠️ Havolalar config.js da ochiq — ishga tushirishda Supabase'ga ko'chirib yashiriladi.

## v14 — Jonli darslar dizayni
- `#/live` qayta ishlandi: keyingi dars kartasi (sanoq bilan) va haftalik jadval. Matn kamaytirildi.
- Har daraja alohida guruh, vaqtlari bir-biriga tushmaydi (bitta ustoz hammasiga dars o'ta oladi). Du·Cho·Ju — 1–3-daraja (20:00 / 20:40 / 21:20), Se·Pay·Sha — 4–6-daraja. Pro — haftada 1 marta (juma yoki shanba), Premium — har 2 kunda. Yakshanba — dam.
- Telegram havolalari: `js/config.js` → `ILB_LIVE.links[yo'nalish][guruh].all`.

## v15 — Qulaylik paneli va matnlarni tozalash
- Qulaylik paneli qayta yasaldi: qidiruv, yoqilgan sozlamalar chiplari, tezkor profillar, bo'lim kartalari (bittasi ochiladi, qolganlari yopiladi). Telefonda pastdan chiqadi.
- Sahifalardagi ortiqcha izohlar olib tashlandi (bosh sahifa, tariflar, darslar, kutubxona, filmlar, mashq).

## v16 — Supabase ulandi
`js/config.js` ichida ILB_CLOUD_CFG to‘ldirildi (loyiha URL va publishable kalit).

## v17
Bulutga kirishda osilib qolish tuzatildi (12 soniyadan keyin mehmon rejimi).

## v18
Yuklash ekranida qolib ketish: 8 soniyadan keyin saqlangan hisob bilan yoki mehmon rejimida ochiladi.

## v19
privacy.html va terms.html qo‘shildi (maxfiylik, shartlar); footerda havolalar.

## v20
FRIDAY_API Render manziliga ulandi.

## v21
Ovozli boshqaruv: past ishonchli ovozlar (pichirlash, kulgi) e‘tiborsiz; sahifa ochilgach Friday «... sahifasi ochildi» deb ovozda tasdiqlaydi.

## v22
Friday har qanday qulaylikni ovoz bilan yoqadi/o‘chiradi; sezgirlik pasaytirildi; xabarlar ekranda uzoqroq turadi; backend kb.py yangilandi.

## v23
Telegram kanal havolalari (18+1) qo‘yildi; IT 7 guruh (30 daqiqalik darslar); aloqa email va Telegram yangilandi.

## v24
Telegram havolalari kod ichidan olib tashlandi; ular Supabase `live_links` jadvalida (supabase/live_links.example.sql), faqat faol Pro/Premium obunachiga beriladi.
