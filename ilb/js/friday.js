/* =====================================================================
   FRIDAY — ILB yordamchisi
   - bot o'rniga: savollarga AI (backend) javob beradi, sayt haqidagi savollarga bilim bazasi asosida
   - ovoz bilan butun saytni boshqarish (mavjud ovozli buyruqlar + AI tushunadigan erkin gaplar)
   - «Friday» deb chaqirsa eshitadi va javob beradi (Chrome/Edge)
   Backend manzili: js/config.js -> FRIDAY_API. Manzil bo'sh yoki server ishlamasa, avvalgi qoidali yordamchi ishlaydi.
   Bu fayl app.js dan keyin yuklanadi va uning funksiyalaridan foydalanadi.
   ===================================================================== */
(function () {
  'use strict';
  const A = window.ILBAPI; if (!A) return;          // app.js ko'prigi (ILBAPI) berilmagan bo'lsa, ish boshlamaydi
  const { me, plan, curDay, myPlan, progOf, lvlOf, PLAN_NAME, VS, VCMD, voiceExec, voiceUI, voiceStop, speak, toast, LS, $, nrm, botBrain, botS } = A;
  const TRACKS = window.TRACKS, PRICES = window.PRICES, PLAN_LIMITS = window.PLAN_LIMITS;
  const API = String(window.FRIDAY_API || '').replace(/\/+$/, '');
  const FR = window.FR = { api: API, hist: [], tagged: new Map(), cache: new Map(), audio: null, speaking: false, lastErr: '' };
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  // Xavfli amallar hech qachon bajarilmaydi (server ham tekshiradi)
  const TAQIQ = /(tizim|akkaunt|hisob|profil)dan chiq|logout|log out|sign out|выйти|to'lov|tolov|sotib ol|obuna bo'l|o'chirib tashla|hisobni o'chir/i;
  const short = (t, n = 150) => { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1) + '…' : t; };

  /* ---------- kontekst (faqat zarur ma'lumot, parol/telefon yo'q) ---------- */
  FR.ctx = () => {
    const c = {};
    try {
      const u = me(); if (!u) return c; const tr = u.track;
      if (u.guest) c.mehmon = true;
      c.ism = String(u.name || '').split(' ')[0];
      try { c.yonalish = TRACKS[tr].name; } catch { }
      try { c.daraja = (u.tests[tr] || {}).level || ''; } catch { }
      try { c.kun = curDay(u, tr); c.kun_jami = myPlan(u, tr).length; } catch { }
      try { c.vazifa = `${(progOf(u, tr).done[c.kun] || []).filter(Boolean).length}/3`; } catch { }
      c.xp = u.xp; try { c.daraja_xp = lvlOf(u.xp); } catch { } try { c.streak = u.streak.count; } catch { }
      c.tarif = PLAN_NAME[plan()]; c.sahifa = location.hash || '#/home';
      try { c.narx = { Pro: PRICES.monthly, Premium: PRICES.yearly }; } catch { }
      try { c.limit = { Free: PLAN_LIMITS.free, Pro: PLAN_LIMITS.monthly, Premium: PLAN_LIMITS.yearly }; } catch { }
    } catch { }
    return c;
  };

  /* ---------- server bilan aloqa ---------- */
  const jfetch = async (path, body, ms) => {
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms || 40000);
    try { return await fetch(API + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ac.signal }); }
    finally { clearTimeout(t); }
  };
  FR.warm = () => { if (!API || FR._warm) return; FR._warm = true; fetch(API + '/api/health').catch(() => { FR._warm = false; }); };

  /** Savolni Friday'ga yuboradi: {matn, nutq, amallar} yoki {limit:true, matn} yoki null (ishlamadi). */
  FR.ask = async text => {
    if (!API) return null;
    try {
      const r = await jfetch('/api/chat', { mesaj: String(text).slice(0, 500), tarix: FR.hist.slice(-8), ctx: FR.ctx() });
      let d = null; try { d = await r.json(); } catch { }
      if (r.status === 429 && d && d.matn) return { limit: true, matn: d.matn, nutq: d.matn, amallar: [] };
      if (!r.ok || !d || !d.matn) { FR.lastErr = (d && d.xato) || ('HTTP ' + r.status); return null; }
      FR.hist.push({ r: 'u', t: String(text).slice(0, 400) }, { r: 'b', t: String(d.matn).slice(0, 400) });
      if (FR.hist.length > 16) FR.hist.splice(0, FR.hist.length - 16);
      FR.tagged.set(d.matn, d.nutq || d.matn); if (FR.tagged.size > 40) FR.tagged.delete(FR.tagged.keys().next().value);
      return { matn: d.matn, nutq: d.nutq || d.matn, amallar: Array.isArray(d.amallar) ? d.amallar : [] };
    } catch (e) { FR.lastErr = String(e && e.name || e); return null; }
  };

  /* ---------- sayt amallari (faqat mavjud ovozli buyruqlar orqali) ---------- */
  FR.run = amallar => {
    const out = [];
    for (const a of (amallar || []).slice(0, 2)) {
      const b = String(a || '').slice(0, 80);
      if (!b || TAQIQ.test(b)) continue;
      try { const r = voiceExec(b); if (r) out.push(r); } catch { }
    }
    return out;
  };

  /* ---------- ovoz chiqarish: serverdan (Madina/Aria/Svetlana), bo'lmasa brauzer ovozi ---------- */
  FR.stopSpeak = () => { try { if (FR.audio) { FR.audio.pause(); FR.audio = null; } } catch { } try { speechSynthesis && speechSynthesis.cancel(); } catch { } FR.speaking = false; };
  FR.speak = async (text, nutq) => {
    const tagged = nutq || FR.tagged.get(text) || text;
    FR.stopSpeak(); FR.speaking = true; FR.wakePause(true);
    const done = () => { FR.speaking = false; FR.wakePause(false); };
    try {
      if (API) {
        let blob = FR.cache.get(tagged);
        if (!blob) {
          const r = await jfetch('/api/tts', { matn: tagged, til: 'uz' }, 20000);
          if (r.ok) { blob = await r.blob(); FR.cache.set(tagged, blob); if (FR.cache.size > 20) FR.cache.delete(FR.cache.keys().next().value); }
        }
        if (blob) {
          const url = URL.createObjectURL(blob), au = new Audio(url); FR.audio = au;
          au.playbackRate = (A.a11y() && A.a11y().rate) || 1;
          await new Promise((res, rej) => { au.onended = res; au.onerror = rej; au.play().catch(rej); });
          URL.revokeObjectURL(url); FR.audio = null; return done();
        }
      }
    } catch { FR.audio = null; }
    try {                                        // zaxira: brauzerning ovozi
      speak(text); await new Promise(res => { const t = setInterval(() => { if (!speechSynthesis.speaking) { clearInterval(t); res(); } }, 250); setTimeout(() => { clearInterval(t); res(); }, 25000); });
    } catch { }
    done();
  };

  /* ---------- bot oynasi uchun javob ---------- */
  const STRONG = [
    /^(salom|assalom|assalomu|hi|hello|hey|привет|здравствуй)\b.{0,12}$/,
    /(viktorina|test qil|mashq qildir|so'z o'rgat|savol ber)/,
    /(holatim|progressim|natijam|streak|\bxp\b|darajam|ballim|statistika|qanday ketyap)/,
    /(bugun nima|nima qilay|qaysi dars bugun|bugungi reja|nimadan boshlay)/,
    /(kitob|film|kino).*(tavsiya|maslahat)|(tavsiya|maslahat).*(kitob|film|kino)/,
    /^(yana|yetarli|bas|davom)\b/
  ];
  /** Bot: qat'iy ichki javoblar (viktorina, holat, bugungi reja) o'z joyida; qolgan hammasi Friday'ga. */
  window.fridayAnswer = async function (q) {
    const s = nrm(q);
    if (botS.quiz || STRONG.some(r => r.test(s))) return botBrain(q);
    FR.warm();
    const r = await FR.ask(q);
    if (!r) return botBrain(q);                  // server yo'q/band: avvalgi yordamchi (zaxira)
    return { t: [r.matn], a: [], c: r.limit ? [] : [], say: null, fr: r };
  };
  window.fridayAfter = function (res, viaVoice) {
    if (!res || !res.fr) return;
    const r = res.fr;
    if (r.amallar && r.amallar.length) setTimeout(() => FR.run(r.amallar), 700);
    if (viaVoice) FR.speak(r.matn, r.nutq);
  };
  window.fridaySpeak = (text, lang) => { if (FR.tagged.has(text)) return FR.speak(text, FR.tagged.get(text)); return speak(text, lang); };

  /* ---------- ovozli panel (mavjud #vbar) ---------- */
  const panel = (st, tr, cls) => {
    try { const b = voiceUI(); b.classList.add('on'); const s = $('#vSt'); s.textContent = st; s.className = cls || ''; if (tr !== undefined) $('#vTr').textContent = tr; } catch { }
  };
  const hidePanel = (ms) => setTimeout(() => { if (!VS.on && !FR.speaking) { const b = $('#vbar'); if (b) b.classList.remove('on'); } }, (ms || 3000) + 3000);

  /** Ovozli panelda tushunilmagan buyruq: Friday'ga. */
  window.fridayVoice = async function (raw) {
    panel('Friday o\'ylayapti…', '“' + short(raw, 120) + '”');
    FR.warm();
    const r = await FR.ask(raw);
    if (!r) { panel('Buyruq tushunilmadi', API ? 'Friday hozir javob bera olmadi. Qayta urinib ko\'ring.' : '«Buyruqlar ro\'yxati» deb ayting.', 'no'); hidePanel(); return false; }
    panel('✓ Friday', short(r.matn, 180), 'ok');
    if (r.amallar && r.amallar.length) setTimeout(() => FR.run(r.amallar), 400);
    await FR.speak(r.matn, r.nutq);
    hidePanel(1800); return true;
  };

  /* ---------- «Friday» deb chaqirish ---------- */
  const WAKE = /(^|[^a-zа-яё])(fr[aeiyo]{0,2}[iy]d[aeiy]{0,2}y?|friday|фр[аеэи]{0,2}[йи]д[эеаи]{0,2}[йи]?|фрайд\S*)(?![a-zа-яё])/i;
  const W = { on: false, rec: null, paused: false, armed: 0, fail: 0, busy: false };
  const setLive = on => { try { $('#btnMic').classList.toggle('live', !!(on || VS.on)); } catch { } };
  const beep = () => { try { const c = new (window.AudioContext || window.webkitAudioContext)(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; g.gain.value = .06; o.connect(g); g.connect(c.destination); o.start(); setTimeout(() => { o.stop(); c.close(); }, 130); } catch { } };

  FR.wakePause = p => { W.paused = p; if (p) { try { W.rec && W.rec.abort(); } catch { } } else if (W.on) setTimeout(wakeGo, 400); };

  async function wakeCommand(cmd) {
    if (W.busy) return; W.busy = true; W.armed = 0;
    try {
      panel('Buyruq…', '“' + short(cmd, 120) + '”');
      const local = voiceExec(cmd);
      if (local) { panel('✓ ' + local, '“' + short(cmd, 120) + '”', 'ok'); hidePanel(2600); await FR.speak(local); }
      else if (cmd.trim().split(/\s+/).length >= 2 && cmd.length >= 6) await window.fridayVoice(cmd);
    } finally { W.busy = false; }
  }

  function wakeHandle(alts, conf) {
    const now = Date.now(); let cmd = null, woke = false;
    if (conf > 0 && conf < 0.7) return;                       // past/noaniq ovoz (pichirlash, kulgi, shovqin) — e'tiborsiz
    for (const t of alts) {
      const m = WAKE.exec(t); if (!m) continue;
      woke = true; cmd = t.slice(m.index + m[0].length).replace(/^[\s,.:;!?-]+/, '').trim(); break;
    }
    if (!woke) {
      if (W.armed > now && alts[0] && alts[0].trim() && !(conf > 0 && conf < 0.85)) cmd = alts[0].trim();     // «Friday» dedi, buyruq keyingi gapda
      else return;
    }
    if (cmd && cmd.length > 1) return wakeCommand(cmd);
    W.armed = now + 8000; beep(); panel('Eshitaman…', 'Buyruq yoki savolingizni ayting', ''); hidePanel(8500);
  }

  function wakeGo() {
    if (!W.on || W.paused || VS.on || W.rec || !SR || !me()) return;
    const r = new SR(); W.rec = r; r.lang = VS.lang || 'uz-UZ'; r.continuous = true; r.interimResults = false; r.maxAlternatives = 3;
    r.onresult = e => { W.fail = 0; for (let i = e.resultIndex; i < e.results.length; i++) { const res = e.results[i]; if (!res.isFinal) continue; const alts = []; for (let k = 0; k < res.length; k++) alts.push(res[k].transcript); wakeHandle(alts, res[0].confidence); } };
    r.onerror = e => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { W.on = false; LS.set('ilb_wake', 0); setLive(false); toast('Mikrofonga ruxsat berilmagan: «Friday» deb chaqirish o\'chdi', true); }
      else if (e.error !== 'no-speech' && e.error !== 'aborted') W.fail = Math.min(10, W.fail + 1);
    };
    r.onend = () => { W.rec = null; if (W.on && !W.paused && !VS.on) setTimeout(wakeGo, 250 + W.fail * 700); };
    try { r.start(); } catch { W.rec = null; }
  }

  FR.wakeOn = () => W.on;
  FR.wakeStart = () => {
    if (!SR) { toast('Bu brauzerda «Friday» deb chaqirish ishlamaydi. Chrome yoki Edge ishlating.', true); return false; }
    if (!me()) return false;
    W.on = true; W.fail = 0; LS.set('ilb_wake', 1); setLive(true); FR.warm();
    if (VS.on) voiceStop();
    toast('🎙️ Friday tinglayapti: «Friday, darslarni och» deb ayting'); wakeGo(); return true;
  };
  FR.wakeStop = () => { W.on = false; LS.set('ilb_wake', 0); try { W.rec && W.rec.abort(); } catch { } W.rec = null; setLive(false); toast('«Friday» deb chaqirish o\'chirildi'); };
  FR.wakeToggle = () => FR.wakeOn() ? FR.wakeStop() : FR.wakeStart();

  // app.js dagi ovozli panel kancalari: panel ochiq bo'lsa, «Friday» tinglashi to'xtaydi (ikki tinglovchi to'qnashmasin),
  // panel yopilgach qaytadi; panel chizilganda «F» tugmasi qo'shiladi.
  window.FRHOOK = k => {
    if (k === 'vstart') { try { W.rec && W.rec.abort(); } catch { } W.rec = null; }
    else if (k === 'vstop') { setLive(W.on); if (W.on) setTimeout(wakeGo, 500); }
    else if (k === 'vui') FR.decorate();
  };

  // Panelga «F» tugmasi (mavjud tugmalar uslubida)
  FR.decorate = () => {
    const bt = $('#vbar .vbt'); if (!bt || $('#vWake')) return;
    const b = document.createElement('button'); b.id = 'vWake'; b.type = 'button'; b.textContent = 'F'; b.title = '«Friday» deb chaqirish'; b.setAttribute('aria-label', '«Friday» deb chaqirish rejimini yoqish yoki o\'chirish'); b.setAttribute('aria-pressed', String(W.on));
    b.onclick = () => { FR.wakeToggle(); b.setAttribute('aria-pressed', String(W.on)); b.classList.toggle('on', W.on); const bar = $('#vbar'); if (bar && W.on) bar.classList.remove('on'); };
    b.classList.toggle('on', W.on); bt.insertBefore(b, bt.firstChild);
  };

  // Buyruqlar: «Friday rejimi» ovoz bilan o'chirish, «Friday» deb chaqirish haqida yordam
  try {
    VCMD.unshift([s => /(friday|fraydey|фрайдей)/.test(s) && /(o'chir|to'xtat|stop|выключ|yetarli)/.test(s) && !/(savol|qidir)/.test(s), () => { if (W.on) FR.wakeStop(); else voiceStop(); return 'Friday tinglashi o\'chirildi'; }]);
  } catch { }

  // Sahifa yuklanganda oldingi holatni tiklash (mikrofon ruxsati berilgan bo'lsa jimgina ishlaydi)
  const boot = () => { if (me() && LS.get('ilb_wake', 0) && SR) { W.on = true; setLive(true); wakeGo(); } if (me()) FR.warm(); };
  if (document.readyState === 'complete') setTimeout(boot, 800); else addEventListener('load', () => setTimeout(boot, 800));
  addEventListener('hashchange', () => { if (W.on && !W.rec) wakeGo(); });
})();
