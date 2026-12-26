/* =====================================================================
   ILB — SOZLAMALAR FAYLI  (shu faylni o'zingiz tahrirlaysiz)
   ===================================================================== */

/* 1) VIDEODARS SILKALARI — har bir yo'nalish uchun 50 tadan joy.
      Tartib raqami darslar sahifasidagi "Dars N" ga mos keladi.
      Misol:  "https://www.youtube.com/watch?v=XXXXXXXXXXX"
      YouTube, Vimeo yoki to'g'ridan-to'g'ri .mp4 silka qo'yish mumkin.
      Bo'sh qoldirilsa — "Tez orada" holati ko'rinadi. */
window.LESSON_LINKS = {
  en: Array(50).fill(""),   // Ingliz tili  — 50 ta
  ru: Array(50).fill(""),   // Rus tili     — 50 ta
  it: Array(50).fill("")    // IT           — 50 ta
};
// Masalan, ingliz tilining 1-darsi uchun:  LESSON_LINKS.en[0] = "https://youtu.be/XXXX";

/* 2) KUTUBXONA — kitoblar mashhur asarlar bilan to'ldirilgan (js/data.js).
      Har bir kitobning o'z faylini/silkasini qo'ymoqchi bo'lsangiz, shu yerga yozing:
      BOOK_LINKS.en[0] = "https://.../kitob.pdf";  (bo'sh bo'lsa, qonuniy bepul manba/kutubxona qidiruvi ochiladi) */
window.BOOK_LINKS = {
  en: Array(50).fill(""),
  ru: Array(50).fill(""),
  it: Array(50).fill("")
};

/* 3) TARIF NARXLARI (so'm). Slaydda aniq narx yo'q — o'zingiz belgilang. */
window.PRICES = { monthly: 100000, yearly: 800000 };

/* 4) HAR BIR TARIFDA OCHIQ KONTENT MIQDORI (dars, kitob, film, kun, o'yin, imo-ishora, lug'at so'zi) */
window.PLAN_LIMITS = {
  // Oylik va Yillik — faqat to'lov turi: dars, kitob, film, reja, imo-ishora, lug'at BIR XIL (to'liq).
  // Farq: o'yinlar soni va dizayn (Aurora / Shoh).
  free:    { lessons: 7,   books: 10, films: 5,  days: 7,   games: 3,  signs: 15,  words: 10 },
  monthly: { lessons: 365, books: 50, films: 20, days: 365, games: 8,  signs: 999, words: 999 },
  yearly:  { lessons: 365, books: 50, films: 20, days: 365, games: 14, signs: 999, words: 999 }
};
window.FREE_LIMITS = window.PLAN_LIMITS.free; // eski nom (moslik uchun)

/* 5) LOYIHA YARATUVCHILARI — ism, rol va rasm (emoji yoki rasm yo'li) */
window.TEAM = [
  { name: "Ism Familiya", role: "Asoschi va CEO",              emoji: "👩‍💼", bio: "Loyiha g'oyasi muallifi, strategiya va hamkorlik." },
  { name: "Ism Familiya", role: "CTO — Python / AI",           emoji: "🧑‍💻", bio: "Backend (Flask/Django) va sun'iy intellekt modellari." },
  { name: "Ism Familiya", role: "UI/UX va inklyuziv dizayn",    emoji: "🎨", bio: "WCAG, ekran o'quvchi va klaviatura navigatsiyasi dizayni." },
  { name: "Ism Familiya", role: "Inklyuziv ta'lim bo'yicha ekspert", emoji: "🤝", bio: "Nogironligi bor foydalanuvchilar bilan test va metodika." }
];

/* 6) ALOQA MA'LUMOTLARI */
window.CONTACT = {
  email: "inclusivelearningbook@gmail.com",
  telegram: "@Mister_Nobody01",
  phone: "+998886137221"
};

/* 7) FRIDAY (AI yordamchi) SERVERI — friday-backend papkasini Render/Fly.io kabi joyga joylab, manzilini shu yerga yozing.
      Misol: window.FRIDAY_API = "https://friday-ilb.onrender.com";
      Bo'sh qoldirilsa, Friday faqat saytning ichki buyruqlari va avvalgi qoidali yordamchi bilan ishlaydi (AI yo'q). */
window.FRIDAY_API = "https://friday-ilb.onrender.com";

/* 8) GOOGLE ORQALI KIRISH — Google Cloud Console → APIs & Services → Credentials → "OAuth client ID" (Web application).
      "Authorized JavaScript origins" ga sayt manzilini yozing (masalan https://ilb.uz). Hosil bo'lgan Client ID ni shu yerga qo'ying:
      Misol: window.GOOGLE_CLIENT_ID = "1234567890-abc.apps.googleusercontent.com";
      Bo'sh bo'lsa yoki sayt fayldan (file://) ochilsa — namunaviy (demo) Google oynasi chiqadi. */
window.GOOGLE_CLIENT_ID = "";

/* 9) BULUT (Supabase) — ma'lumotlar bazasi va kirish tizimi. Qo'llanma: ../supabase/README.md
      Bo'sh qoldirilsa, sayt avvalgidek brauzer xotirasida (demo) ishlaydi.
      ⚠️ Bu yerga FAQAT "anon public" kalitni yozing. "service_role" kalitni HECH QACHON yozmang. */
window.ILB_CLOUD_CFG = { url: "https://eahxnkphknsikgjnrgvh.supabase.co", anonKey: "sb_publishable_juiuQkkeOPew0sNuh9r82Q_qT4SshZI" };

/* 10) JONLI DARSLAR (Telegram) — sahifa: #/live
   Vaqtlar TOSHKENT vaqti bilan (UTC+5). days: 0=Yakshanba, 1=Dushanba, 2=Seshanba, 3=Chorshanba, 4=Payshanba, 5=Juma, 6=Shanba.
   plans.monthly = Pro (haftasiga 1 marta, hafta oxirida), plans.yearly = Premium (har 2 kunda 1 marta).
   slots — kechki 20:00–22:00 oynasi guruhlarga bo'lingan (guruh.slot = slots dagi tartib raqami, 0 dan).
   Guruhlar daraja bo'yicha: o'quvchi o'z hozirgi darajasidagi guruhga tushadi.
   Istalgan guruh uchun alohida kun/vaqt: group.sched = { monthly: { days:[6], start:'20:00', end:'21:00' } }
   links: Telegram kanal havolalari. Bo'sh bo'lsa «Havola tez orada» chiqadi. Pro va Premium bitta kanalga kirsa — faqat all ni to'ldiring.
   ⚠️ Havolalar bu faylda ochiq turadi: tarifi yo'q odam ham topishi mumkin. Ishga tushirishda ularni Supabase'ga ko'chirib yashiramiz. */
window.ILB_LIVE = {
  utc: 5, joinEarlyMin: 15,
  plans: { monthly: { days: [5], label: "Haftasiga 1 marta" }, yearly: { days: [1, 3, 5], label: "Har 2 kunda 1 marta" } },
  slots: [['20:00', '20:40'], ['20:40', '21:20'], ['21:20', '22:00']],
  groups: {}, links: {}
};
/* Har daraja — alohida guruh. Bir yo'nalish ichida hech ikki guruh bir vaqtda emas (bitta ustoz hammasiga dars o'ta oladi).
   Juft guruhlar: Du·Cho·Ju (Pro — juma); toq guruhlar: Se·Pay·Sha (Pro — shanba). Yakshanba — dam. */
(function () {
  const L = window.ILB_LIVE, T = ['20:00', '20:30', '21:00', '21:30', '22:00'];
  const A = (id, name, levels, slot, odd, half) => {
    const t = half ? { start: T[slot], end: T[slot + 1] } : {};
    return { id, name, levels, slot: half ? 0 : slot, sched: { monthly: Object.assign({ days: [odd ? 6 : 5] }, t), yearly: Object.assign({ days: odd ? [2, 4, 6] : [1, 3, 5] }, t) } };
  };
  const cefr = [A('a1', 'A1', ['A1'], 0, 0), A('a2', 'A2', ['A2'], 1, 0), A('b1', 'B1', ['B1'], 2, 0), A('b2', 'B2', ['B2'], 0, 1), A('c1', 'C1', ['C1'], 1, 1), A('c2', 'C2', ['C2'], 2, 1)];
  /* IT: 7 oy = 7 guruh. Bitta kechada 4 ta 30 daqiqalik dars. */
  const it = [A('m1', '1-oy', ['M1'], 0, 0, 1), A('m2', '2-oy', ['M2'], 1, 0, 1), A('m3', '3-oy', ['M3'], 2, 0, 1), A('m4', '4-oy', ['M4'], 3, 0, 1),
    A('m5', '5-oy', ['M5'], 0, 1, 1), A('m6', '6-oy', ['M6'], 1, 1, 1), A('m7', '7-oy', ['M7'], 2, 1, 1)];
  L.groups = { en: cefr, ru: cefr, it };
  /* Telegram havolalari kodda saqlanmaydi: ular Supabase'da (supabase/live_links.sql), faqat faol Pro/Premium egasiga beriladi. */
  L.links = {};
})();
