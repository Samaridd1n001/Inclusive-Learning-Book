/* =====================================================================
   ILB — Inclusive Learning Book  |  Frontend ilova (vanilla JS)
   Ma'lumotlar brauzerda (localStorage) saqlanadi — bu demo/skelet.
   Haqiqiy loyihada Flask/Django backend + to'lov API ulanadi (README.md).
   ===================================================================== */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const DAY = 864e5;

/* ---------- Saqlash ---------- */
const mem = {};
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? (k in mem ? mem[k] : d) : JSON.parse(v); } catch { return k in mem ? mem[k] : d; } },
  set(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del(k) { delete mem[k]; try { localStorage.removeItem(k); } catch {} }
};
let users = LS.get('ilb_users', {});
let session = LS.get('ilb_session', null);
const cloud = () => !!(window.ILB_CLOUD && ILB_CLOUD.enabled());
const saveUsers = () => { LS.set('ilb_users', users); if (cloud() && session && users[session]) { users[session].updated = Date.now(); ILB_CLOUD.push(session, users[session]); } };
let guest = null;
const me = () => (session && users[session]) || guest;
const isGuest = () => { const u = me(); return !!(u && u.guest); };
const makeGuest = tr => ({ guest: true, name: 'Mehmon', email: '', track: tr || LS.get('ilb_gtrack', 'en'), disability: '', created: Date.now(), sub: null, payments: [], tests: {}, prog: {}, watched: {}, films: {}, xp: 0 });
const hash = s => { let h = 5381; for (const c of s) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0; return h.toString(36); };
const track = () => (me() && me().track) || 'en';
const T = () => TRACKS[track()];
const planOf = u => (u && u.sub && u.sub.end > Date.now()) ? u.sub.plan : 'free';
const plan = () => planOf(me());
const PLAN_NAME = { free: 'Free', monthly: 'Pro', yearly: 'Premium' };

/* ---------- Toast ---------- */
function toast(msg, warn) {
  flashAlert();
  const t = document.createElement('div');
  t.className = 'toast' + (warn ? ' warn' : ''); t.textContent = msg;
  $('#toasts').appendChild(t); setTimeout(() => t.remove(), 4500);
}

/* ---------- Qulaylik (Accessibility) ---------- */
const A11Y0 = { scale: 1, contrast: false, dys: false, motion: false, big: false, read: false, filt: '', sp: 0, lh: 0, ruler: false, cursor: false, focus: false, links: false, simple: false, notimer: false, vfb: false, cap: false, vis: false, dwell: false, autoread: false, rate: 1, talkback: false, sign: false, signMute: false };
let a11y = Object.assign({}, A11Y0, LS.get('ilb_a11y', {}));
function speak(text, lang) {
  if (!('speechSynthesis' in window)) return toast('Brauzer ovozli o‘qishni qo‘llab-quvvatlamaydi', true);
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(String(text).slice(0, 1200));
  u.lang = voiceLang(lang || (me() ? T().lang : 'uz-UZ')); u.rate = a11y.rate || 1; showCap(text); speechSynthesis.speak(u); if (typeof signFeed === 'function') signFeed(text);
}
document.addEventListener('click', e => {
  if (!a11y.read || e.target.closest('#panel')) return;
  const el = e.target.closest('h1,h2,h3,h4,p,li,.opt,.card,.book,.lead');
  if (el) speak(el.innerText);
});
/* ---------- Vizual effektlar (tarifga qarab: Free < Pro < Premium) ---------- */
const cv = $('#fx'), cx = cv.getContext('2d');
let parts = [], raf = 0, shoots = [];
const rootEl = document.documentElement;
const motionOff = () => a11y.motion || a11y.contrast || a11y.simple;
function fxSize() { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; }
addEventListener('resize', fxSize); fxSize();
function buildSyms() {
  const box = $('#syms'); box.innerHTML = '';
  if (motionOff()) return;
  const p = rootEl.dataset.plan, n = { free: 10, monthly: 16, yearly: 24 }[p] || 10, o = { free: .22, monthly: .3, yearly: .36 }[p] || .2;
  const set = ['♿', '🤟', '🦻', '👁️', '⠿', '📚', '💡', '🗣️', '⭐', '💻', '🎧', '🌈', '✨', '🧠'];
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span'); s.className = 'sym'; s.textContent = set[i % set.length];
    s.style.cssText = `left:${Math.random() * 96}%;font-size:${20 + Math.random() * 30}px;animation-duration:${18 + Math.random() * 24}s;animation-delay:${-Math.random() * 30}s;--o:${o};--rot:${(Math.random() - .5) * 120}deg`;
    box.appendChild(s);
  }
}
function fxRestart() {
  cancelAnimationFrame(raf); cx.clearRect(0, 0, cv.width, cv.height); parts = []; shoots = [];
  buildSyms();
  if (motionOff()) return;
  const p = rootEl.dataset.plan, W = cv.width, H = cv.height, d = devicePixelRatio;
  if (p === 'yearly') {
    for (let i = 0; i < 130; i++) parts.push({ x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 1.6 + .4) * d, t: Math.random() * 6, s: Math.random() * .02 + .005, k: 'star' });
  } else if (p === 'monthly') {
    for (let i = 0; i < 42; i++) parts.push({ x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 6 + 2) * d, v: (Math.random() * .5 + .2) * d, t: Math.random() * 6, k: 'bub' });
  } else return;
  const loop = () => {
    cx.clearRect(0, 0, cv.width, cv.height);
    for (const q of parts) {
      q.t += q.s || .02;
      if (q.k === 'star') {
        const a = .35 + Math.sin(q.t * 3) * .35;
        cx.fillStyle = `rgba(255,${210 + Math.sin(q.t) * 30 | 0},120,${a})`;
        cx.beginPath(); cx.arc(q.x, q.y, q.r, 0, 7); cx.fill();
        if (q.r > 1.5 * d) { cx.strokeStyle = `rgba(255,230,150,${a * .6})`; cx.beginPath(); cx.moveTo(q.x - q.r * 3, q.y); cx.lineTo(q.x + q.r * 3, q.y); cx.moveTo(q.x, q.y - q.r * 3); cx.lineTo(q.x, q.y + q.r * 3); cx.stroke(); }
      } else {
        q.y -= q.v; q.x += Math.sin(q.t) * .4 * d; if (q.y < -20) { q.y = cv.height + 20; q.x = Math.random() * cv.width; }
        const g = cx.createRadialGradient(q.x, q.y, 0, q.x, q.y, q.r * 3);
        g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
        cx.fillStyle = g; cx.beginPath(); cx.arc(q.x, q.y, q.r * 3, 0, 7); cx.fill();
      }
    }
    if (p === 'yearly') { /* uchuvchi yulduzlar */
      if (Math.random() < .012) shoots.push({ x: Math.random() * W, y: Math.random() * H * .5, vx: (6 + Math.random() * 6) * d, vy: (3 + Math.random() * 3) * d, l: 1 });
      shoots = shoots.filter(s => s.l > 0);
      for (const s of shoots) {
        s.x += s.vx; s.y += s.vy; s.l -= .018;
        const g = cx.createLinearGradient(s.x, s.y, s.x - s.vx * 9, s.y - s.vy * 9);
        g.addColorStop(0, `rgba(255,240,180,${s.l})`); g.addColorStop(1, 'rgba(255,200,80,0)');
        cx.strokeStyle = g; cx.lineWidth = 2 * d; cx.beginPath(); cx.moveTo(s.x, s.y); cx.lineTo(s.x - s.vx * 9, s.y - s.vy * 9); cx.stroke();
      }
    }
    raf = requestAnimationFrame(loop);
  };
  loop();
}
let lastSpk = 0;
function spark(x, y) {
  const e = document.createElement('span'); e.className = 'spk'; e.textContent = ['✦', '✧', '★', '✨'][Math.random() * 4 | 0];
  e.style.cssText = `left:${x}px;top:${y}px;font-size:${10 + Math.random() * 12}px;--dx:${(Math.random() - .5) * 60}px;--dy:${20 + Math.random() * 40}px`;
  document.body.appendChild(e); setTimeout(() => e.remove(), 900);
}
addEventListener('mousemove', e => {
  const p = rootEl.dataset.plan; if (p === 'free' || motionOff()) return;
  rootEl.style.setProperty('--mx', e.clientX + 'px'); rootEl.style.setProperty('--my', e.clientY + 'px');
  if (p === 'yearly') { const t = performance.now(); if (t - lastSpk > 55) { lastSpk = t; spark(e.clientX, e.clientY); } }
  const c = e.target.closest && e.target.closest('.card');
  if (c) { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 9}deg) translateY(-4px)`; c._t = 1; }
});
document.addEventListener('mouseout', e => { const c = e.target.closest && e.target.closest('.card'); if (c && c._t && !c.contains(e.relatedTarget)) { c.style.transform = ''; c._t = 0; } });
addEventListener('scroll', () => { const h = document.documentElement, m = h.scrollHeight - innerHeight; $('#sp').style.width = (m > 0 ? scrollY / m * 100 : 0) + '%'; $('#totop').hidden = scrollY < 500; }, { passive: true });
$('#totop').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
document.addEventListener('click', e => {
  const b = e.target.closest('.btn'); if (!b || motionOff()) return;
  const r = b.getBoundingClientRect(), s = document.createElement('span'), d = Math.max(r.width, r.height);
  s.className = 'rip'; s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  b.appendChild(s); setTimeout(() => s.remove(), 650);
});
function confetti() {
  if (a11y.motion) return;
  const c = document.createElement('canvas'); c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:300';
  c.width = innerWidth; c.height = innerHeight; document.body.appendChild(c);
  const x = c.getContext('2d'), cols = ['#ffcf5a', '#ff5876', '#4d83ff', '#18d1b0', '#8f66ff', '#fff'];
  const ps = Array.from({ length: 160 }, () => ({ x: c.width / 2, y: c.height / 3, vx: (Math.random() - .5) * 16, vy: Math.random() * -14 - 3, s: Math.random() * 9 + 4, c: cols[Math.random() * cols.length | 0], r: Math.random() * 6 }));
  let n = 0;
  (function f() {
    x.clearRect(0, 0, c.width, c.height);
    ps.forEach(p => { p.vy += .35; p.x += p.vx; p.y += p.vy; p.r += .2; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6); x.restore(); });
    if (++n < 190) requestAnimationFrame(f); else c.remove();
  })();
}
function wipe() {
  if (a11y.motion) return;
  const w = document.createElement('div');
  w.style.cssText = 'position:fixed;inset:0;z-index:250;pointer-events:none;background:radial-gradient(circle at 50% 40%,#fff 0,var(--a) 30%,var(--b) 60%,transparent 70%)';
  document.body.appendChild(w);
  w.animate([{ clipPath: 'circle(0% at 50% 40%)', opacity: .95 }, { clipPath: 'circle(75% at 50% 40%)', opacity: .8 }, { clipPath: 'circle(75% at 50% 40%)', opacity: 0 }], { duration: 1300, easing: 'ease-out' }).onfinish = () => w.remove();
}

/* ---------- Tema ---------- */
function applyTheme(animate) {
  const r = document.documentElement, u = me();
  const before = r.dataset.plan;
  r.dataset.plan = planOf(u); r.dataset.track = (pending && pending.track && !$('#gate').hidden) ? pending.track : (u ? u.track : 'en');
  if (animate && before !== r.dataset.plan) wipe();
  fxRestart();
}
function checkExpiry() {
  const u = me(); if (!u || !u.sub) return;
  if (u.sub.end <= Date.now()) {
    const was = u.sub.plan; u.sub = null; saveUsers();
    applyTheme(true); toast(`“${PLAN_NAME[was]}” obuna muddati tugadi. Dizayn standart holatga qaytdi.`, true);
    if (!$('#app').hidden) { renderNav(); renderMe(); route(); }
  }
}
setInterval(checkExpiry, 4000);

/* ---------- Modal ---------- */
function modal(html, cls = '') {
  const m = $('#modal'); m.hidden = false;
  m.innerHTML = `<div class="dlg ${cls}" role="dialog" aria-modal="true">${html}</div>`;
  const first = $('button,input,select,textarea,a', m); first && first.focus();
  if (a11y.talkback) { const h = $('h2', m); h && setTimeout(() => speak(emo(h.innerText) + ', oyna ochildi', 'uz-UZ'), 150); }
  return m.firstElementChild;
}
let dirty = false;
const closeModal = () => { gameStop(); $('#modal').hidden = true; $('#modal').innerHTML = ''; speechSynthesis && speechSynthesis.cancel(); if (dirty) { dirty = false; const y = scrollY; route(); scrollTo(0, y); } };
const closePanel = () => { $('#panel').hidden = true; $('#panel').innerHTML = ''; };
addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closePanel(); } });
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
$('#panel').addEventListener('click', e => { if (e.target.id === 'panel') closePanel(); });

/* =====================================================================
   KIRISH TEKSHIRUVI (gate): login yoki yo'nalish -> test -> ro'yxat
   ===================================================================== */
let pending = null;
const gate = $('#gate');
function gateShell(inner) {
  gate.hidden = false; $('#app').hidden = true;
  gate.innerHTML = `<div class="box"><div style="display:flex;justify-content:space-between;align-items:start"><div class="logo img" aria-hidden="true"><img class="logo-img" src="img/logo.png" alt="" width="92" height="92"></div>
    <button class="icon-btn dk" data-act="a11y" aria-label="Qulaylik sozlamalari">${sv('a11y')}</button></div>${inner}
    <div class="g-guest"><button class="link" data-act="g-guest">🌐 Hozircha kirmasdan saytni ko'rish</button></div></div>`;
  gate.querySelector('h1,h2') && gate.querySelector('h1,h2').setAttribute('tabindex', '-1');
}
function gWelcome() {
  pending = null; applyTheme();
  gateShell(`<h1 class="h2">Inclusive <span class="grad-t">Learning Book</span></h1>
    <p class="lead">Nogironligi bor va imkoniyati cheklangan insonlar uchun ingliz tili, rus tili va IT bo'yicha to'siqsiz onlayn ta'lim.</p>
    <div class="stack" style="margin-top:26px">
      <button class="btn" data-act="g-login">🔑 Kirish</button>
      <button class="btn ghost" data-act="g-new">🚀 Ro'yxatdan o'tish</button>
      <div class="or"><span>yoki</span></div>
      <div id="gbtn" class="gbox"></div>
    </div>`);
  googleButton($('#gbtn'));
}
function gLogin(err = '') {
  gateShell(`<h2 class="h2">Tizimga kirish</h2>
    <form id="fLogin" class="stack" style="margin-top:18px" novalidate>
      <div class="field"><label for="le">Email</label><input id="le" type="email" autocomplete="email" required></div>
      <div class="field"><label for="lp">Parol</label><input id="lp" type="password" autocomplete="current-password" required></div>
      <p id="lerr" role="alert" style="color:#e5484d;font-weight:700;margin:0">${err}</p>
      <button class="btn" type="submit">Kirish →</button>
      ${cloud() ? '<button class="link" type="button" data-act="g-reset">Parolni unutdingizmi?</button>' : ''}
      <div class="or"><span>yoki</span></div><div id="gbtn" class="gbox"></div>
      <button class="link" type="button" data-act="g-welcome">← Orqaga</button>
    </form>`);
  googleButton($('#gbtn'));
  $('#fLogin').onsubmit = e => {
    e.preventDefault();
    const em = $('#le').value.trim().toLowerCase(), u = users[em];
    if (cloud()) {
      const pw = $('#lp').value; if (!em || !pw) return gLogin('Email va parolni kiriting.');
      $('#fLogin button[type=submit]').disabled = true;
      return ILB_CLOUD.signIn(em, pw).then(r => r.error ? gLogin(cloudErr(r.error)) : cloudEnter(em, ''), () => gLogin('Serverga ulanib bo‘lmadi. Internetni tekshiring.'));
    }
    if (u && u.google && !u.pass) return gLogin('Bu hisob Google orqali yaratilgan. Pastdagi “Google bilan davom etish” tugmasini bosing.');
    if (!u || u.pass !== hash($('#lp').value)) return gLogin('Email yoki parol noto‘g‘ri. Yangi bo‘lsangiz, “Yangiman” tugmasini bosing.');
    enter(em);
  };
}
function gTrack() {
  gateShell(`<div class="step">1-qadam / 3</div><h2 class="h2">Nimani o'rganmoqchisiz?</h2>
    <p class="lead" style="font-size:1rem">Tanlagan yo'nalishingiz bo'yicha daraja testi o'tkaziladi.</p>
    <div class="tcards">${Object.entries(TRACKS).map(([k, t]) => `<button class="tcard" data-act="g-pick" data-t="${k}" data-track-preview="${k}"><span class="e">${t.icon}</span><b>${t.name}</b><small>${t.tag}</small></button>`).join('')}</div>
    <button class="link" data-act="g-welcome">← Orqaga</button>`);
}
function testUI(box, tr, done) {
  const qs = PLACEMENT[tr], n = qs.length; let i = 0, score = 0, wrong = 0;
  const diff = k => k < 4 ? ['A1–A2', 'var(--b)'] : k < 8 ? ['B1–B2', '#e0a21a'] : ['C1–C2', '#e5484d'];
  const finish = () => done(score, n, i);
  const draw = () => {
    const [q, opts] = qs[i], [dn, dc] = diff(i);
    box.innerHTML = `<div class="step">Savol ${i + 1} / ${n} · Qiyinlik: <b style="color:${dc}">${dn}</b></div>
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i}"><i style="width:${i / n * 100}%"></i></div>
      <div style="display:flex;gap:4px;margin-top:8px" aria-hidden="true">${qs.map((_, k) => `<span style="flex:1;height:5px;border-radius:9px;background:${k < i ? diff(k)[1] : 'var(--line)'}"></span>`).join('')}</div>
      <h2 style="margin:24px 0 18px;font-size:1.4rem" tabindex="-1" id="qq">${esc(q)}</h2>
      <div class="opts">${opts.map((o, k) => `<button class="opt" data-k="${k}"><b style="opacity:.55;margin-right:10px">${'ABCD'[k]}</b>${esc(o)}</button>`).join('')}</div>`;
    $('#qq', box).focus();
    $$('.opt', box).forEach(b => b.onclick = () => {
      $$('.opt', box).forEach(x => x.disabled = true); b.classList.add('sel');
      if (+b.dataset.k === qs[i][2]) { score++; wrong = 0; } else wrong++;
      setTimeout(() => { i++; i >= n ? finish() : draw(); }, 350);
    });
  };
  draw();
}
function gItInfo() {
  pending = { track: 'it', score: 0, level: 'M1', asked: 0, google: pending && pending.google }; applyTheme();
  gateShell(`<div class="step">2-qadam / 3</div><h2 class="h2">💻 IT — umumiy ta'lim</h2>
    <p class="lead" style="font-size:1.05rem">IT yo'nalishida daraja testi yo'q: bu <b>7 oylik (210 kun)</b> umumiy kurs. Kompyuter savodxonligidan dasturlash, veb, ma'lumotlar bazasi, AI, xavfsizlik va yakuniy loyihagacha — har kuni 1 ta video dars va uy vazifasi.</p>
    <div class="result" style="margin:20px 0">📅 Darslar ro'yxatdan o'tgan kuningizdan boshlanadi.</div>
    <button class="btn" data-act="g-reg">Hisob yaratish →</button> <button class="link" data-act="g-new">← Orqaga</button>`);
}
function gTest(tr) {
  pending = { track: tr, google: pending && pending.google }; applyTheme();
  gateShell('<div id="tbox"></div>');
  testUI($('#tbox'), tr, (score, tot, asked) => { pending.score = score; pending.level = levelOf(tr, score); pending.asked = asked; gResult(tot); });
}
function gResult(tot) {
  const t = TRACKS[pending.track], li = levelIdx(pending.track, pending.level), sl = pending.level, nTot = CURR.plan(pending.track, CURR.startLevel({ tests: { [pending.track]: { level: sl } } }, pending.track)).length;
  gateShell(`<div class="step">2-qadam / 3</div><h2 class="h2">Natija: ${pending.score} / ${tot}</h2>
    <p class="lead" style="font-size:1.1rem">Sizning darajangiz: <b class="grad-t">${pending.level} — ${LVL_NAME[pending.level]}</b>.</p>
    <div class="progress" style="margin:14px 0"><i style="width:${(li + 1) / 6 * 100}%"></i></div>
    <div class="result" style="margin:20px 0">🎯 ${t.name} bo'yicha tavsiya: <b>${sl}</b> darajadan boshlaysiz va <b>C2</b> gacha o'qiysiz (${nTot} kunlik reja, ${Math.round(nTot / 30)} oy). Darslar ro'yxatdan o'tgan kuningizdan boshlanadi.</div>
    <button class="btn" data-act="g-reg">Hisob yaratish →</button>`);
}

function gReg(err = '') {
  const G = pending && pending.google;
  const dis = `<div class="field"><label for="rd">Sizga qaysi qulaylik kerak? <small>(ixtiyoriy — interfeys moslashadi)</small></label>
        <select id="rd"><option value="">Ko'rsatmayman</option><option value="vision">Ko'rish imkoniyati cheklangan</option><option value="hearing">Eshitish imkoniyati cheklangan</option><option value="motor">Harakat imkoniyati cheklangan</option><option value="cog">O'qish / diqqat qiyinchiligi</option><option value="other">Boshqa</option></select></div>`;
  gateShell(`<div class="step">3-qadam / 3</div><h2 class="h2">Hisob yaratish</h2>
    ${G ? `<div class="result" style="margin:12px 0">✅ Google hisobi: <b>${esc(G.email)}</b></div>` : `<div id="gbtn" class="gbox" style="margin-top:12px"></div><div class="or"><span>yoki email bilan</span></div>`}
    <form id="fReg" class="stack" style="margin-top:12px" novalidate>
      <div class="field"><label for="rn">Ismingiz</label><input id="rn" type="text" autocomplete="name" required value="${esc(G ? G.name : '')}"></div>
      ${G ? '' : `<div class="field"><label for="re">Email</label><input id="re" type="email" autocomplete="email" required></div>
      <div class="field"><label for="rp">Parol (kamida 4 belgi)</label><input id="rp" type="password" autocomplete="new-password" required></div>`}
      ${dis}
      <p role="alert" style="color:#e5484d;font-weight:700;margin:0">${err}</p>
      <button class="btn" type="submit">Boshlash 🚀</button>
    </form>`);
  if (!G) googleButton($('#gbtn'));
  $('#fReg').onsubmit = e => {
    e.preventDefault();
    const n = $('#rn').value.trim(), d = $('#rd').value;
    if (!n) return gReg('Ismingizni yozing.');
    if (G) return createUser({ n, em: G.email.toLowerCase(), pass: '', d, google: true, picture: G.picture });
    const em = $('#re').value.trim().toLowerCase(), p = $('#rp').value;
    if (!/^\S+@\S+\.\S+$/.test(em)) return gReg('Email manzilni to‘g‘ri kiriting.');
    if (p.length < 4) return gReg('Parol kamida 4 belgidan iborat bo‘lsin.');
    if (users[em]) return gReg('Bu email ro‘yxatdan o‘tgan. “Orqaga” → “Men oldin ro‘yxatdan o‘tganman”.');
    createUser({ n, em, pass: cloud() ? '' : hash(p), raw: p, d });
  };
}
function createUser({ n, em, pass, d, google, picture, raw }) {
  if (cloud() && !google) {   // email + parol: avval serverda hisob ochiladi
    const lock = $('#fReg button[type=submit]'); lock && (lock.disabled = true);
    return ILB_CLOUD.signUp(em, raw).then(r => {
      if (r.error) return gReg(cloudErr(r.error));
      buildUser({ n, em, pass: '', d, google: false, picture });
      if (r.session) { ILB_CLOUD.push(em, users[em]); ILB_CLOUD.flush(); return finishReg(em, d); }
      gateShell(`<h2 class="h2">📧 Emailingizni tekshiring</h2><p class="lead" style="font-size:1.05rem"><b>${esc(em)}</b> manziliga tasdiqlash xati yubordik. Xatdagi havolani bosing, so'ng shu yerda kiring. Daraja testi natijangiz saqlandi.</p>
        <button class="btn" data-act="g-login">🔑 Kirish</button>`);
    }, () => gReg('Serverga ulanib bo‘lmadi. Internetni tekshiring.'));
  }
  buildUser({ n, em, pass, d, google, picture });
  if (cloud()) { ILB_CLOUD.push(em, users[em]); ILB_CLOUD.flush(); }
  finishReg(em, d);
}
function buildUser({ n, em, pass, d, google, picture }) {
  users[em] = { name: n, email: em, pass, google: !!google, picture: picture || '', track: pending.track, disability: d, created: Date.now(), sub: null, payments: [],
    tests: { [pending.track]: { score: pending.score, level: pending.level } }, prog: { [pending.track]: { start: Date.now(), offset: 0, done: {}, hw: {} } }, watched: {}, films: {}, xp: 0, updated: Date.now() };
  LS.set('ilb_users', users);
}
function finishReg(em, d) {
  if (d === 'vision') Object.assign(a11y, { scale: 1.25, read: true });
  if (d === 'motor') a11y.big = true;
  if (d === 'cog') Object.assign(a11y, { dys: true, motion: true });
  if (d) { applyA11y(); toast('Qulaylik sozlamalari sizga moslandi. “♿” tugmasi orqali o‘zgartirishingiz mumkin.'); }
  enter(em, true);
}

/* ---------- Google orqali kirish ---------- */
const GLOGO = '<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.800 2.400 30.300 0 24 0 14.600 0 6.500 5.400 2.600 13.200l7.900 6.100C12.400 13.600 17.700 9.500 24 9.500z"/><path fill="#4285F4" d="M46.500 24.500c0-1.600-.1-3.100-.4-4.500H24v9h12.700c-.6 3-2.300 5.500-4.800 7.200l7.500 5.800c4.400-4.100 7.100-10.100 7.100-17.500z"/><path fill="#FBBC05" d="M10.500 28.700c-.5-1.400-.8-3-.8-4.700s.3-3.200.8-4.700l-7.900-6.100C.9 16.400 0 20.100 0 24s.9 7.600 2.600 10.800l7.900-6.100z"/><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.500-5.800c-2.100 1.400-4.900 2.300-8.400 2.300-6.300 0-11.600-4.100-13.500-9.800l-7.900 6.100C6.500 42.600 14.600 48 24 48z"/></svg>';
let gsiP = null;
const loadGsi = () => (gsiP ||= new Promise((ok, no) => { const sc = document.createElement('script'); sc.src = 'https://accounts.google.com/gsi/client'; sc.async = true; sc.onload = ok; sc.onerror = () => { gsiP = null; no(new Error('gsi')); }; document.head.appendChild(sc); }));
function jwtPayload(t) { try { const b = t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); return JSON.parse(decodeURIComponent(atob(b).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''))); } catch { return null; } }
function googleButton(el) {
  if (!el) return;
  const id = String(window.GOOGLE_CLIENT_ID || '').trim(), web = /^https?:$/.test(location.protocol);
  if (cloud()) { el.innerHTML = `<button type="button" class="btn ghost gbtn" data-act="g-google-cloud">${GLOGO} Google bilan davom etish</button>`; return; }
  if (!id || !web) {
    el.innerHTML = `<button type="button" class="btn ghost gbtn" data-act="g-google-demo">${GLOGO} Google bilan davom etish</button>` +
      `<small class="note gnote">${!id ? 'Demo: haqiqiy Google ulanmagan (js/config.js → GOOGLE_CLIENT_ID).' : 'Haqiqiy Google oynasi faqat sayt http(s) manzilda ochilganda ishlaydi.'}</small>`;
    return;
  }
  loadGsi().then(() => {
    google.accounts.id.initialize({ client_id: id, callback: r => {
      const p = jwtPayload(r.credential);
      if (!p || !p.email || p.email_verified === false) return toast('Google hisobini tasdiqlab bo‘lmadi.', true);
      googleDone({ email: p.email, name: p.name || '', picture: p.picture || '' });
    } });
    google.accounts.id.renderButton(el, { theme: 'outline', size: 'large', text: 'continue_with', shape: 'pill', width: Math.min(340, el.clientWidth || 320) });
  }).catch(() => { el.innerHTML = '<small class="note">Google xizmatiga ulanib bo‘lmadi. Internetni tekshiring yoki email bilan kiring.</small>'; });
}
function googleDemo() {
  const d = modal(`<div class="dlg-h"><div><span class="eyebrow">Demo</span><h2 style="margin:0">${GLOGO} Google hisobi</h2></div><button class="x" data-act="close" aria-label="Yopish">✕</button></div>
    <p class="note">Bu — namunaviy oyna. Haqiqiy Google ulangach, shu yerda Google'ning o'z oynasi ochiladi.</p>
    <form id="fGd" class="stack" novalidate>
      <div class="field"><label for="gdn">Ism</label><input id="gdn" autocomplete="off"></div>
      <div class="field"><label for="gde">Gmail manzil</label><input id="gde" type="email" autocomplete="off" placeholder="ism@gmail.com"></div>
      <p id="gdr" role="alert" style="color:#e5484d;font-weight:700;margin:0"></p>
      <button class="btn" type="submit">Davom etish</button></form>`);
  $('#fGd', d).onsubmit = e => {
    e.preventDefault(); const em = $('#gde', d).value.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(em)) return ($('#gdr', d).textContent = 'Gmail manzilni to‘g‘ri kiriting.');
    closeModal(); googleDone({ email: em, name: $('#gdn', d).value.trim() || em.split('@')[0], picture: '' });
  };
}
function googleDone(p) {
  const em = p.email.toLowerCase(); p.email = em;
  if (users[em]) { closeModal(); toast('Google orqali kirdingiz.'); return enter(em); }
  closeModal();
  if (pending && pending.track && pending.level) { pending.google = p; return gReg(); }
  pending = { google: p }; gTrack();
  toast('Google hisobi qabul qilindi. Endi yo‘nalishni tanlang va daraja testidan o‘ting.');
}
const cloudErr = m => /invalid login/i.test(m) ? 'Email yoki parol noto‘g‘ri.' : /not confirmed/i.test(m) ? 'Email hali tasdiqlanmagan. Xatdagi havolani bosing.' : /already registered|already been registered/i.test(m) ? 'Bu email ro‘yxatdan o‘tgan. “Kirish” orqali kiring.' : /password/i.test(m) ? 'Parol kamida 6 belgidan iborat bo‘lsin.' : /rate limit|too many/i.test(m) ? 'Juda ko‘p urinish. Birozdan so‘ng qayta urining.' : 'Xatolik: ' + m;
async function cloudEnter(email, name) {
  let r = null; try { r = await ILB_CLOUD.pull(); } catch { toast('Server bilan aloqa yo‘q — saqlangan ma‘lumotlar ishlatiladi.', true); }
  const loc = users[email], has = d => d && d.tests && Object.keys(d.tests).length;
  if (r && has(r.data)) {
    const useLoc = loc && has(loc) && (loc.updated || 0) > (r.updated || 0), base = useLoc ? loc : r.data;
    users[email] = Object.assign({}, base, { email, pass: '', sub: r.sub, payments: [] }); LS.set('ilb_users', users);
    if (useLoc) { ILB_CLOUD.push(email, users[email]); }
    return enter(email);
  }
  if (loc && has(loc)) { loc.sub = r ? r.sub : null; loc.pass = ''; LS.set('ilb_users', users); ILB_CLOUD.push(email, loc); ILB_CLOUD.flush(); return enter(email); }
  pending = { google: { email, name: name || email.split('@')[0] } }; gTrack();
  toast('Hisobingiz tayyor. Endi yo‘nalishni tanlang va daraja testidan o‘ting.');
}
function cloudReset() {
  const em = ($('#le') && $('#le').value || '').trim().toLowerCase(); if (!/^\S+@\S+\.\S+$/.test(em)) return gLogin('Avval yuqoridagi Email maydoniga emailingizni yozing.');
  ILB_CLOUD.resetEmail(em).then(r => r.error ? gLogin(cloudErr(r.error)) : gLogin('Parolni tiklash havolasi emailingizga yuborildi.'));
}
function cloudNewPass() {
  const d = modal(`<div class="dlg-h"><h2 style="margin:0">Yangi parol</h2></div><form id="fNp" class="stack" novalidate><div class="field"><label for="np">Yangi parol (kamida 6 belgi)</label><input id="np" type="password" autocomplete="new-password"></div><p id="npe" role="alert" style="color:#e5484d;font-weight:700;margin:0"></p><button class="btn" type="submit">Saqlash</button></form>`);
  $('#fNp', d).onsubmit = e => { e.preventDefault(); const v = $('#np', d).value; if (v.length < 6) return ($('#npe', d).textContent = 'Kamida 6 belgi.'); ILB_CLOUD.updatePassword(v).then(r => { if (r.error) return ($('#npe', d).textContent = cloudErr(r.error)); closeModal(); toast('Parol yangilandi.'); }); };
}
const isGuestOrNone = () => !me() || me().guest;
function exitGate() { pending = null; gate.hidden = true; $('#app').hidden = false; if (!me()) enterGuest(); applyTheme(); }
function needLogin(what) {
  if (!isGuest()) return false;
  modal(`<div class="dlg-h"><span class="eyebrow">Tizimga kiring</span><button class="x" data-act="close" aria-label="Yopish">✕</button></div>
    <div style="text-align:center"><div class="pw-lock"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="44" height="44"><rect x="5" y="11" width="14" height="9" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></div>
    <h2>${esc(what || 'Bu amal')} uchun tizimga kiring</h2>
    <p class="lead" style="margin:0 auto 14px;font-size:1rem">Saytni ko'rish, qidiruv, qulayliklar va Friday hamma uchun ochiq. Dars, mashq, o'yin va vazifalar uchun hisob kerak. Ro'yxatdan o'tganda qisqa daraja testi o'tkaziladi va <b>Free</b> tarif avtomatik yoqiladi.</p>
    <div class="stack" style="justify-content:center;margin-top:14px"><button class="btn" data-act="auth-new">🚀 Ro'yxatdan o'tish</button><button class="btn ghost" data-act="auth-login">🔑 Kirish</button></div>
    <div id="gmb" class="gbox" style="margin-top:14px"></div></div>`);
  googleButton($('#gmb'));
  return true;
}
function lockedView(k) {
  const I = { today: ['📅', 'Bugungi darslar', 'Har kungi video dars, 3 ta kundalik vazifa va uy vazifasi shu yerda bo\'ladi.', ['Sizning darajangizga mos 300 / 210 kunlik reja', 'Uy vazifasini yuklash va tekshirtirish', 'Kunlik vazifalar uchun XP va yutuqlar']],
    practice: ['🧠', 'Mashq markazi', 'O\'yinlar, lug\'at kartalari va diqqat taymeri shu yerda.', ['Har yo\'nalishga alohida o\'yinlar', 'Lug\'at kartalari va xotira o\'yini', 'XP, daraja va yutuqlar']] }[k];
  return `<div class="phead"><div class="wrap"><div><span class="eyebrow">${I[1]}</span><h1 class="h2">${I[0]} <span class="grad-t">Tizimga kiring</span></h1>
    <p class="lead" style="margin:0">${I[2]} Foydalanish uchun ro'yxatdan o'ting — <b>Free</b> tarif avtomatik yoqiladi.</p></div></div></div>
  <section class="blk" style="padding-top:26px"><div class="wrap"><div class="card lockv"><div class="pw-lock">🔒</div>
    <ul class="checks">${I[3].map(x => `<li><span>✓</span><div>${x}</div></li>`).join('')}</ul>
    <div class="stack" style="margin-top:18px"><button class="btn" data-act="auth-new">🚀 Ro'yxatdan o'tish</button><button class="btn ghost" data-act="auth-login">🔑 Kirish</button></div>
    <div id="gbtnv" class="gbox" style="margin-top:14px"></div></div></div></section>`;
}
function enterGuest() {
  session = null; guest = makeGuest(); ux(guest);
  gate.hidden = true; $('#app').hidden = false; applyTheme();
  renderNav(); renderMe(); renderFooter(); renderChip();
  if (!location.hash) location.hash = '#/home';
  initBotFab(); route();
}
function enter(email, first) {
  guest = null; pending = null; session = email; LS.set('ilb_session', email);
  gate.hidden = true; $('#app').hidden = false; applyTheme();
  renderNav(); renderMe(); renderFooter(); ux(me()); touchStreak(me()); renderChip(); checkBadges();
  if (!location.hash || first) location.hash = '#/home';
  initBotFab(); route(); checkExpiry();
  if (first) toast(`Xush kelibsiz, ${me().name}! 🎉 Free tarif faollashdi.`);
}
function logout() {
  liveCloud = null;
  if (isGuest()) return;
  if (cloud()) { ILB_CLOUD.flush().then(() => ILB_CLOUD.signOut()); }
  session = null; LS.del('ilb_session'); closePanel(); closeModal(); location.hash = '#/home';
  enterGuest(); toast('Tizimdan chiqdingiz.');
}

/* =====================================================================
   NAVIGATSIYA va ROUTER
   ===================================================================== */
const ROUTES = {
  home: ['Menyu', '🏠'], lessons: ['Darslar', '🎬'], library: ['Kutubxona', '📚'],
  films: ['Filmlar', '🎞️'], today: ['Bugungi darslar', '📅'], practice: ['Mashq', '🧠'], live: ['Jonli darslar', '🔴'], plans: ['Tariflar', '💎']
};
function renderNav() {
  $('#nav').innerHTML = Object.entries(ROUTES).map(([k, [n]]) => `<a href="#/${k}" data-r="${k}" class="${k === 'plans' ? 'cta' : ''}">${n}${isGuest() && (k === 'today' || k === 'practice') ? ' 🔒' : ''}</a>`).join('');
}
function route() {
  if (!me()) return; clearTimers();
  const r = (location.hash.replace('#/', '') || 'home').split('?')[0];
  const key = ROUTES[r] ? r : 'home';
  $$('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === key));
  $('#nav').classList.remove('open'); $('#btnBurger').setAttribute('aria-expanded', 'false');
  const v = $('#view');
  v.innerHTML = VIEWS[key]();
  document.title = `${ROUTES[key][0]} — Inclusive Learning Book`;
  { const an = $('#ann'); if (an) an.textContent = document.title; if (a11y.autoread || a11y.talkback) speak(ROUTES[key][0] + ' sahifasi', 'uz-UZ'); }
  scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  observe(v); bindView(key); railTrack = ''; renderRails();
}
addEventListener('hashchange', route);
function observe(root) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; e.target.classList.add('in'); io.unobserve(e.target);
    if (e.target.dataset.count) {
      const to = +e.target.dataset.count, suf = e.target.dataset.suf || ''; let n = 0;
      const step = () => { n += Math.max(1, to / 50); if (n >= to) { e.target.textContent = to + suf; } else { e.target.textContent = Math.floor(n) + suf; requestAnimationFrame(step); } };
      step();
    }
  }), { threshold: .15 });
  $$('.rv,[data-count]', root).forEach(el => io.observe(el));
}
const trackTabs = () => `<div class="tabs" role="tablist" aria-label="Yo'nalish">${Object.entries(TRACKS).map(([k, t]) =>
  `<button class="tab ${k === track() ? 'on' : ''}" role="tab" aria-selected="${k === track()}" data-act="switch-track" data-t="${k}">${t.icon} ${t.name}</button>`).join('')}</div>`;
const PAL = ['#2457e6,#6d3df0', '#0e9f8a,#2457e6', '#d6344f,#e0551f', '#6d3df0,#d63fa5', '#1f7ae0,#0e9f8a', '#e0551f,#d6a21f', '#0b8f6d,#6bbf2a', '#c2335a,#6d3df0'];

/* =====================================================================
   SAHIFALAR
   ===================================================================== */
const VIEWS = {};

/* ---- 1. MENYU (bosh sahifa) ---- */
const dailyWord = tr => VOCAB[tr][Math.floor(Date.now() / DAY) % VOCAB[tr].length];
const speakLang = () => track() === 'it' ? 'en-US' : T().lang;
VIEWS.home = () => {
  const u = me(), t = T(), lvl = (u.tests[u.track] || {}).level || '', li = levelIdx(u.track, lvl), cdH = curDay(u, u.track);
  const orbs = [['♿', '4%', '12%', '0s'], ['🤟', '78%', '2%', '.6s'], ['🦻', '88%', '46%', '1.1s'], ['👁️', '70%', '82%', '1.6s'], ['📚', '8%', '70%', '2.1s'], ['💻', '38%', '90%', '2.6s'], ['🗣️', '-2%', '42%', '.9s']];
  const done = doneCount(u, u.track), planN = myPlan(u, u.track).length;
  const dw = dailyWord(u.track);
  return `
  <section class="hero"><div class="wrap">
    <div class="rv">
      <div class="hello">${u.guest ? `👋 Xush kelibsiz! · ${t.icon} ${t.name}` : `👋 Salom, <b>${esc(u.name)}</b> · ${t.icon} ${t.name}${lvl ? ' · ' + lvl : ''}`}</div>
      <h1 class="h1">Ta'lim — <span class="grad-t">to'siqlarsiz.</span><br>Orzularingiz — <span class="grad-t">sizniki.</span></h1>
      <p class="lead">Nogironligi bor insonlar uchun ingliz tili, rus tili va IT bo'yicha onlayn ta'lim.</p>
      
      <div class="hero-cta">${u.guest ? `<button class="btn" data-act="auth-new">🚀 Ro'yxatdan o'tish</button><a class="btn ghost" href="#/lessons">🎬 Darslar bilan tanishish</a><button class="btn ghost" data-act="auth-login">🔑 Kirish</button>` : `<a class="btn" href="#/today">📅 Bugungi darsni boshlash</a><a class="btn ghost" href="#/lessons">🎬 Barcha darslar</a>`}</div>
      <div class="quick" role="group" aria-label="Tezkor qulaylik">
        <button class="tab" data-act="q-contrast">🌗 Kontrast</button><button class="tab" data-act="q-font">🔠 Matn kattaligi</button><button class="tab" data-act="read-page">🔊 Sahifani o'qib ber</button><button class="tab" data-act="voice">🎙️ Ovozli buyruq</button></div>
      ${u.guest ? '' : `<p style="margin-top:18px">🎯 ${u.track === 'it' ? 'Umumiy IT kurs' : `Boshlang'ich daraja: <b>${CURR.startLevel(u, u.track)}</b>`} · bugun <b>${cdH}-kun</b> / ${planN}. <button class="link" data-act="open-lesson" data-i="${cdH - 1}">Bugungi darsni ochish →</button></p>`}
      ${done ? `<p style="margin-top:6px;font-weight:700">🔥 ${done} kunlik dars bajarildi — davom eting!</p>` : ''}
    </div>
    <div class="rv d2" id="stageHost">${stageHTML(u.track)}</div>
  </div>
  <svg class="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path class="w3" d="M0 50 C240 90 480 0 720 40 C960 80 1200 10 1440 50 V90 H0Z"/><path class="w2" d="M0 60 C260 10 520 90 760 50 C1000 10 1220 80 1440 40 V90 H0Z"/><path d="M0 70 C300 40 600 95 900 65 C1150 40 1300 70 1440 60 V90 H0Z"/></svg>
  </section>

  <div class="marquee" aria-label="Ilhomlantiruvchi so'zlar"><div class="tr">${[...QUOTES, ...QUOTES].map(q => `<q>${q[0]}<small>— ${q[1]}</small></q>`).join('')}</div></div>

  <section class="blk" style="padding-bottom:20px"><div class="wrap">
    <div class="grid g4">${[['810', 'kunlik video dars joyi', '🎬'], ['150', 'ta mashhur kitob', '📚'], ['3', 'yo\'nalish', '🧭'], ['10', 'oylik til kursi (A1→C2)', '📅']].map((s, i) => `
      <div class="card stat rv z d${i}"><div style="font-size:2rem">${s[2]}</div><b data-count="${s[0]}">0</b><p style="margin:0;font-weight:700">${s[1]}</p></div>`).join('')}</div>
  </div></section>

  <section class="blk" style="padding-top:30px"><div class="wrap"><div class="daily rv z">
    <div><small>✦ Kunlik so'z · ${t.name}</small><div class="w">${esc(dw[0])}</div><p style="margin:6px 0 0;font-size:1.2rem;font-weight:700">${esc(dw[1])}</p></div>
    <div style="display:grid;gap:10px"><button class="btn gold" data-act="speak" data-s="${esc(dw[0])}" data-l="${speakLang()}">🔊 Eshiting</button><a class="btn ghost" style="color:#10203f" href="#/practice">🧠 Mashq qilish</a></div></div></div></section>

  <section class="blk"><div class="wrap">
    <span class="eyebrow rv">Muammo</span><h2 class="h2 rv">Millionlab inson ortda qolmoqda</h2>
    <p class="lead rv">Mavjud raqamli ta'lim platformalari qulaylik standartlarisiz yaratilgan: imo-ishora tili yo'q, ovozli boshqaruv cheklangan, ekran o'quvchi bilan mos emas.</p>
    <div class="grid g3" style="margin-top:34px">
      <div class="card stat rv"><b data-count="80" data-suf="M+">0</b><h3>Nogironligi bor insonlar</h3><p>Markaziy Osiyo va qo'shni mintaqalarda sifatli raqamli ta'limga kirish imkoni cheklangan.</p></div>
      <div class="card stat rv d1"><b data-count="0">0</b><h3>Qulay platformalar</h3><p>Ko'rish, eshitish yoki harakat cheklovlarini hisobga oladigan EdTech yechimlar deyarli yo'q.</p></div>
      <div class="card stat rv d2"><b data-count="100" data-suf="%">0</b><h3>Boy berilgan salohiyat</h3><p>Mos vositalarsiz iqtidorli insonlar IT, til va zamonaviy kasblardan chetda qoladi.</p></div>
    </div></div></section>

  <section class="blk"><div class="wrap split">
    <div><span class="eyebrow rv">Bizning yechim</span><h2 class="h2 rv">Hamma uchun <span class="grad-t">yagona platforma</span></h2>
      <p class="lead rv">Ko'rish, eshitish va harakat cheklovi bor insonlar uchun maxsus ishlab chiqilgan yagona, tushunarli dizayn va zamonaviy texnologiyalar.</p></div>
    <ul class="checks rv r d1">
      <li><span>🤟</span><div>Imo-ishora avatarlari — vizual muloqot uchun <span class="chip soon">Tez orada</span></div></li>
      <li><span>🎙️</span><div>Ovozli navigatsiya — qo'lsiz boshqarish <span class="chip">Mavjud (beta)</span></div></li>
      <li><span>🌗</span><div>Yuqori kontrast va katta matn — ♿ tugmasidan yoqing <span class="chip">Mavjud</span></div></li>
      <li><span>🧩</span><div>Har bir inson ehtiyojiga moslashuvchan interfeys <span class="chip">Mavjud</span></div></li>
    </ul></div></section>

  <section class="blk"><div class="wrap">
    <span class="eyebrow rv">Qanday ishlaydi</span><h2 class="h2 rv">3 qadamda <span class="grad-t">boshlang</span></h2>
    <div class="steps" style="margin-top:44px">${[['🧭', 'Yo\'nalishni tanlang', 'Ingliz tili, rus tili yoki IT. Daraja testi sizga mos boshlanish nuqtasini topadi.'], ['📅', 'Har kuni 1 dars', '30 kunlik reja: video, kitob, vazifa va uy vazifasi — bosqichma-bosqich.'], ['🏆', 'XP, yutuq va sertifikat', 'Ball to\'plang, ketma-ketlikni saqlang, yutuqlar va sertifikat oling.']].map((s, i) => `
      <div class="card st rv d${i}"><div style="font-size:3rem;animation:bob 4s ease-in-out infinite">${s[0]}</div><h3>${s[1]}</h3><p style="color:var(--muted);margin:0">${s[2]}</p></div>`).join('')}</div></div></section>

  <section class="blk"><div class="wrap">
    <span class="eyebrow rv">Imkoniyatlar</span><h2 class="h2 rv">O'rganishni o'zgartiradigan <span class="grad-t">kuchlar</span></h2>
    <div class="grid g4" style="margin-top:30px">
      ${[['bot', 'Friday yordamchi', `Savollarga javob beradi, saytni ovoz bilan boshqaradi, «Friday» deb chaqirsangiz eshitadi (<span class="mini-av">${botAvatar()}</span> tugmasi).`, 'AI'],
         ['sign', 'O\'zbek imo-ishora tili', 'Avatar so\'z va gaplarni imo-ishorada ko\'rsatadi — kar o\'quvchilar uchun. Jonli tarjima — kelgusida.', 'Beta'],
         ['sound', 'Ekran o\'quvchi bilan mosligi', 'Semantik HTML, ARIA va to\'liq klaviatura navigatsiyasi.', 'Mavjud'],
         ['pwa', 'Oflayn rejim (PWA)', 'Sayt ilova sifatida o\'rnatiladi va internetsiz ham ochiladi.', 'Beta']].map((f, i) => `
      <div class="card feat rv z d${i % 4}"><span class="num">0${i + 1}</span>${featArt(f[0])}<h3>${f[1]}</h3><p style="color:var(--muted)">${f[2]}</p><span class="chip ${f[3] === 'Tez orada' ? 'soon' : ''}">${f[3]}</span>${f[0] === 'sign' ? ' <button class="btn sm" data-act="sign-open" style="margin-top:10px">🤟 Sinab ko\'rish</button>' : ''}</div>`).join('')}
    </div></div></section>

  <section class="blk"><div class="wrap">
    <span class="eyebrow rv">Ilhom hikoyalari</span><h2 class="h2 rv">Cheklov — <span class="grad-t">to'siq emas</span></h2>
    <p class="lead rv">Kartani bosing yoki ustiga olib boring.</p>
    <div class="people" style="margin-top:30px">${PEOPLE.map((p, i) => `<button class="flip rv z d${i % 4}" data-act="flip" aria-label="${p[1]}"><div><span class="f"><span class="em">${p[0]}</span><h3 style="margin-top:12px">${p[1]}</h3><small style="color:var(--muted)">Kartani aylantiring ↻</small></span><span class="b"><b>${p[1]}</b><span>${p[2]}</span><q>${p[3]}</q></span></div></button>`).join('')}</div>
  </div></section>

  <section class="blk"><div class="wrap">
    <span class="eyebrow rv">Nega ILB?</span><h2 class="h2 rv">Qulaylikda <span class="grad-t">birinchi</span></h2>
    <div class="grid g2" style="margin-top:30px">
      ${[['01', 'Ona tilida qo\'llab-quvvatlash', 'O\'zbek imo-ishora tilini birlashtirgan dunyodagi birinchi platforma.'],
         ['02', 'Shaxsiylashtirish', 'Kontent sizning darajangiz, uslubingiz va imkoniyatingizga moslashadi.'],
         ['03', 'Markaziy Osiyo pioneri', 'Mintaqa ta\'lim muhiti uchun maxsus ishlab chiqilgan birinchi keng qamrovli platforma.'],
         ['04', 'Yagona yechim', 'Turli nogironlik turlari uchun alohida vositalar kerak emas.']].map((f, i) => `
      <div class="card rv ${i % 2 ? 'r' : 'l'}" style="display:flex;gap:20px"><div class="grad-t" style="font:800 3rem var(--font)">${f[0]}</div><div><h3>${f[1]}</h3><p style="color:var(--muted);margin:0">${f[2]}</p></div></div>`).join('')}
    </div></div></section>

  <section class="blk"><div class="wrap split">
    <div><span class="eyebrow rv">Texnologiya</span><h2 class="h2 rv">Qulaylik — <span class="grad-t">poydevorda</span></h2>
      <p class="lead rv">Biz qulaylikni keyinchalik emas, boshidanoq o'ylab yaratamiz va nogironligi bor foydalanuvchilar bilan muntazam sinov o'tkazamiz.</p></div>
    <div class="grid g2 rv d1">${[['🐍', 'Python backend', 'Flask va Django'], ['🧠', 'AI dvigatel', 'Imo-ishora, nutq → matn'], ['♿', 'WCAG UI/UX', 'Ekran o\'quvchi, klaviatura'], ['☁️', 'Bulut', 'Tez va xavfsiz']].map(x =>
      `<div class="card" style="padding:18px"><div style="font-size:2rem">${x[0]}</div><b>${x[1]}</b><br><small style="color:var(--muted)">${x[2]}</small></div>`).join('')}</div>
  </div></section>

  <section class="blk"><div class="wrap" style="max-width:860px"><span class="eyebrow rv">Savol-javob</span><h2 class="h2 rv">Ko'p so'raladigan <span class="grad-t">savollar</span></h2>
    <div class="faq" style="margin-top:24px">${FAQ.map(f => `<details class="rv"><summary>${esc(f[0])}</summary><div class="fa"><p>${f[1].split(' ').map((w, k) => `<span class="w" style="--k:${k}">${esc(w)} </span>`).join('')}</p></div></details>`).join('')}</div></div></section>

  <section class="blk"><div class="wrap"><div class="band rv z">
    <h2 class="h2" style="color:#fff">Birgalikda ta'limni haqiqatan ham <br>hamma uchun ochamiz</h2>
    <p class="lead">Biz investorlar, ta'lim hamkorlari va ijtimoiy tashabbus egalarini qidirmoqdamiz: seed-investitsiya, NGO/universitet/davlat hamkorligi, texnologik co-development va advokatsiya.</p>
    <div class="hero-cta"><a class="btn gold" href="#/plans">💎 Tariflarni ko'rish</a><a class="btn ghost" style="color:#10203f" href="tel:${CONTACT.phone}">📞 Bog'lanish</a></div>
  </div></div></section>`;
};

/* ---- 2. DARSLAR ---- */
const myPlan = (u = me(), tr = u && u.track) => CURR.plan(tr, CURR.startLevel(u, tr));
const lessonData = (tr, i) => { const d = myPlan(me(), tr)[i] || { title: '', key: '' }; return { title: d.title, url: videoFor(d.key), d }; };
const lockedFree = (i, kind) => i >= LIM(kind);
const dayStart = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
const dayDate = (u, tr, n) => { const p = progOf(u, tr), d = new Date(dayStart(p.start) + (n - 1 - p.offset) * DAY); return String(d.getDate()).padStart(2, '0') + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + d.getFullYear(); };
const planIntro = (u, tr) => { if (u.guest) return tr === 'it' ? "Umumiy IT ta'lim — 7 oy (210 kun)." : "Namuna reja A1 dan ko'rsatilgan. Ro'yxatdan o'tganda daraja testi sizga mos boshlanish nuqtasini topadi."; const sl = CURR.startLevel(u, tr); return tr === 'it' ? "Umumiy IT ta'lim — 7 oy (210 kun). Hamma 1-kundan boshlaydi: kompyuter savodxonligidan loyihagacha." : `Siz <b>${sl} (${LVL_NAME[sl]})</b> darajadan boshlab <b>C2</b> gacha o'qiysiz. A1–A2: har biri 1 oy, B1–C2: har biri 2 oy.`; };
VIEWS.lessons = () => {
  const u = me(), tr = u.track, w = (u.watched[tr] || []), pl = myPlan(u, tr), N = pl.length, cd = curDay(u, tr), seen = pl.filter((_, i) => w[i]).length, sl = CURR.startLevel(u, tr);
  const blocks = CURR.blocks(tr, sl), cb = blocks.findIndex(b => cd >= b.from && cd <= b.to);
  return `<div class="phead"><div class="wrap"><div><span class="eyebrow">Videodarslar · har kuni 1 ta</span><h1 class="h2">${T().icon} ${T().name} — <span class="grad-t">${N} kunlik kurs</span></h1>
    <p class="lead" style="margin:0">Bugun: <b>${cd}-kun</b> · ${PLAN_NAME[plan()]}</p></div>${trackTabs()}</div></div>
  <section class="blk" style="padding-top:26px"><div class="wrap"><p style="margin:0 0 8px;color:var(--muted)">${seen} / ${N} dars ko'rildi</p><div class="progress" style="margin-bottom:22px"><i style="width:${seen / N * 100}%"></i></div>
  ${blocks.map((b, bi) => { const sn = pl.slice(b.from - 1, b.to).filter((_, k) => w[b.from - 1 + k]).length;
    return `<details class="lvl" ${bi === cb || (cb < 0 && bi === 0) ? 'open' : ''}><summary><b>${esc(b.name)}</b><small>${b.from}–${b.to}-kunlar · ${b.to - b.from + 1} ta dars · ${sn} ta ko'rildi${bi === cb ? ' · ⭐ hozirgi' : ''}</small></summary>
    <div class="grid g3">${pl.slice(b.from - 1, b.to).map(d => { const i = d.n - 1, l = lessonData(tr, i), plk = d.n > LIM('days'), fut = !plk && d.n > cd, lk = plk || fut;
      return `<article class="card lesson ${lk ? 'locked' : ''}" tabindex="0" role="button" data-act="${plk ? 'paywall' : fut ? 'noday' : 'open-lesson'}" data-k="lessons" data-i="${i}" aria-label="${d.n}-kun: ${esc(l.title)}${plk ? ' (' + lockTag('lessons', i) + ' tarifda ochiladi)' : fut ? ' (hali ochilmagan)' : ''}">
        <div class="thumb"><span class="num">${d.n}-kun</span><span class="st">${w[i] ? '✓ Ko\'rildi' : l.url ? 'Video' : 'Video tez orada'}</span><div class="play" aria-hidden="true">▶</div>${plk ? `<div class="lock" aria-hidden="true"><b>🔒</b><small>${lockTag('lessons', i)}</small></div>` : fut ? `<div class="lock" aria-hidden="true"><b>⏳</b><small>${esc(dayDate(u, tr, d.n))}</small></div>` : ''}</div>
        <div class="body"><h3>${esc(l.title)}</h3><span class="chip">${esc(d.focus)}</span></div></article>`; }).join('')}</div></details>`; }).join('')}
  </div></section>`;
};
function embed(url) {
  if (!url) return `<div class="vid-empty"><div><div style="font-size:3.4rem">🎬</div><h3 style="color:#fff">Video tez orada qo'shiladi</h3><p>Bu dars uchun hali silka qo'yilmagan.<br><small>(js/config.js → LESSON_LINKS)</small></p></div></div>`;
  let m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  if (m) return `<iframe class="vid" src="https://www.youtube-nocookie.com/embed/${m[1]}?enablejsapi=1&playsinline=1&rel=0" title="Videodars" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;
  m = url.match(/vimeo\.com\/(\d+)/); if (m) return `<iframe class="vid" src="https://player.vimeo.com/video/${m[1]}?api=1" title="Videodars" allowfullscreen loading="lazy"></iframe>`;
  if (/\.(mp4|webm|ogg)(\?|$)/i.test(url) && /^(https?:|\/|\.)/.test(url)) return `<video class="vid" controls preload="metadata" src="${esc(url)}"></video>`;
  if (/^https?:/.test(url)) return `<div class="vid-empty"><a class="btn gold" href="${esc(url)}" target="_blank" rel="noopener">▶ Videoni ochish</a></div>`;
  return embed('');
}
function openLesson(i, tr = track()) {
  if (needLogin('Darsni boshlash')) return;
  curLesson = i;
  const l = lessonData(tr, i), u = me(), seen = (u.watched[tr] || [])[i], fv = isFav('l', i, tr), note = u.notes[tr + ':' + i] || '';
  modal(`<div class="dlg-h"><div><span class="eyebrow">${TRACKS[tr].name} · ${esc((l.d || {}).block || '')} · ${i + 1}-kun</span><h2 style="margin:0">${esc(l.title)}</h2></div><button class="x" data-act="close" aria-label="Yopish">✕</button></div>
    ${embed(l.url)}
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin:18px 0"><button class="btn sm ghost" data-act="sign-open">🤟 Imo-ishora avatari (beta)</button><button class="btn sm ghost" data-act="goto-day" data-n="${i + 1}">📝 Uy vazifasini topshirish</button><span class="chip soon">📝 Transkript — tez orada</span></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-act="watched" data-i="${i}">${seen ? '✓ Ko\'rilgan (bekor qilish)' : '✔ Ko\'rdim (+15 XP)'}</button>
    <button class="btn ghost" data-act="fav" data-k="l" data-i="${i}">${fv ? '❤️ Saralangan' : '🤍 Saralash'}</button>
    <button class="btn ghost" data-act="speak" data-s="${esc(l.title)}">🔊 O'qib ber</button></div>
    <div class="field" style="margin-top:20px"><label for="note">📝 Shaxsiy yozuvlarim (avtomatik saqlanadi)</label><textarea id="note" placeholder="Bu dars bo'yicha eslatmalar…">${esc(note)}</textarea></div>`);
  $('#note').oninput = e => { u.notes[tr + ':' + i] = e.target.value; saveUsers(); };
}

/* ---- 3. KUTUBXONA ---- */
VIEWS.library = () => {
  const tr = track(), bk = BOOKS[tr], u = me();
  return `<div class="phead"><div class="wrap"><div><span class="eyebrow">Kutubxona</span><h1 class="h2">${T().icon} <span class="grad-t">50 ta mashhur kitob</span> · ${T().name}</h1>
    </div>${trackTabs()}</div></div>
  <section class="blk" style="padding-top:30px"><div class="wrap"><div class="shelf">${bk.map((b, i) => {
    const lk = lockedFree(i, 'books'), [c1, c2] = PAL[i % PAL.length].split(',');
    return `<button class="book rv z" style="background:linear-gradient(150deg,${c1},${c2})" data-act="${lk ? 'paywall' : 'open-book'}" data-i="${i}" aria-label="Kitob ${i + 1}: ${esc(b[0])}, ${esc(b[1])}${lk ? ' (qulflangan)' : ''}">
      <span class="bk-art">${coverArt(i)}</span><span class="bk-top"><span class="no">№${String(i + 1).padStart(2, '0')}</span>${isFav('b', i) ? '<span class="fav">❤️</span>' : ''}</span><span class="sh"></span>
      <span class="bk-t"><span class="bk-rule"></span><h3>${esc(b[0])}</h3><small>${esc(b[1])}</small></span>${lk ? '<span class="lk" aria-hidden="true">🔒</span>' : ''}</button>`;
  }).join('')}</div></div></section>`;
};
function openBook(i) {
  if (needLogin('Kitobni ochish')) return;
  const tr = track(), b = BOOKS[tr][i], u = me(), own = (BOOK_LINKS[tr] || [])[i] || '', [url, lab] = own ? [own, 'Kitobni ochish'] : bookLink(b), [c1, c2] = PAL[i % PAL.length].split(','), fv = isFav('b', i);
  const first = !((u.reads[tr] ||= [])[i]); u.reads[tr][i] = true; saveUsers(); if (first) award(5);
  modal(`<div class="dlg-h"><span class="eyebrow">Kitob №${i + 1}</span><button class="x" data-act="close" aria-label="Yopish">✕</button></div>
    <div style="display:grid;grid-template-columns:150px 1fr;gap:22px;align-items:center"><div class="book" style="min-height:210px;padding:14px;align-items:center;justify-content:center;cursor:default;background:linear-gradient(150deg,${c1},${c2})"><span class="bk-art" style="height:100%">${coverArt(i)}</span></div>
    <div><h2 style="margin-bottom:4px">${esc(b[0])}</h2><p style="color:var(--muted);margin-bottom:6px"><b>${esc(b[1])}</b></p><p style="color:var(--muted)">${T().name} · ${i < 17 ? 'Boshlang\'ich' : i < 34 ? 'O\'rta' : 'Yuqori'} daraja</p>
    <div class="stack"><a class="btn" href="${esc(url)}" target="_blank" rel="noopener">📖 ${lab}</a>
    <button class="btn ghost" data-act="fav" data-k="b" data-i="${i}">${fv ? '❤️ Saralangan' : '🤍 Saralash'}</button>
    <button class="btn ghost" data-act="speak" data-s="${esc(b[0] + '. ' + b[1])}">🔊 Nomini o'qib ber</button></div></div></div>
    <p class="note" style="margin-top:16px">ℹ️ Mualliflik huquqi himoyasidagi kitoblar to'liq matni saytda joylanmaydi — qonuniy manba/kutubxonaga yo'naltiriladi. O'zingizning faylingiz bo'lsa: <code>js/config.js → BOOK_LINKS</code>.</p>`);
}

/* ---- 4. FILMLAR ---- */
VIEWS.films = () => {
  const u = me(), tr = u.track, fl = FILMS[tr];
  return `<div class="phead"><div class="wrap"><div><span class="eyebrow">Filmlar</span><h1 class="h2">${T().icon} Ilhom va <span class="grad-t">o'rganish</span> uchun filmlar</h1>
    </div>${trackTabs()}</div></div>
  <section class="blk" style="padding-top:30px"><div class="wrap grid g2">${fl.map((f, i) => {
    const [c1, c2] = PAL[(i + 2) % PAL.length].split(','), seen = (u.films[tr] || [])[i];
    return `<article class="card film rv d${i % 2}"><div class="poster" style="background:linear-gradient(160deg,${c1},${c2})"><span><em aria-hidden="true">🎬</em>${f[1]}</span></div>
      <div class="body"><h3>${esc(f[0])}</h3><div class="row"><span class="chip">${f[3]}</span>${seen ? '<span class="chip">✓ Ko\'rilgan</span>' : ''}</div>
      <p style="color:var(--muted)">${esc(f[2])}</p>
      <a class="btn sm ghost" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(f[0] + ' ' + f[1] + ' trailer')}">▶ Treyler</a>
      <button class="btn sm" data-act="film-seen" data-i="${i}">${seen ? 'Bekor qilish' : '✔ Ko\'rdim'}</button></div></article>`;
  }).join('')}</div></section>`;
};

/* ---- 5. BUGUNGI DARSLAR (30 kunlik reja) ---- */
const HW = {
  en: ['Shu mavzu bo\'yicha 5 ta gap yozing va tekshiruvga yuboring.', 'Mavzuga oid 3 ta savol-javobdan iborat qisqa dialog tuzing.', 'Yangi 8 ta so\'zni yozing va har biri bilan gap tuzing.', 'Shu mavzu haqida 4–5 gapli kichik paragraf yozing.'],
  ru: ['Mavzu bo\'yicha 5 ta gap yozing (rus tilida).', 'Mavzuga oid qisqa dialog tuzing (3 ta savol-javob).', 'Yangi 8 ta so\'zni yozing, har biri bilan gap tuzing.', 'Mavzu haqida 4–5 gapli kichik matn yozing.'],
  it: ['Darsdagi kodni o\'zingiz qaytadan yozing va natijani (kod yoki skrinshot) yuboring.', 'Mavzuga doir mini-masala o\'ylab toping va yeching; yechimni yuboring.', 'Darsdagi misolni biroz o\'zgartiring: nima o\'zgardi, nima uchun? Yozib bering.', 'Shu mavzuni o\'z so\'zlaringiz bilan 5 gapda tushuntiring.']
};
function dayPlan(tr, n) {
  const u = me(), pl = myPlan(u, tr), d = pl[n - 1] || pl[0], book = BOOKS[tr][(n - 1) % 50][0];
  const review = d.focus === 'Takrorlash' || d.focus === 'Test', fin = n === pl.length, own = (window.HOMEWORK || {})[d.key];
  return {
    n, d, topic: d.title, review, fin,
    title: fin ? 'Yakuniy imtihon — kurs yakuni' : d.title,
    tasks: [`📺 ${n}-kun videodarsini ko'ring: «${d.title}»`, `📖 Kutubxonadan «${book}» kitobidan 10 daqiqa o'qing`, review ? '🔁 O\'tgan kunlardagi mavzularni qisqa takrorlang' : (tr === 'it' ? '⌨️ Darsdagi misolni o\'zingiz bajarib ko\'ring' : '🗣️ Yangi so\'zlarni ovoz chiqarib 3 marta ayting')],
    hw: fin ? 'Butun kurs davomida nimalarni o\'rganganingiz haqida xulosa yozing va eng yaxshi ishingizni yuklang.' : own ? own : `Uy vazifasi videoning oxirida beriladi — videodagi topshiriqni bajarib, shu yerga yuklang. (Namuna: «${d.title}». ${HW[tr][(n - 1) % 4]})`
  };
}
function progOf(u, tr) { return (u.prog[tr] ||= { start: Date.now(), offset: 0, done: {}, hw: {} }); }
function curDay(u, tr) { const p = progOf(u, tr); return Math.max(1, Math.min(myPlan(u, tr).length, Math.round((dayStart(Date.now()) - dayStart(p.start)) / DAY) + 1 + p.offset)); }
let selDay = null, selBlock = null;
const ring = pct => `<svg width="150" height="150" viewBox="0 0 150 150" aria-hidden="true"><circle cx="75" cy="75" r="62" fill="none" stroke="var(--line)" stroke-width="14"/><circle cx="75" cy="75" r="62" fill="none" stroke="url(#rg)" stroke-width="14" stroke-linecap="round" stroke-dasharray="${389.6 * pct / 100} 389.6" transform="rotate(-90 75 75)"/><defs><linearGradient id="rg"><stop offset="0" stop-color="var(--a)"/><stop offset="1" stop-color="var(--b)"/></linearGradient></defs></svg>`;
VIEWS.today = () => {
  const u = me(), tr = u.track, p = progOf(u, tr), cd = curDay(u, tr), pl = myPlan(u, tr), N = pl.length, sl = CURR.startLevel(u, tr), blocks = CURR.blocks(tr, sl);
  if (selDay === null || selDay > cd) selDay = cd;
  const isDone = n => (p.done[n] || []).length === 3 && p.done[n].every(Boolean) && (p.hw[n] || {}).status === 'checked';
  const total = pl.filter((_, i) => isDone(i + 1)).length;
  const dp = dayPlan(tr, selDay), lk = selDay > LIM('days'), d = p.done[selDay] || [false, false, false], hw = p.hw[selDay];
  const bi = selBlock !== null ? selBlock : Math.max(0, blocks.findIndex(b => selDay >= b.from && selDay <= b.to)), bk = blocks[bi];
  const url = lessonData(tr, selDay - 1).url;
  let streak = 0; for (let n = cd; n >= 1; n--) { if (isDone(n) || (n === cd && !isDone(n))) { if (isDone(n)) streak++; } else break; }
  return `<div class="phead"><div class="wrap"><div><span class="eyebrow">${N} kunlik reja · ${esc(dp.d.block)}</span><h1 class="h2">📅 <span class="grad-t">Bugungi darslar</span> · ${T().name}</h1>
    <p class="lead" style="margin:0">Bugun: <b>${cd}-kun</b> · ${esc(dayDate(u, tr, cd))}</p></div>${trackTabs()}</div></div>
  <section class="blk" style="padding-top:26px"><div class="wrap today">
    <aside class="card"><div class="ring-w">${ring(total / N * 100)}<b>${total}/${N}</b></div>
      <p style="text-align:center;color:var(--muted);margin:0 0 4px">Bajarilgan kunlar</p><p style="text-align:center;font-weight:800;margin-bottom:14px">🔥 ${streak} kunlik ketma-ketlik</p>
      <div class="blknav"><button class="btn ghost sm" data-act="blk" data-d="-1" ${bi === 0 ? 'disabled' : ''} aria-label="Oldingi oy">‹</button><b>${esc(bk.name)}</b><button class="btn ghost sm" data-act="blk" data-d="1" ${bi === blocks.length - 1 ? 'disabled' : ''} aria-label="Keyingi oy">›</button></div>
      <div class="days" role="list">${pl.slice(bk.from - 1, bk.to).map(x => { const n = x.n, lock = n > cd || n > LIM('days'), rv = x.focus === 'Takrorlash' || x.focus === 'Test' || x.focus === 'Nazariya' && false;
        return `<button class="day ${isDone(n) ? 'done' : ''} ${n === cd ? 'cur' : ''} ${n === selDay ? 'sel' : ''} ${lock ? 'lk' : ''}" data-act="${n > cd ? 'noday' : 'pick-day'}" data-n="${n}" aria-label="${n}-kun${isDone(n) ? ', bajarilgan' : ''}${lock ? ', yopiq' : ''}">${lock ? '🔒' : n}${rv ? '<small>★</small>' : ''}</button>`; }).join('')}</div>
      <button class="btn ghost sm" style="margin-top:18px;width:100%" data-act="next-day">⏭ Ertangi kunni hozir ochish (demo)</button></aside>
    <div class="card">${lk ? `<div style="text-align:center;padding:30px 10px"><div style="font-size:4rem">🔒</div><h2>${selDay}-kun obunachilar uchun</h2><p class="lead" style="margin:10px auto 22px">${PLAN_NAME[plan()]} tarifda ${LIM('days')} kunlik reja ochiq. To'liq reja Pro va Premium tarifda.</p><button class="btn" data-act="goto-plans">💎 Tariflarni ko'rish</button></div>` : `
      <span class="eyebrow">${selDay}-kun · ${esc(dayDate(u, tr, selDay))} ${dp.review ? '· ★ Takrorlash' : ''}${dp.fin ? '· 🏁 Imtihon' : ''}</span><h2>${esc(dp.title)}</h2>
      ${embed(url)}
      <h3 style="margin-top:22px">✅ Bugungi vazifalar</h3>
      ${dp.tasks.map((t, i) => `<label class="todo ${d[i] ? 'ok' : ''}" style="font-weight:600"><input type="checkbox" data-act="task" data-i="${i}" ${d[i] ? 'checked' : ''}> <span>${esc(t)}</span></label>`).join('')}
      <h3 style="margin-top:22px">📝 Uy vazifasi</h3><p>${esc(dp.hw)}</p>
      ${hw && hw.status === 'checking' ? `<div class="result"><b>⏳ Tekshirilmoqda…</b><p style="margin:6px 0 0;color:var(--muted)">Vazifangiz tahlil qilinmoqda.</p></div>`
      : hw && hw.status === 'checked' ? `<div class="result"><div class="score grad-t">${hw.score}/100</div><p style="margin:4px 0 8px"><b>${esc(hw.fb)}</b></p><p style="color:var(--muted);margin:0;font-size:.88rem">Yuborilgan: ${new Date(hw.at).toLocaleString('uz-UZ')}${hw.file ? ' · 📎 ' + esc(hw.file) : ''}</p><button class="btn ghost sm" style="margin-top:12px" data-act="hw-redo">↺ Qayta yuborish</button></div>`
      : `<form id="fHw"><div class="field"><label for="hwt">Javobingiz</label><textarea id="hwt" placeholder="Javobni shu yerga yozing…"></textarea></div>
        <div class="field"><label class="drop" for="hwf" id="dropl">📎 Fayl yuklash (rasm, audio, hujjat, kod) <input id="hwf" type="file" class="sr"></label></div>
        <button class="btn" type="submit">📤 Tekshirishga yuborish</button></form>`}
      `}
    </div></div></section>`;
};
function checkHw(text, file) {
  const len = text.trim().length; let score = Math.min(100, 45 + Math.floor(len / 3) + (file ? 18 : 0));
  if (len < 5 && !file) score = 20;
  const fb = score >= 85 ? 'Ajoyib ish! Mavzuni yaxshi o\'zlashtirgansiz. Davom eting! 🌟' : score >= 65 ? 'Yaxshi! Yana bir oz batafsilroq yozsangiz, natija yanada yaxshi bo\'ladi.' : score >= 40 ? 'Boshlanishi yaxshi. Videoni yana bir bor ko\'rib, javobni to\'ldiring.' : 'Javob juda qisqa. Iltimos, to\'liqroq yozing va qayta yuboring.';
  return { score, fb };
}
function resolveHw(u, tr, n) {
  const h = progOf(u, tr).hw[n]; if (!h || h.status !== 'checking') return;
  setTimeout(() => {
    Object.assign(h, checkHw(h.text, h.file), { status: 'checked' }); saveUsers(); award(30);
    if (location.hash.startsWith('#/today') && selDay === n && track() === tr) route();
    toast(`${n}-kun uy vazifasi tekshirildi: ${h.score}/100`);
  }, 2400);
}

/* ---- 6. TARIFLAR ---- */
VIEWS.plans = () => {
  const u = me(), cur = plan(), mp = PRICES.monthly, yp = PRICES.yearly, save = Math.round((1 - yp / (mp * 12)) * 100);
  const sub = u.sub && cur !== 'free' ? Math.ceil((u.sub.end - Date.now()) / DAY) : 0;
  const L = (t, ok = true) => `<li class="${ok ? '' : 'no'}">${t}</li>`;
  const LF = PLAN_LIMITS.free, LM = PLAN_LIMITS.monthly, LY = PLAN_LIMITS.yearly;
  const pv = p => `<button class="btn ghost sm" style="margin-bottom:10px" data-act="preview" data-p="${p}">👁 Dizaynni 12 soniya ko'rish</button>`;
  return `<div class="phead"><div class="wrap"><div><span class="eyebrow">Tariflar</span><h1 class="h2">Sizga mos <span class="grad-t">tarifni tanlang</span></h1>
    </div></div></div>
  <section class="blk" style="padding-top:30px"><div class="wrap">
    ${cur !== 'free' ? `<div class="sub-info ${cur}" style="margin-bottom:26px">✨ Joriy tarif: <b>${PLAN_NAME[cur]}</b> · tugashiga <b>${sub} kun</b> (${new Date(u.sub.end).toLocaleDateString('uz-UZ')})</div>` : ''}
    <div class="plans">
      <div class="card plan rv"><h3>🌱 Free</h3><div class="price">0 <small>so'm</small></div>
        <ul>${L(`${LF.lessons} kunlik video dars · ${LF.books} ta kitob · ${LF.films} ta film`)}${L(`${LF.games} ta o'yin · ${LF.words} ta so'zli kartalar · Pomodoro`)}${L(`${LF.signs} ta imo-ishora (beta)`)}${L('XP va yutuqlar (×1)')}${L('Barcha qulaylik sozlamalari (talkback ham)')}${L('To\'liq kurs, barcha kitob va filmlar', false)}${L('Uy vazifasi tekshiruvi, sertifikat', false)}</ul>
        ${pv('free')}<button class="btn ghost" disabled>${cur === 'free' ? '✓ Joriy tarif' : 'Obuna tugagach avtomatik'}</button></div>
      <div class="card plan pop rv d1"><span class="ribbon">✨ Mashhur</span><h3>✨ Pro</h3><div class="price">${money(mp)} <small>so'm / oy</small></div>
        <ul>${L('<b>To\'liq kurs</b>: ingliz/rus 300 kun, IT 210 kun')}${L(`Barcha ${LM.books} kitob va ${LM.films} film`)}${L('Barcha imo-ishoralar va lug\'at so\'zlari')}${L('Uy vazifasi tekshiruvi')}${L(`${LM.games} ta o'yin`)}${L('XP ×1.5')}${L('<b>Sertifikat</b> (binafsha)')}${L('<b>Aurora</b> dizayni: zarrachalar, nur, 3D')}${L(`${LY.games} ta o'yin va Shoh dizayni`, false)}</ul>
        ${pv('monthly')}<button class="btn" data-act="pay" data-p="monthly">${cur === 'monthly' ? '🔁 Uzaytirish' : 'Pro olish →'}</button></div>
      <div class="card plan best rv d2"><span class="ribbon">👑 Eng foydali −${save}%</span><h3>👑 Premium</h3><div class="price">${money(yp)} <small>so'm / yil</small></div>
        <ul>${L('Pro tarifdagi hamma narsa (dars, kitob, film, reja — bir xil)')}${L(`<b>${LY.games} ta o'yin</b> (Pro'da ${LM.games} ta)`)}${L('XP ×2')}${L('<b>Oltin sertifikat</b>')}${L('<b>Shoh</b> dizayni: yulduzlar, uchar yulduzlar, oltin nur, 👑')}${L('Oflayn kurslarni yuklab olish <span class="chip soon">tez orada</span>')}${L('Shaxsiy mentor <span class="chip soon">tez orada</span>')}</ul>
        ${pv('yearly')}<button class="btn gold" data-act="pay" data-p="yearly">${cur === 'yearly' ? '🔁 Uzaytirish' : '👑 Premium olish →'}</button></div>
    </div>
    </div></section>`;
};

/* =====================================================================
   TO'LOV (skelet): Uzcard / Humo / Payme / Click
   ===================================================================== */
const METHODS = { uzcard: ['💳', 'Uzcard', '8600'], humo: ['💠', 'Humo', '9860'], payme: ['🟦', 'Payme', ''], click: ['🟩', 'Click', ''] };
function payFlow(p) {
  if (needLogin('Obuna olish')) return;
  if (cloud()) { modal(`<div class="dlg-h"><div><span class="eyebrow">Obuna</span><h2 style="margin:0">${PLAN_NAME[p]} tarif — ${money(PRICES[p])} so'm</h2></div><button class="x" data-act="close" aria-label="Yopish">✕</button></div>
    <p class="lead" style="font-size:1rem">Hozircha to'lov qo'lda qabul qilinadi. To'lovni amalga oshirib, chekni yuboring — tarifingiz <b>${esc(me().email)}</b> hisobiga serverda faollashtiriladi va dizayn o'zgaradi.</p>
    <div class="result">✈️ <a href="https://t.me/${esc(String(CONTACT.telegram||'').replace('@',''))}" target="_blank" rel="noopener noreferrer" style="color:inherit">${esc(CONTACT.telegram||'')}</a><br>✉️ ${esc(CONTACT.email)}<br>📞 <a href="tel:${esc(CONTACT.phone)}" style="color:inherit">${esc(CONTACT.phone)}</a></div>`, 'sm'); return; }
  const price = PRICES[p], days = p === 'yearly' ? 365 : 30; let method = 'uzcard';
  const d = modal('', 'sm');
  const step1 = (err = '') => {
    d.innerHTML = `<div class="dlg-h"><div><span class="eyebrow">To'lov</span><h2 style="margin:0">${PLAN_NAME[p]} tarif — ${money(price)} so'm</h2></div><button class="x" data-act="close" aria-label="Yopish">✕</button></div>
      <p style="margin-bottom:8px;font-weight:700">To'lov usulini tanlang</p>
      <div class="pay-methods" role="radiogroup">${Object.entries(METHODS).map(([k, m]) => `<button type="button" class="pm ${k === method ? 'on' : ''}" role="radio" aria-checked="${k === method}" data-m="${k}"><b>${m[0]}</b>${m[1]}</button>`).join('')}</div>
      <form id="fPay" novalidate>
        <div class="cardviz" aria-hidden="true"><div class="r"><span>${METHODS[method][1]}</span><span>${PLAN_NAME[p]}</span></div><div class="n" id="cvn">•••• •••• •••• ••••</div><div class="r"><span>${esc(me().name.toUpperCase())}</span><span id="cve">MM/YY</span></div></div>
        ${method === 'payme' || method === 'click' ? `<div class="note" style="margin-bottom:14px">${METHODS[method][1]} orqali to'lash: telefon raqamingizni kiriting, ${METHODS[method][1]} ilovasida tasdiqlaysiz.</div>
          <div class="field"><label for="ph">Telefon raqam</label><input id="ph" type="tel" placeholder="+998 90 123 45 67" value="+998 "></div>` :
        `<div class="field"><label for="cn">Karta raqami (${METHODS[method][1]}: ${METHODS[method][2]} …)</label><input id="cn" inputmode="numeric" autocomplete="cc-number" placeholder="${METHODS[method][2]} 0000 0000 0000" maxlength="19"></div>
         <div class="field"><label for="ce">Amal qilish muddati</label><input id="ce" inputmode="numeric" autocomplete="cc-exp" placeholder="MM/YY" maxlength="5"></div>
         <div class="field"><label for="ph">SMS uchun telefon</label><input id="ph" type="tel" placeholder="+998 90 123 45 67" value="+998 "></div>`}
        <p role="alert" style="color:#e5484d;font-weight:700;margin:0 0 10px">${err}</p>
        <button class="btn" type="submit" style="width:100%;justify-content:center">🔒 ${money(price)} so'm to'lash</button>
      </form><p class="note" style="margin-top:14px">🧪 <b>Demo rejim:</b> haqiqiy pul yechilmaydi. Karta: ${METHODS.uzcard[2]} yoki ${METHODS.humo[2]} bilan boshlansin. SMS kod: <b>123456</b>.</p>`;
    $$('.pm', d).forEach(b => b.onclick = () => { method = b.dataset.m; step1(); });
    const cn = $('#cn', d), ce = $('#ce', d);
    cn && (cn.oninput = () => { cn.value = cn.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim(); $('#cvn', d).textContent = cn.value || '•••• •••• •••• ••••'; });
    ce && (ce.oninput = () => { let v = ce.value.replace(/\D/g, '').slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2); ce.value = v; $('#cve', d).textContent = v || 'MM/YY'; });
    $('#fPay', d).onsubmit = e => {
      e.preventDefault();
      const ph = $('#ph', d).value.replace(/\D/g, '');
      if (ph.length < 12) return step1('Telefon raqamni to‘liq kiriting (+998…).');
      if (cn) {
        const num = cn.value.replace(/\s/g, ''), pre = METHODS[method][2];
        if (num.length !== 16 || !num.startsWith(pre)) return step1(`${METHODS[method][1]} kartasi ${pre} bilan boshlanuvchi 16 xonali raqam bo‘lishi kerak.`);
        const m = ce.value.match(/^(\d\d)\/(\d\d)$/); if (!m || +m[1] < 1 || +m[1] > 12) return step1('Amal qilish muddatini MM/YY ko‘rinishida kiriting.');
      }
      step2(ph);
    };
  };
  const step2 = ph => {
    d.innerHTML = `<div class="dlg-h"><h2 style="margin:0">${method === 'payme' || method === 'click' ? METHODS[method][1] + ' tasdig\'i' : 'SMS tasdiqlash'}</h2><button class="x" data-act="close" aria-label="Yopish">✕</button></div>
      <p>+${ph.slice(0, 5)}•••${ph.slice(-2)} raqamiga tasdiqlash kodi yuborildi. <small>(demo: <b>123456</b>)</small></p>
      <form id="fSms"><div class="field"><label for="sms">Tasdiqlash kodi</label><input id="sms" inputmode="numeric" maxlength="6" autocomplete="one-time-code" style="font-size:1.6rem;letter-spacing:.4em;text-align:center"></div>
      <p id="serr" role="alert" style="color:#e5484d;font-weight:700"></p><button class="btn" style="width:100%;justify-content:center" type="submit">✅ Tasdiqlash</button></form>`;
    $('#sms', d).focus();
    $('#fSms', d).onsubmit = e => {
      e.preventDefault();
      if ($('#sms', d).value !== '123456') return ($('#serr', d).textContent = 'Kod noto‘g‘ri. Demo kod: 123456');
      const u = me(), base = (u.sub && u.sub.end > Date.now() && u.sub.plan === p) ? u.sub.end : Date.now();
      u.sub = { plan: p, start: Date.now(), end: base + days * DAY, method };
      (u.payments ||= []).unshift({ at: Date.now(), plan: p, amount: price, method });
      saveUsers(); closeModal(); applyTheme(true); renderMe(); route(); confetti(); checkBadges();
      toast(p === 'yearly' ? '👑 Premium faollashdi! “Shoh” dizayni yoqildi.' : '✨ Pro faollashdi! “Aurora” dizayni yoqildi.');
    };
  };
  step1();
}
/* ---- Profil paneli ---- */
function openProfile() {
  if (isGuest()) return gWelcome();
  const u = me(); ux(u); const p = plan(), left = p !== 'free' ? Math.ceil((u.sub.end - Date.now()) / DAY) : 0, lv = lvlOf(u.xp), nx = 60 * lv * lv, pv = 60 * (lv - 1) * (lv - 1);
  const pn = $('#panel'); pn.hidden = false;
  pn.innerHTML = `<aside class="side" role="dialog" aria-modal="true" aria-label="Profil"><div class="dlg-h"><h2>👤 ${esc(u.name)}</h2><button class="x" data-act="close-panel" aria-label="Yopish">✕</button></div>
    <p style="color:var(--muted);margin-top:-6px">${esc(u.email)}</p>
    <div class="result" style="margin-bottom:14px"><div style="display:flex;justify-content:space-between;font-weight:800"><span>⭐ ${lv}-daraja</span><span>${u.xp} XP</span></div>
      <div class="xpbar" style="margin:8px 0"><i style="width:${Math.min(100, (u.xp - pv) / (nx - pv) * 100)}%"></i></div><small>🔥 ${u.streak.count} kunlik ketma-ketlik · XP ko'paytirgich ×${XPM[p]}</small></div>
    <div class="sub-info ${p}"><b>${p === 'yearly' ? '👑' : p === 'monthly' ? '✨' : '🌱'} ${PLAN_NAME[p]} tarif</b><br>${p === 'free' ? 'Standart dizayn. Kuchliroq dizaynni ochish uchun obuna bo\'ling.' : `Tugashiga ${left} kun · ${new Date(u.sub.end).toLocaleDateString('uz-UZ')}`}</div>
    <h3 style="margin-top:16px;font-size:1rem">Tarifingizda ochiq</h3>${limitsHTML(p)}
    <div class="stack"><a class="btn" href="#/plans" data-act="close-panel">💎 Tariflar</a>
      <button class="btn ghost" data-act="cert">🎓 Sertifikat</button>
      <div class="field"><label for="trs">Yo'nalish</label><select id="trs">${Object.entries(TRACKS).map(([k, t]) => `<option value="${k}" ${k === u.track ? 'selected' : ''}>${t.icon} ${t.name}${u.tests[k] ? ' · ' + u.tests[k].level : ''}</option>`).join('')}</select></div>
      <button class="btn ghost" data-act="a11y">♿ Qulaylik sozlamalari</button></div>
    <h3 style="margin-top:22px">🏅 Yutuqlar</h3><div class="badges">${BADGES.map(b => `<div class="bdg ${u.badges[b[1]] ? '' : 'off'}"><b>${b[0]}</b>${b[1]}</div>`).join('')}</div>
    ${(u.payments || []).length ? `<h3 style="margin-top:22px">🧾 To'lovlar</h3>${u.payments.slice(0, 5).map(x => `<div class="note" style="margin-bottom:8px">${new Date(x.at).toLocaleDateString('uz-UZ')} · ${PLAN_NAME[x.plan]} · ${money(x.amount)} so'm · ${METHODS[x.method][1]}</div>`).join('')}` : ''}
    <h3 style="margin-top:22px">🧪 Demo asboblari</h3>
    <div class="stack"><button class="btn ghost sm" data-act="demo-expire" ${p === 'free' ? 'disabled' : ''}>⏱ Obunani 8 soniyada tugatish</button>
      <button class="btn ghost sm" data-act="demo-reset">♻ Free tarifga qaytarish</button>
      <button class="btn ghost sm" data-act="logout">🚪 Chiqish</button></div></aside>`;
  $('#trs').onchange = e => switchTrack(e.target.value);
}
function setTest(u, t, score) { const lv = levelOf(t, score), old = (u.tests[t] || {}).level; u.tests[t] = { score, level: lv }; if (old && old !== lv) delete u.prog[t]; return lv; }
function switchTrack(t) {
  const u = me(); closePanel();
  if (u.guest) { u.track = t; LS.set('ilb_gtrack', t); applyTheme(); renderMe(); route(); return; }
  if (t === 'it' && !u.tests.it) u.tests.it = { score: 0, level: 'M1' };
  if (u.tests[t]) { u.track = t; saveUsers(); applyTheme(); renderMe(); route(); return; }
  const d = modal('<div id="tb2"></div>');
  testUI($('#tb2', d), t, (score, tot) => {
    const lv = setTest(u, t, score); u.track = t; saveUsers(); closeModal(); applyTheme(); route();
    toast(`${TRACKS[t].name}: ${score}/${tot} — daraja: ${lv}`);
  });
}

/* ---- Footer ---- */
function renderFooter() {
  $('#footer').innerHTML = `<div class="wrap"><div style="display:flex;justify-content:space-between;gap:30px;flex-wrap:wrap">
    <div style="max-width:380px"><div class="brand" style="margin-bottom:12px"><span class="logo img" aria-hidden="true"><img class="logo-img" src="img/logo.png" alt="" width="54" height="54"></span><span class="brand-t"><b>Inclusive Learning Book</b><small>Education Without Barriers</small></span></div>
      <p style="color:var(--muted)">Nogironligi bor va imkoniyati cheklangan insonlar uchun ingliz tili, rus tili va IT bo'yicha to'siqsiz onlayn ta'lim.</p></div>
    <div><h4>Sahifalar</h4><div class="foot-links" style="flex-direction:column;gap:2px">${Object.entries(ROUTES).map(([k, [n]]) => `<a href="#/${k}">${n}</a>`).join('')}</div></div>
    <div><h4>Loyiha</h4><div class="foot-links" style="flex-direction:column;gap:2px"><button data-act="team">👥 Loyiha yaratuvchilari</button><button data-act="a11y">♿ Qulaylik</button><button data-act="search">🔍 Qidiruv</button><button data-act="bot">🤖 Yordamchi</button></div></div>
    <div><h4>Aloqa</h4><p style="color:var(--muted);line-height:2">✈️ ${esc(CONTACT.telegram||'')}<br>✉️ ${esc(CONTACT.email)}<br>📞 <a href="tel:${esc(CONTACT.phone)}" style="color:inherit">${esc(CONTACT.phone)}</a></p></div></div>
    <div class="foot-b"><div>© ${new Date().getFullYear()} Inclusive Learning Book. Barcha huquqlar himoyalangan.</div><div><a href="privacy.html">Maxfiylik siyosati</a> · <a href="terms.html">Foydalanish shartlari</a></div></div></div>`;
}
function openTeam() {
  modal(`<div class="dlg-h"><div><span class="eyebrow">Jamoa</span><h2 style="margin:0">Loyiha <span class="grad-t">yaratuvchilari</span></h2></div><button class="x" data-act="close" aria-label="Yopish">✕</button></div>
    <p class="lead" style="font-size:1rem">ILB — qulaylik va texnologiyani birlashtirgan, ta'limni hamma uchun ochishni maqsad qilgan jamoa.</p>
    <div class="grid g2">${TEAM.map(m => `<div class="card team"><div class="av" aria-hidden="true">${m.emoji}</div><h4>${esc(m.name)}</h4><small>${esc(m.role)}</small><p>${esc(m.bio)}</p></div>`).join('')}</div>`);
}

/* ---- Ovozli buyruqlar ---- */
/* =====================================================================
   v2 QO'SHIMCHA FUNKSIYALAR: XP/yutuqlar, Mashq markazi, qidiruv,
   yordamchi, sertifikat, saralash, dizayn namunasi
   ===================================================================== */
const XPM = { free: 1, monthly: 1.5, yearly: 2 };
const lvlOf = xp => Math.floor(Math.sqrt(xp / 60)) + 1;
const sumArr = o => Object.values(o || {}).reduce((a, x) => a + (Array.isArray(x) ? x.filter(Boolean).length : 0), 0);
function ux(u) { u.xp ||= 0; u.streak ||= { last: '', count: 0 }; u.badges ||= {}; u.favs ||= {}; u.notes ||= {}; u.reads ||= {}; u.flags ||= {}; u.films ||= {}; u.watched ||= {}; u.prog ||= {}; u.payments ||= []; u.tests ||= {}; }
function isDayDone(u, tr, n) { const p = (u.prog && u.prog[tr]) || {}, d = (p.done || {})[n] || []; return d.length === 3 && d.every(Boolean) && ((p.hw || {})[n] || {}).status === 'checked'; }
const doneCount = (u, tr) => Array.from({ length: myPlan(u, tr).length }, (_, i) => isDayDone(u, tr, i + 1)).filter(Boolean).length;
const favSet = (tr, k) => { const u = me(); return ((u.favs[tr] ||= { l: [], b: [], f: [] }))[k] ||= []; };
const isFav = (k, i, tr = track()) => !!favSet(tr, k)[i];
function toggleFav(k, i) { const a = favSet(track(), k); a[i] = !a[i]; saveUsers(); checkBadges(); return a[i]; }
const BADGES = [
  ['🌱', 'Boshlovchi', u => true],
  ['🎬', 'Tomoshabin', u => sumArr(u.watched) >= 5],
  ['📚', 'Kitobxon', u => sumArr(u.reads) >= 3],
  ['✅', 'Intizomli', u => Object.keys(u.prog).reduce((a, tr) => a + doneCount(u, tr), 0) >= 3],
  ['🧠', 'Xotira ustasi', u => !!u.flags.mem],
  ['🔥', 'Faol', u => u.xp >= 300],
  ['❤️', 'Saralovchi', u => Object.values(u.favs).reduce((a, f) => a + f.l.filter(Boolean).length + f.b.filter(Boolean).length, 0) >= 3],
  ['👑', "Premium a'zo", u => planOf(u) !== 'free']
];
function checkBadges() {
  const u = me(); if (!u || u.guest) return; ux(u);
  BADGES.forEach(b => { if (!u.badges[b[1]] && b[2](u)) { u.badges[b[1]] = Date.now(); if (b[1] !== 'Boshlovchi') toast(`🏅 Yangi yutuq: ${b[0]} ${b[1]}!`); } });
  saveUsers(); renderChip();
}
function award(n) {
  const u = me(); if (!u || u.guest) return; ux(u);
  const m = XPM[plan()], x = Math.round(n * m), before = lvlOf(u.xp); u.xp += x; saveUsers();
  toast(`+${x} XP${m > 1 ? ' (×' + m + ')' : ''}`);
  if (lvlOf(u.xp) > before) { toast(`⭐ Yangi daraja: ${lvlOf(u.xp)}!`); confetti(); }
  checkBadges();
}
function touchStreak(u) {
  const day = d => d.toISOString().slice(0, 10), t = day(new Date()), y = day(new Date(Date.now() - DAY));
  if (u.streak.last === t) return; u.streak.count = u.streak.last === y ? u.streak.count + 1 : 1; u.streak.last = t; saveUsers();
}

/* ---- 7. MASHQ MARKAZI ---- */
VIEWS.practice = () => {
  const tr = track(), u = me(), p = plan(), lim = Math.min(VOCAB[tr].length, LIM('words')), lv = lvlOf(u.xp), nx = 60 * lv * lv, pv = 60 * (lv - 1) * (lv - 1);
  return `<div class="phead"><div class="wrap"><div><span class="eyebrow">Mashq markazi</span><h1 class="h2">🧠 O'ynab <span class="grad-t">o'rganing</span> · ${T().name}</h1>
    </div>${trackTabs()}</div></div>
  <section class="blk" style="padding-top:26px"><div class="wrap lab">
    ${gamesHub()}
    <div class="card rv z"><h3>🔤 Lug'at kartalari <span class="chip">${lim} so'z</span></h3><div id="fcBox"></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;align-items:center"><button class="btn sm ghost" data-act="fc-prev" aria-label="Oldingi">←</button><b id="fcN"></b><button class="btn sm ghost" data-act="fc-next" aria-label="Keyingi">→</button><button class="btn sm ghost" data-act="fc-say" aria-label="Eshitish">🔊</button><button class="btn sm ghost" data-act="fc-shuf" aria-label="Aralashtirish">🔀</button><button class="btn sm" data-act="fc-know">✔ Bilaman (+3 XP)</button></div>
      ${lim < VOCAB[tr].length ? `<p class="note" style="margin-top:12px">🔒 Qolgan ${VOCAB[tr].length - lim} ta so'z obunachilar uchun.</p>` : ''}</div>
    <div class="card pomo rv z"><h3>⏱ Diqqat taymeri</h3><div class="t" id="pt">25:00</div><div style="display:flex;gap:10px;justify-content:center"><button class="btn" id="pgo" data-act="pomo-go">▶ Boshlash</button><button class="btn ghost" data-act="pomo-reset" aria-label="Qayta o'rnatish">↺</button></div>
      </div>
    <div class="card rv z d1"><h3>🏆 Yutuqlarim</h3><div style="display:flex;justify-content:space-between;font-weight:800"><span>⭐ ${lv}-daraja</span><span>${u.xp} XP</span></div>
      <div class="xpbar" style="margin:8px 0 16px"><i style="width:${Math.min(100, (u.xp - pv) / (nx - pv) * 100)}%"></i></div>
      <div class="badges">${BADGES.map(b => `<div class="bdg ${u.badges[b[1]] ? '' : 'off'}"><b>${b[0]}</b>${b[1]}</div>`).join('')}</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><button class="btn sm ghost" data-act="retest">📝 Daraja testini qayta topshirish</button><button class="btn sm ghost" data-act="cert">🎓 Sertifikat</button></div></div>
  </div></section>`;
};
let fc = { i: 0, flip: false, order: [] };
function fcInit() { const tr = track(), lim = Math.min(VOCAB[tr].length, LIM('words')); fc = { i: 0, flip: false, order: Array.from({ length: lim }, (_, k) => k) }; drawFc(); }
const fcCur = () => VOCAB[track()][fc.order[fc.i]];
function drawFc() { const [a, b] = fcCur(); $('#fcBox').innerHTML = `<button class="fc" data-act="fc-flip" aria-label="Kartani aylantirish: ${esc(a)}"><div><span class="f">${esc(a)}</span><span class="b">${esc(b)}</span></div></button>`; $('#fcN').textContent = `${fc.i + 1}/${fc.order.length}`; }
let mg = null;
function startMem() {
  const pick = VOCAB[track()].slice().sort(() => Math.random() - .5).slice(0, 6);
  const cards = pick.flatMap((p, id) => [{ id, t: p[0] }, { id, t: p[1] }]).sort(() => Math.random() - .5);
  mg = { cards, open: [], ok: new Set(), moves: 0, lock: false, t0: Date.now() };
  $('#memBox').innerHTML = `<div class="mem">${cards.map((c, i) => `<button class="mc" data-act="mem" data-i="${i}" aria-label="Karta ${i + 1}"><div><span class="f">?</span><span class="b">${esc(c.t)}</span></div></button>`).join('')}</div>`;
  $('#memInfo').textContent = 'Yurishlar: 0';
}
function memPick(i) {
  if (!mg || mg.lock || mg.ok.has(i) || mg.open.includes(i)) return;
  const els = $$('.mc'); mg.open.push(i); els[i].classList.add('on');
  if (mg.open.length < 2) return;
  mg.moves++; $('#memInfo').textContent = 'Yurishlar: ' + mg.moves;
  const [a, b] = mg.open;
  if (mg.cards[a].id === mg.cards[b].id) {
    mg.ok.add(a); mg.ok.add(b); els[a].classList.add('ok'); els[b].classList.add('ok'); mg.open = [];
    if (mg.ok.size === mg.cards.length) { toast(`🎉 G'alaba! ${mg.moves} yurish, ${Math.round((Date.now() - mg.t0) / 1000)} soniya`); me().flags.mem = true; saveUsers(); award(40); confetti(); }
  } else { mg.lock = true; setTimeout(() => { els[a].classList.remove('on'); els[b].classList.remove('on'); if (mg) { mg.open = []; mg.lock = false; } }, 800); }
}
let pomo = { left: 1500, run: false, id: 0 };
function pomoDraw() { const t = $('#pt'); if (t) t.textContent = String(Math.floor(pomo.left / 60)).padStart(2, '0') + ':' + String(pomo.left % 60).padStart(2, '0'); const b = $('#pgo'); if (b) b.textContent = pomo.run ? '⏸ Pauza' : '▶ Boshlash'; }
function pomoGo() {
  if (pomo.run) { clearInterval(pomo.id); pomo.run = false; }
  else { pomo.run = true; pomo.id = setInterval(() => { pomo.left--; if (pomo.left <= 0) { clearInterval(pomo.id); pomo.run = false; pomo.left = 1500; toast('⏱ Ajoyib! 25 daqiqa tugadi. Dam oling 🌿'); award(20); } pomoDraw(); }, 1000); }
  pomoDraw();
}

/* =====================================================================
   v3: Hero sahna, FAQ animatsiyasi, kitob muqovalari, yon panellar
   ===================================================================== */
const IC = {
  play: '<polygon points="6 4 20 12 6 20 6 4"/>',
  book: '<path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M4 17a3 3 0 0 1 3-3h12"/>',
  film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 10h4M3 14h4M17 10h4M17 14h4"/>',
  word: '<path d="M3 18 8 6l5 12M5 14h6M15 10c1-1 5-1 5 2s-5 1-5 4 4 3 5 2"/>',
  page: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
  mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  sound: '<path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>'
};
const svgI = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;

/* ---- Hero sahna: yo'nalishga mos jonli "dars oynasi" ---- */
const STAGE = {
  words: {
    en: ['Hello', 'Grammar', 'Speaking', 'IELTS', 'Listening', 'Vocabulary', 'Writing', 'Fluent'],
    ru: ['Привет', 'Грамматика', 'Речь', 'Падежи', 'Слушание', 'Словарь', 'Письмо', 'Свободно'],
    it: ['Python', 'HTML', 'CSS', 'JavaScript', 'Git', 'SQL', 'Flask', 'AI']
  },
  lines: {
    en: [['Hello! Nice to meet you.', "Salom! Tanishganimdan xursandman."], ['I can learn anything.', "Men hamma narsani o'rgana olaman."], ['Dreams have no limits.', "Orzularning chegarasi yo'q."], ['Every day I get better.', "Har kuni yaxshilanib boraman."]],
    ru: [['Привет! Рад познакомиться.', 'Salom! Tanishganimdan xursandman.'], ['Я могу всё выучить.', "Men hamma narsani o'rgana olaman."], ['У мечты нет границ.', "Orzuning chegarasi yo'q."], ['Каждый день — шаг вперёд.', "Har kun — bir qadam oldinga."]],
    it: [['print("Hello, world!")', 'Natija: Hello, world!'], ['skill = "growing"', "# ko'nikma o'sib bormoqda"], ['while True: learn()', "# to'xtamaydigan o'qish"], ['future = "bright"', '# kelajak porloq']]
  },
  title: { en: 'English · jonli dars', ru: 'Русский · jonli dars', it: 'Python · jonli dars' },
  chips: { en: ['A1 → C1', '+1% har kuni'], ru: ['A1 → C1', '+1% har kuni'], it: ['Junior → Middle', '+1 loyiha'] }
};
function stageHTML(tr) {
  const W = STAGE.words[tr], ch = STAGE.chips[tr];
  const orb = W.map((w, i) => `<div class="o" style="--a:${i * 360 / W.length}"><span>${esc(w)}</span></div>`).join('');
  const dots = Array.from({ length: 16 }, (_, i) => `<div class="o" style="--a:${i * 360 / 16 + 8}"><span></span></div>`).join('');
  const bars = Array.from({ length: 30 }, (_, i) => `<i style="--d:${(Math.sin(i * 1.7) + 1.15).toFixed(2)}"></i>`).join('');
  const cells = [0, 1, 2, 3].map(c => `<span class="cell">${[0, 1, 2, 3, 4, 5].map(k => `<i style="--k:${(k + c * 2) % 6}"></i>`).join('')}</span>`).join('');
  const stars = Array.from({ length: 16 }, (_, i) => `<i style="left:${(i * 53 + 7) % 96}%;top:${(i * 37 + 11) % 94}%;animation-delay:${-(i % 7) * .4}s"></i>`).join('');
  return `<div class="stage" aria-hidden="true"><div class="st-blob"></div><div class="st-halo st-y"></div>
    <div class="orbit">${orb}</div><div class="orbit r2 st-m">${dots}</div><div class="st-stars st-y">${stars}</div>
    <svg class="st-crown st-y" viewBox="0 0 64 40"><defs><linearGradient id="crg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset="1" stop-color="#e0a21a"/></linearGradient></defs><path d="M4 34 8 10l14 14L32 4l10 20 14-14 4 24z" fill="url(#crg)"/><rect x="4" y="34" width="56" height="4" rx="2" fill="#e0a21a"/></svg>
    <div class="st-panel"><div class="st-bar"><i></i><i></i><i></i><b>${STAGE.title[tr]}<span class="st-y"> · PREMIUM</span></b></div>
      <div class="st-body"><div class="st-l1 ${tr === 'it' ? 'code' : ''}" id="stL1"></div><div class="st-l2" id="stL2"></div>
        <div class="st-wave">${bars}</div>
        <div class="st-cap"><b>CC</b><span id="stC"></span></div>
        <div class="st-row"><div class="st-br">${cells}</div><div class="st-pr"><i></i></div></div>
        <div class="st-pills"><span>Ovoz</span><span>Subtitr</span><span>Brayl</span><span class="soon">Imo-ishora</span></div></div></div>
    <div class="st-chip c1">${ch[0]}</div><div class="st-chip c2">${ch[1]}</div></div>`;
}
function stageLoop() {
  const l1 = $('#stL1'), l2 = $('#stL2'), cap = $('#stC'); if (!l1) return;
  const L = STAGE.lines[track()]; let k = 0;
  if (motionOff()) { l1.textContent = L[0][0]; l2.textContent = L[0][1]; cap.textContent = L[0][1]; return; }
  const typeTo = (els, text, sp, cb) => { let i = 0; const step = () => { i++; els.forEach(e => e.textContent = text.slice(0, i)); if (i < text.length) timers.push(setTimeout(step, sp)); else cb && cb(); }; step(); };
  const cycle = () => {
    const [a, b] = L[k++ % L.length]; l1.textContent = ''; l2.textContent = ''; cap.textContent = '';
    typeTo([l1], a, 50, () => typeTo([l2, cap], b, 24, () => timers.push(setTimeout(cycle, 2600))));
  };
  cycle();
}

/* ---- FAQ: jonli ochilish ---- */
function bindFaq() {
  const all = $$('.faq details');
  const open = d => {
    const c = $('.fa', d); d.open = true; d.classList.add('show');
    if (!motionOff()) { const h = c.offsetHeight; c.animate([{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)' }); const r = $('summary', d).getBoundingClientRect(); for (let i = 0; i < 5; i++) spark(r.right - 30 + Math.random() * 10, r.top + 22); }
  };
  const close = d => {
    const c = $('.fa', d); d.classList.remove('show');
    if (motionOff()) { d.open = false; return; }
    const h = c.offsetHeight; c.animate([{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 300, easing: 'ease-in' }).onfinish = () => { d.open = false; };
  };
  all.forEach(d => $('summary', d).addEventListener('click', e => { e.preventDefault(); if (d.open && d.classList.contains('show')) close(d); else { all.forEach(o => o !== d && o.open && o.classList.contains('show') && close(o)); open(d); } }));
}

/* ---- Kitob muqovasi: har kitobga o'ziga xon geometrik naqsh ---- */
function coverArt(i) {
  const k = i % 8, s = (i * 37) % 60, W = '#fff';
  const g = {
    0: `<g fill="none" stroke="${W}" stroke-opacity=".6" stroke-width="2">${[16, 30, 44, 58, 72, 86].map(r => `<circle cx="${130 + s % 30}" cy="40" r="${r}"/>`).join('')}</g>`,
    1: `<g stroke="${W}" stroke-opacity=".5" stroke-width="7">${Array.from({ length: 12 }, (_, j) => `<line x1="${j * 24 - 30}" y1="130" x2="${j * 24 + 50}" y2="-10"/>`).join('')}</g>`,
    2: `<g fill="${W}">${Array.from({ length: 60 }, (_, j) => `<circle cx="${(j % 12) * 18 + 14}" cy="${Math.floor(j / 12) * 20 + 14}" r="${(j * 7 + s) % 5 === 0 ? 5 : 2.2}" fill-opacity="${(j * 13 + s) % 3 ? .35 : .8}"/>`).join('')}</g>`,
    3: `<g fill="none" stroke="${W}" stroke-opacity=".6" stroke-width="2.5">${[0, 1, 2, 3, 4].map(j => `<path d="M-10 ${30 + j * 16} Q 30 ${10 + j * 16 + s % 12} 70 ${30 + j * 16} T 150 ${30 + j * 16} T 230 ${30 + j * 16}"/>`).join('')}</g>`,
    4: `<g fill="${W}">${Array.from({ length: 24 }, (_, j) => { const x = (j % 8) * 28 - 6, y = Math.floor(j / 8) * 34; return `<path d="M${x} ${y + 30} l14 -26 l14 26z" fill-opacity="${(j * 5 + s) % 3 === 0 ? .7 : .22}"/>`; }).join('')}</g>`,
    5: `<g fill="none" stroke="${W}" stroke-opacity=".62" stroke-width="3">${[22, 40, 58, 76].map(r => `<path d="M0 ${r + 20} A${r} ${r} 0 0 1 ${r} 20"/><path d="M200 ${100 - r} A${r} ${r} 0 0 0 ${200 - r} 100"/>`).join('')}</g>`,
    6: `<g fill="${W}">${Array.from({ length: 11 }, (_, j) => `<rect x="${j * 18 + 6}" y="${100 - (j * 9 + (s % 20) + 8)}" width="11" height="${j * 9 + (s % 20) + 8}" rx="2" fill-opacity="${.25 + j * .05}"/>`).join('')}</g>`,
    7: `<g stroke="${W}" stroke-opacity=".6" stroke-width="3" stroke-linecap="round">${Array.from({ length: 28 }, (_, j) => { const x = (j % 7) * 30 + 14, y = Math.floor(j / 7) * 26 + 14; return `<path d="M${x - 6} ${y}h12M${x} ${y - 6}v12" stroke-opacity="${(j * 3 + s) % 4 ? .35 : .85}"/>`; }).join('')}</g>`
  };
  return `<svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g[k]}</svg>`;
}

/* ---- Yon panellar (keng ekranlar uchun) ---- */
let railTrack = '';
function ringSVG(pct, id) {
  const c = 2 * Math.PI * 30;
  return `<svg class="rg" viewBox="0 0 74 74" aria-hidden="true"><defs><linearGradient id="${id}"><stop offset="0" style="stop-color:var(--a)"/><stop offset="1" style="stop-color:var(--b)"/></linearGradient></defs><circle cx="37" cy="37" r="30" fill="none" stroke="var(--line)" stroke-width="8"/><circle cx="37" cy="37" r="30" fill="none" stroke="url(#${id})" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(c * Math.min(1, pct)).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 37 37)" style="transition:stroke-dasharray 1s"/></svg>`;
}
function renderRails() {
  const u = me(); if (!u) return; ux(u);
  const tr = u.track, V = VOCAB[tr], lv = lvlOf(u.xp), nx = 60 * lv * lv, pv = 60 * (lv - 1) * (lv - 1);
  const cd = curDay(u, tr), td = ((progOf(u, tr).done[cd]) || []).filter(Boolean).length;
  if (railTrack !== tr) {
    railTrack = tr;
    $('#railL').innerHTML = `<div class="rl-h"><i></i>LUG'AT OQIMI · ${esc(TRACKS[tr].short.toUpperCase())}</div>
      <div class="tick"><div class="tk">${[...V, ...V].map(v => `<div class="tw"><b>${esc(v[0])}</b><span>${esc(v[1])}</span></div>`).join('')}</div></div>
      <div class="rl-f">Har kuni 10 ta yangi so'z — bir yilda 3650 ta!</div>`;
  }
  if (u.guest) { $('#railR').innerHTML = `<div class="rl-h" style="justify-content:flex-end">MEHMON<i></i></div><div class="rc"><div><div class="n" style="font-size:1rem">Progressni saqlang</div><small>Ro'yxatdan o'ting — XP, ketma-ketlik va yutuqlar yoziladi.</small><br><button class="btn sm" data-act="auth-new" style="margin-top:8px">Ro'yxatdan o'tish</button></div></div><div class="rc"><div class="qt">${QUOTES.slice(0, 3).map(q => `<span>“${esc(q[0])}”</span>`).join('')}</div></div>`; return; }
  $('#railR').innerHTML = `<div class="rl-h" style="justify-content:flex-end">SIZNING KUNINGIZ<i></i></div>
    <div class="rc">${ringSVG(u.streak.count / 7, 'r1')}<div><div class="n">${u.streak.count}</div><small>kunlik ketma-ketlik</small></div></div>
    <div class="rc">${ringSVG((u.xp - pv) / (nx - pv), 'r2')}<div><div class="n">${lv}-daraja</div><small>${u.xp} XP</small></div></div>
    <div class="rc">${ringSVG(td / 3, 'r3')}<div><div class="n">${td}/3</div><small>bugungi vazifalar</small></div></div>
    <div class="rc"><div class="qt">${QUOTES.slice(0, 3).map(q => `<span>“${esc(q[0])}”</span>`).join('')}</div></div>`;
}

/* ---- Qidiruv (Ctrl+K) — v3 ---- */
const TYPE_L = { lesson: 'Dars', book: 'Kitob', film: 'Film', word: "So'z", page: 'Sahifa' };
const SUGG = { en: ['Present Simple', 'Dickens', 'IELTS', 'dream', 'Sherlock'], ru: ['Падежи', 'Достоевский', 'Чехов', 'Пушкин', 'мечта'], it: ['Python', 'Git', 'Flask', 'Clean Code', 'Algorithm'] };
function searchIndex() {
  const tr = track(), out = [];
  myPlan(me(), tr).forEach(d => out.push({ t: 'lesson', l: d.title, s: d.block + ' · ' + d.n + '-kun', go: () => d.n > LIM('days') ? paywall(null, 'lessons', d.n - 1) : d.n > curDay(me(), tr) ? toast('Bu dars hali ochilmagan.', true) : openLesson(d.n - 1) }));
  BOOKS[tr].forEach((b, i) => out.push({ t: 'book', l: b[0], s: b[1], go: () => lockedFree(i, 'books') ? paywall() : openBook(i) }));
  FILMS[tr].forEach(f => out.push({ t: 'film', l: f[0], s: 'Film · ' + f[1], go: () => location.hash = '#/films' }));
  VOCAB[tr].forEach(v => out.push({ t: 'word', l: v[0], s: v[1], go: () => speak(v[0], speakLang()) }));
  Object.entries(ROUTES).forEach(([k, [n]]) => out.push({ t: 'page', l: n, s: 'Sahifaga o\'tish', go: () => location.hash = '#/' + k }));
  return out;
}
const hl = (text, q) => { const i = q ? text.toLowerCase().indexOf(q) : -1; return i < 0 ? esc(text) : esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length)); };
function openSearch(q0) {
  const idx = searchIndex(); let cur = [], f = 'all', act = 0, q = '';
  const d = modal(`<div class="sh-h"><div class="sh-ico">${svgI('search')}</div><div><h2>Qidiruv</h2><small>Darslar, kitoblar, filmlar, so'zlar — hammasi bir joyda</small></div><button class="x" style="margin-left:auto" data-act="close" aria-label="Yopish">${svgI('close')}</button></div>
    <div class="sbox">${svgI('search')}<input id="sq" type="text" placeholder="Nima izlayapsiz?" autocomplete="off" aria-label="Qidiruv"><button class="clr" id="sclr" aria-label="Tozalash">${svgI('close')}</button></div>
    <div class="sfl" id="sfl" role="tablist"></div><div class="sres" id="sres" role="listbox"></div>
    <div class="skbd"><span><kbd>↑</kbd> <kbd>↓</kbd> tanlash</span><span><kbd>Enter</kbd> ochish</span><span><kbd>Esc</kbd> yopish</span></div>`, 'srch');
  const match = x => !q || (x.l + ' ' + x.s).toLowerCase().includes(q);
  const draw = () => {
    const pool = idx.filter(match), cnt = k => k === 'all' ? pool.length : pool.filter(x => x.t === k).length;
    $('#sfl', d).innerHTML = ['all', 'lesson', 'book', 'film', 'word', 'page'].map(k => `<button class="${f === k ? 'on' : ''}" data-f="${k}">${k === 'all' ? 'Hammasi' : TYPE_L[k] + 'lar'.replace('Sahifalar', 'lar')}<b>${cnt(k)}</b></button>`).join('');
    cur = (f === 'all' ? pool : pool.filter(x => x.t === f)).slice(0, 40); if (!q) cur = (f === 'all' ? idx.filter(x => x.t === 'page') : cur);
    act = Math.min(act, Math.max(0, cur.length - 1));
    $('#sres', d).innerHTML = cur.length ? cur.map((x, i) => `<button class="res2 ${i === act ? 'act' : ''}" data-i="${i}" style="--i:${Math.min(i, 12)}" role="option"><span class="rt t-${x.t}">${svgI({ lesson: 'play', book: 'book', film: 'film', word: 'word', page: 'page' }[x.t])}</span><span class="tx"><b>${hl(x.l, q)}</b><small>${hl(x.s, q)}</small></span><span class="ty">${TYPE_L[x.t]}</span><span class="go">${svgI('page')}</span></button>`).join('')
      : `<div class="sempty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round">${IC.search}</svg><h3>“${esc(q)}” topilmadi</h3><p style="color:var(--muted)">Boshqa so'z bilan urinib ko'ring yoki quyidagilardan birini tanlang:</p><div class="stags">${SUGG[track()].map(t => `<button data-s="${esc(t)}">${esc(t)}</button>`).join('')}</div></div>`;
    $$('.res2', d).forEach(b => { b.onclick = () => { const x = cur[+b.dataset.i]; closeModal(); x.go(); }; b.onmouseenter = () => { act = +b.dataset.i; $$('.res2', d).forEach((r, k) => r.classList.toggle('act', k === act)); }; });
    $$('[data-f]', d).forEach(b => b.onclick = () => { f = b.dataset.f; act = 0; draw(); });
    $$('[data-s]', d).forEach(b => b.onclick = () => { $('#sq', d).value = b.dataset.s; q = b.dataset.s.toLowerCase(); $('#sclr', d).style.display = 'block'; draw(); });
  };
  const input = $('#sq', d);
  input.oninput = () => { q = input.value.trim().toLowerCase(); act = 0; $('#sclr', d).style.display = q ? 'block' : 'none'; draw(); };
  $('#sclr', d).onclick = () => { input.value = ''; q = ''; $('#sclr', d).style.display = 'none'; input.focus(); draw(); };
  input.onkeydown = e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); act = (act + (e.key === 'ArrowDown' ? 1 : -1) + cur.length) % Math.max(1, cur.length); $$('.res2', d).forEach((r, k) => r.classList.toggle('act', k === act)); const a = $$('.res2', d)[act]; a && a.scrollIntoView({ block: 'nearest' }); }
    if (e.key === 'Enter' && cur[act]) { e.preventDefault(); const x = cur[act]; closeModal(); x.go(); }
  };
  if (typeof q0 === 'string' && q0) { input.value = q0; q = q0.toLowerCase(); $('#sclr', d).style.display = 'block'; }
  input.focus(); draw();
}
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (me()) openSearch(); } });

/* =====================================================================
   ILBO — jonli yordamchi (qoidalar + shaxsiy ma'lumotlar asosida, demo)
   ===================================================================== */
let _bid = 0;
function botAvatar() {
  const id = 'bg' + (++_bid);
  return `<svg class="bav" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--a)"/><stop offset="1" style="stop-color:var(--b)"/></linearGradient></defs>
    <line x1="32" y1="7" x2="32" y2="15" stroke="url(#${id})" stroke-width="3" stroke-linecap="round"/><circle class="ant" cx="32" cy="6" r="4"/>
    <circle class="ear" cx="8" cy="34" r="5" fill="url(#${id})"/><circle class="ear" cx="56" cy="34" r="5" fill="url(#${id})"/>
    <rect x="9" y="15" width="46" height="38" rx="15" fill="url(#${id})"/><rect x="14" y="21" width="36" height="26" rx="11" fill="#0d1535"/>
    <ellipse class="eye" cx="25" cy="32" rx="3.6" ry="4.6"/><ellipse class="eye" cx="39" cy="32" rx="3.6" ry="4.6"/>
    <path class="mouth" d="M26 40 q6 5 12 0" stroke-width="2.6" stroke-linecap="round"/></svg>`;
}
const botS = { quiz: null, last: '', log: '', busy: false, n: 0 };
const rnd = a => a[Math.random() * a.length | 0];
const nrm = s => s.toLowerCase().replace(/[ʻʼ’‘`´]/g, "'").replace(/[^\p{L}\p{N}'\s]/gu, ' ').replace(/\s+/g, ' ').trim();
const hasW = (s, ...w) => w.some(x => s.includes(x));
function startQuiz() {
  const tr = track(), V = VOCAB[tr], it = rnd(V), others = V.filter(v => v[1] !== it[1]).sort(() => Math.random() - .5).slice(0, 2);
  const opts = [it[1], ...others.map(o => o[1])].sort(() => Math.random() - .5);
  botS.quiz = { ans: it[1], opts }; botS.last = 'quiz';
  return { t: [`Mini viktorina! 🎯 «${it[0]}» — bu nima degani?`], a: [], c: opts, say: it[0] };
}
function botBrain(raw) {
  const s = nrm(raw), u = me(), tr = u.track, p = plan(), name = u.name.split(' ')[0], TT = T();
  const cd = curDay(u, tr), pg = progOf(u, tr), todo = (pg.done[cd] || []).filter(Boolean).length, hw = pg.hw[cd], dp = dayPlan(tr, cd), lv = lvlOf(u.xp), dn = doneCount(u, tr);
  const A = (l, go) => ({ l, go }), nav = h => () => { closeModal(); location.hash = '#/' + h; };
  const R = (t, a = [], c = []) => ({ t: Array.isArray(t) ? t : [t], a, c });
  const mainChips = ['Bugun nima qilay?', 'Mening holatim', 'Viktorina', 'Tariflar'];
  if (botS.quiz) {
    const q = botS.quiz; botS.quiz = null;
    const ok = s === nrm(q.ans) || (/^[abc]$/.test(s) && q.opts[s.charCodeAt(0) - 97] === q.ans);
    if (ok) { award(5); return R(rnd([`To'g'ri! 🎉 Zo'r ketyapsiz, ${name}. +5 XP`, `Barakalla! Aynan shu. +5 XP 👏`, `Mukammal! 🔥 Yana bittasini sinaymizmi?`]), [], ['Yana savol', 'Mening holatim', 'Yetarli']); }
    if (/^(yetarli|bas|stop|kerak emas|boshqa)/.test(s)) return R("Xo'p, to'xtadik. Istasangiz keyinroq yana o'ynaymiz 😊", [], mainChips);
    return R(`Deyarli! To'g'ri javob: «${q.ans}». Xafa bo'lmang — xatolar orqali o'rganiladi 💪`, [], ['Yana savol', 'Yetarli']);
  }
  if (/^(yana|yana bitta|keyingisi|davom)\b/.test(s) && botS.last === 'quiz') return startQuiz();
  const hr = new Date().getHours(), part = hr < 5 ? 'Xayrli tun' : hr < 11 ? 'Xayrli tong' : hr < 17 ? 'Xayrli kun' : hr < 22 ? 'Xayrli kech' : 'Xayrli tun';
  if (/^(salom|assalom|hi\b|hello|hey|привет|xayrli|alik|qalay)/.test(s)) return R([`${part}, ${name}! 👋 Men Friday — ILB yordamchisiman.`, u.streak.count > 1 ? `${u.streak.count} kundan beri har kuni kiryapsiz — ajoyib! Bugun nimadan boshlaymiz?` : 'Bugun nimadan boshlaymiz?'], [], mainChips);
  if (hasW(s, 'qalaysan', 'qalaysiz', 'ahvol', 'holing', 'yaxshimisan', 'nima gap', 'kayfiyat')) return R([rnd(['Zo\'rman, rahmat! 😄 Sizni ko\'rib yanada yaxshi bo\'ldim.', 'Ajoyib! Batareyam to\'la, javoblarga tayyorman ⚡']), `O'zingiz qandaysiz, ${name}? O'qish kayfiyati bormi?`], [], ['Zo\'rman', 'Charchadim', 'Bugun nima qilay?']);
  if (hasW(s, 'zo\'rman', 'yaxshiman', 'a\'lo')) return R(['Ana xolos! 🚀 Shu kayfiyatda bugungi darsni boshlaymizmi?'], [A('Bugungi darslar', nav('today'))], ['Viktorina', 'Mening holatim']);
  if (hasW(s, 'kimsan', 'isming', 'ismingiz', 'sen kim', 'botmisan', 'robot', 'ilbo', 'friday')) return R(["Men Friday — ILB platformasining ovozli yordamchisiman 🤖. Sizga darslar, kitoblar, tariflar bo'yicha yo'l ko'rsataman, so'z tarjima qilaman va viktorina o'tkazaman.", "Hozircha qoidalar asosida ishlayman; kelajakda to'liq AI bilan yanada aqlli bo'laman."], [], mainChips);
  if (hasW(s, 'rahmat', 'tashakkur', 'raxmat', 'thanks', 'спасибо')) return R(rnd(['Marhamat! Doim shu yerdaman 🌟', 'Arzimaydi! Omad tilayman, ' + name + ' 💙', 'Sizga yordam berish — baxtim! 😊']), [], ['Viktorina', 'Bugun nima qilay?']);
  if (hasW(s, 'xayr', 'ko\'rishguncha', 'hayr', 'bye', 'sog\' bo\'l', 'sog bo\'l')) return R(rnd(['Xayr, ' + name + '! Ertaga ham kutaman 👋', 'Ko\'rishguncha! Har kungi kichik qadamni unutmang 🔥']));
  if (hasW(s, 'hazil', 'latifa', 'kuldir', 'anekdot', 'joke')) return R(rnd(['Dasturchi nega ko\'zoynak taqadi? Chunki u C# ni ko\'ra olmaydi 😄', 'Ingliz tili o\'qituvchisi: “Ikki inkor — tasdiq”. Talaba: “Yeah, right.” 😅', 'Kompyuter nega shamollamaydi? Chunki uning Windows’lari doim ochiq! 🪟😄']), [], ['Yana hazil', 'Viktorina', 'Bugun nima qilay?']);
  if (hasW(s, 'charch', 'qiyin', 'zerik', 'o\'rgana olmayman', 'ko\'nglim', 'xafa', 'umidsiz', 'bo\'lmayapti', 'tushkun', 'yolg\'iz', 'hafsala')) return R([`Sizni tushunaman, ${name}. Ba'zi kunlar hammaga og'ir bo'ladi, bu — normal 💙`, 'Kichik reja: 25 daqiqa taymer yoqing, faqat bitta vazifani bajaring. Keyin dam oling. Katta yo\'l — kichik qadamlardan iborat.', rnd(['Eslatma: Xelen Keller kar va ko\'r bo\'la turib universitetni bitirgan. Siz ham qila olasiz!', 'Eslatma: Stiven Xoking ham har kuni kichik qadam bilan boshlagan.'])], [A('Diqqat taymeri', nav('practice')), A('Ilhom hikoyalari', nav('home'))], ['Viktorina', 'Bugun nima qilay?']);
  if (hasW(s, 'holatim', 'progress', 'natijam', 'qanday ketyap', 'xp', 'streak', 'darajam', 'ballim', 'yutuq', 'statistika')) return R([`${name}, mana sizning holatingiz:`, `⭐ ${lv}-daraja (${u.xp} XP)\n🔥 ${u.streak.count} kunlik ketma-ketlik\n📅 30 kunlik rejadan ${dn} kun bajarilgan\n💎 Tarif: ${PLAN_NAME[p]}${XPM[p] > 1 ? ` (XP ×${XPM[p]})` : ''}`, dn === 0 ? 'Hali boshlamagan bo\'lsangiz — bugun eng yaxshi payt!' : 'Davom eting, juda yaxshi ketyapsiz!'], [A('Yutuqlarim', () => { closeModal(); openProfile(); })], ['Bugun nima qilay?', 'Viktorina']);
  if (hasW(s, 'bugun nima', 'nima qilay', 'qaysi dars', 'bugungi', 'reja', 'nimadan boshlay')) {
    const next = dp.tasks.find((t, i) => !(pg.done[cd] || [])[i]);
    if (next) return R([`Bugun ${cd}-kun: «${dp.topic}» 📅`, `Vazifalardan ${todo}/3 bajarilgan. Keyingisi: ${next.replace(/^\S+\s/, '')}`], [A('Bugungi darsga o\'tish', nav('today'))], ['Mening holatim', 'Viktorina']);
    if (!hw) return R([`Vazifalar tayyor, ${name}! 👏`, 'Endi uy vazifasini yuborish qoldi.'], [A('Uy vazifasi', nav('today'))], ['Viktorina']);
    return R(['Bugungi reja to\'liq bajarilgan! 🎉', 'Xohlasangiz, lug\'at kartalari yoki xotira o\'yini bilan qo\'shimcha XP yig\'ing.'], [A('Mashq markazi', nav('practice'))], ['Viktorina', 'Kitob tavsiya qil']);
  }
  if (hasW(s, 'viktorina', 'savol ber', 'so\'z o\'rgat', 'mashq qildir', 'test qil', 'o\'ynay', 'sinab ko\'r')) return startQuiz();
  if (hasW(s, 'kitob') && hasW(s, 'tavsiya', 'maslahat', 'nima o\'qi', 'qaysi', 'bering', 'ber')) { const lim = LIM('books'), i = Math.floor(Math.random() * lim), b = BOOKS[tr][i]; botS.last = 'book'; return R([`Sizga «${b[0]}» (${b[1]}) kitobini tavsiya qilaman 📚`, 'Qiziqarli va foydali bo\'ladi!'], [A('Kitobni ochish', () => openBook(i))], ['Yana kitob', 'Film tavsiya qil']); }
  if (/^yana kitob/.test(s)) return botBrain('kitob tavsiya qil');
  if (/^yana hazil/.test(s)) return botBrain('hazil ayt');
  if (hasW(s, 'film', 'kino') && hasW(s, 'tavsiya', 'maslahat', 'qaysi', 'bering', 'ber')) { const f = rnd(FILMS[tr]); return R([`${f[0]} (${f[1]}) filmini ko'ring 🎬`, f[2]], [A('Filmlar bo\'limi', nav('films'))], ['Yana film', 'Kitob tavsiya qil']); }
  if (/^yana film/.test(s)) return botBrain('film tavsiya qil');
  const tm = s.match(/^(?:tarjima|translate|перевод)\s+(.+)$/) || s.match(/^(.+?)\s+(?:nima degani|nima|tarjimasi|ma'nosi|qanday tarjima qilinadi)$/);
  if (tm || /^[\p{L}'\- ]{2,25}$/u.test(s)) {
    const key = (tm ? tm[1] : s).replace(/["«»']/g, '').trim(), all = Object.values(VOCAB).flat(), hit = all.find(v => v[0].toLowerCase() === key || v[1].toLowerCase() === key) || (tm && all.find(v => v[0].toLowerCase().includes(key) || v[1].toLowerCase().includes(key)));
    if (hit) return Object.assign(R([`📖 «${hit[0]}» — ${hit[1]}`, 'Talaffuzini eshitasizmi?'], [A('Eshitish', () => speak(hit[0], /[а-я]/i.test(hit[0]) ? 'ru-RU' : 'en-US'))], ['Viktorina', 'Yana so\'z']), { say: hit[0] });
    if (tm) return R(['Bu so\'z lug\'atimda hali yo\'q 🙈', `Mashq markazida ${VOCAB[tr].length} ta so'z bor — kartalarni ko'ring.`], [A('Mashq markazi', nav('practice'))], mainChips);
  }
  if (hasW(s, 'jonli', 'onlayn dars', 'online dars', 'telegram', 'ustoz', 'o\'qituvchi', 'vebinar')) return R([`🔴 Jonli darslar Telegram orqali, har kuni kechqurun 20:00–22:00 (Toshkent vaqti) oralig'ida, daraja bo'yicha guruhlarda:\n✨ Pro — haftasiga 1 marta (hafta oxirida)\n👑 Premium — har 2 kunda 1 marta.\nJadval va havola: «Jonli darslar» sahifasida. Dars yozuvini ustoz kanalga joylaydi.`]);
  if (hasW(s, 'tarif', 'narx', 'obuna', 'qancha', 'oylik', 'yillik', 'premium', 'pro', 'free')) return R([`Tariflar:\n🌱 Free — 0 so'm\n✨ Pro — ${money(PRICES.monthly)} so'm\n👑 Premium — ${money(PRICES.yearly)} so'm (${Math.round((1 - PRICES.yearly / (PRICES.monthly * 12)) * 100)}% arzon)`, `Hozir sizda: ${PLAN_NAME[p]}. Har tarifda dizayn ham kuchayadi — 12 soniyalik namunani ko'rishingiz mumkin.`], [A('Tariflarni ko\'rish', nav('plans'))], ['To\'lov qanday?', 'Free\'da nima bor?']);
  if (hasW(s, 'to\'lov', 'tolov', 'click', 'payme', 'humo', 'uzcard', 'karta')) return R(['To\'lov Uzcard, Humo, Payme va Click orqali. Hozirgi versiya — demo: haqiqiy pul yechilmaydi 🧪', 'Demo karta: 8600 yoki 9860 bilan boshlanuvchi 16 xona, SMS kod 123456.'], [A('Tariflar', nav('plans'))], ['Tariflar']);
  if (hasW(s, 'bepul', 'tekin', 'free')) return R([`Free tarifda: ${limOf('free', 'lessons')} dars, ${limOf('free', 'books')} kitob, ${limOf('free', 'films')} film, ${limOf('free', 'days')} kunlik reja, ${limOf('free', 'games')} o'yin va ${limOf('free', 'signs')} imo-ishora bor; barcha qulaylik sozlamalari ham bepul.`], [A('Tariflar', nav('plans'))], ['Tariflar']);
  if (hasW(s, 'qulay', 'kontrast', 'ko\'r', 'kar ', 'eshit', 'harakat', 'shrift', 'katta', 'nogiron')) return R(['Qulaylik — ILB asosi ♿', 'Kontrast, matn kattaligi, o\'qishga qulay shrift, katta tugmalar, animatsiyani o\'chirish, matnni ovoz chiqarib o\'qish va ovozli buyruqlar bor.'], [A('Qulaylik sozlamalari', () => { closeModal(); openA11y(); })], ['Ovozli buyruqlar', 'Bugun nima qilay?']);
  if (hasW(s, 'ovozli buyruq', 'mikrofon', 'ovoz bilan')) return R(['Tepadagi 🎙️ tugmasini bosib: “darslar”, “kutubxona”, “filmlar”, “bugun”, “mashq”, “tariflar” deng — sahifa ochiladi.']);
  if (hasW(s, 'sertifikat', 'diplom')) return R(['Sertifikat Pro va Premium tarifda beriladi. kursni tugatsangiz, to\'liq sertifikat chiqadi; Premium — oltin 👑'], [A('Sertifikat', () => { closeModal(); openCert(); })], ['Tariflar']);
  if (hasW(s, 'daraja test', 'testni qayta', 'darajam qanday')) return R([`Hozirgi darajangiz: ${(u.tests[tr] || {}).level || '—'}. Testni Mashq markazidan qayta topshirishingiz mumkin.`], [A('Mashq markazi', nav('practice'))]);
  if (hasW(s, 'oflayn', 'internetsiz', 'ilova', 'o\'rnat', 'pwa')) return R(['Sayt internetga joylanganda brauzer “O\'rnatish” tugmasini ko\'rsatadi — ILB ilova kabi ishlaydi va oflayn ham ochiladi (beta).']);
  if (hasW(s, 'imo-ishora', 'imo ishora', 'avatar', 'surdo')) return R(['Imo-ishora avatari endi bor (beta) 🤟 U lug\'at asosida so\'z va gaplarni ishorada ko\'rsatadi. Hozir tarifingizda ' + LIM('signs') + ' ta ishora ochiq.', 'Eslatma: ishoralar mutaxassis tomonidan tekshirilishi kerak.'], [A('Avatarni ochish', () => { closeModal(); signToggle(true); })], ['Tariflar']);
  if (hasW(s, 'saralang', 'sevimli', 'saqlangan')) return R(['Kitob va filmlardagi ❤️ tugmasi bilan saralaysiz — hammasi «Saralanganlar» bo\'limida saqlanadi.'], [A('Saralangan kitoblar', () => { closeModal(); vfSet('lib', 'fav'); vGo('library'); }), A('Saralangan filmlar', () => { closeModal(); vfSet('film', 'fav'); vGo('films'); })]);
  if (hasW(s, 'talkback', 'tallback', 'tokbek', 'tugmani ayt')) return R(['TalkBack: tugmani bir marta bossangiz — nomini aytib beradi, ikki marta bossangiz — ochiladi. Qulaylik sozlamalarida yoqing.'], [A('Qulaylik sozlamalari', () => { closeModal(); openA11y(); })]);
  if (hasW(s, 'parol', 'chiqish', 'akkaunt', 'profil')) return R(['Profil, yutuqlar va chiqish — o\'ng yuqoridagi ismingiz orqali.'], [A('Profilni ochish', () => { closeModal(); openProfile(); })]);
  if (hasW(s, 'aloqa', 'telefon', 'email', 'telegram', 'bog\'lan', 'admin', 'muammo')) return R([`Biz bilan: ✉️ ${CONTACT.email} · 📞 ${CONTACT.phone}`]);
  if (hasW(s, 'jamoa', 'yaratuvchi', 'kim yaratgan', 'muallif')) return R(['ILB jamoasi haqida pastdagi “Loyiha yaratuvchilari” bo\'limida.'], [A('Jamoani ko\'rish', () => { closeModal(); openTeam(); })]);
  if (hasW(s, 'soat nechi', 'vaqt nechi', 'soat necha')) return R(`Hozir ${new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })} ⏰`);
  if (hasW(s, 'qaysi kun', 'sana', 'bugun nechanchi')) return R(`Bugun ${new Date().toLocaleDateString('uz-UZ', { weekday: 'long', day: 'numeric', month: 'long' })} 📆`);
  if (hasW(s, 'dars', 'video')) return R([`Darslar bo'limida ${TT.name} bo'yicha ${myPlan(u, tr).length} kunlik kurs bor: har kuni 1 ta video. “Bugungi darslar”da bugungi darsni ko'rib, uy vazifasini yuklang.`], [A('Darslar', nav('lessons')), A('Bugungi darslar', nav('today'))], ['Bugun nima qilay?']);
  if (hasW(s, 'kitob', 'kutubxona')) return R(['Kutubxonada 50 ta mashhur kitob bor; kitobni bosing — qonuniy bepul manba ochiladi.'], [A('Kutubxona', nav('library'))], ['Kitob tavsiya qil']);
  if (hasW(s, 'film', 'kino')) return R(['Filmlar bo\'limida yo\'nalishingizga mos ilhomlantiruvchi filmlar bor.'], [A('Filmlar', nav('films'))], ['Film tavsiya qil']);
  if (hasW(s, 'mashq', 'o\'yin', 'lug\'at', 'karta')) return R(['Mashq markazida lug\'at kartalari, xotira o\'yini va diqqat taymeri bor — hammasi XP beradi!'], [A('Mashq markazi', nav('practice'))], ['Viktorina']);
  if (hasW(s, 'ilb nima', 'sayt nima', 'platforma nima', 'bu qanday sayt', 'nima bu')) return R(['ILB — nogironligi bor va imkoniyati cheklangan insonlar uchun ingliz tili, rus tili va IT bo\'yicha to\'siqsiz onlayn ta\'lim platformasi 💙'], [], ['Qulaylik', 'Tariflar']);
  const toks = s.split(' ').filter(w => w.length > 2), found = toks.length ? searchIndex().filter(x => x.t !== 'page' && toks.every(w => (x.l + ' ' + x.s).toLowerCase().includes(w))).slice(0, 3) : [];
  if (found.length) return R(['Shunga o\'xshash narsalarni topdim 🔎'], found.map(x => A(x.l.length > 28 ? x.l.slice(0, 26) + '…' : x.l, x.go)), ['Bugun nima qilay?']);
  return R([rnd(['Buni to\'liq tushunmadim 🙈 Boshqacha ayta olasizmi?', 'Hmm, bu savolga hali javobim yo\'q. Quyidagilardan birini sinab ko\'ring 👇', 'Kechirasiz, tushunolmadim. Men darslar, tariflar, qulaylik va so\'z tarjimasi bo\'yicha yordam bera olaman.'])], [], mainChips);
}
function openBot() {
  const u = me(), name = u.name.split(' ')[0];
  const d = modal(`<div class="bot-h"><div class="av" id="bAv">${botAvatar()}</div><div><h2>Friday</h2><div class="st"><i></i>onlayn · ILB yordamchisi</div></div><button class="x" data-act="close" aria-label="Yopish">${svgI('close')}</button></div>
    <div class="chat" id="chat" aria-live="polite"></div><div class="bot-c" id="botc"></div>
    <form class="bot-f" id="fBot"><input id="bq" type="text" placeholder="Savol yozing…" autocomplete="off" aria-label="Xabar"><button type="button" class="mic" id="bmic" aria-label="Ovoz bilan yozish">${svgI('mic')}</button><button type="submit" aria-label="Yuborish">${svgI('send')}</button></form>`, 'bot');
  const chat = $('#chat', d), av = $('#bAv', d), time = () => new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });
  const save = () => { const c = chat.cloneNode(true); $$('.acts,.typing', c).forEach(x => x.remove()); botS.log = c.innerHTML; };
  const scroll = () => chat.scrollTo({ top: chat.scrollHeight, behavior: 'smooth' });
  const setChips = list => { $('#botc', d).innerHTML = list.map(c => `<button data-c="${esc(c)}">${esc(c)}</button>`).join(''); $$('[data-c]', d).forEach(b => b.onclick = () => ask(b.dataset.c)); };
  const addMe = t => { chat.insertAdjacentHTML('beforeend', `<div class="mrow usr"><div class="mb">${esc(t)}<time>${time()}</time></div></div>`); scroll(); save(); };
  const typing = on => { const o = $('#typ', d); if (o) o.remove(); av.classList.toggle('talk', on); if (on) { chat.insertAdjacentHTML('beforeend', `<div class="mrow" id="typ"><div class="mav">${botAvatar()}</div><div class="mb typing"><i></i><i></i><i></i></div></div>`); scroll(); } };
  const stream = (text, acts, say) => new Promise(res => {
    const row = document.createElement('div'); row.className = 'mrow'; row.innerHTML = `<div class="mav">${botAvatar()}</div><div class="mb"><span class="tx"></span><time>${time()}</time></div>`;
    chat.appendChild(row); const tx = $('.tx', row), words = text.split(/(\s+)/); let i = 0; av.classList.add('talk');
    const step = () => { i += 2; tx.textContent = words.slice(0, i).join('').replace(/\n/g, '\n'); tx.style.whiteSpace = 'pre-wrap'; scroll(); if (i < words.length) setTimeout(step, motionOff() ? 0 : 38); else {
      av.classList.remove('talk');
      const b = $('.mb', row); b.insertAdjacentHTML('beforeend', `<button class="say" aria-label="Ovoz chiqarib o'qish">${svgI('sound')}</button>`); $('.say', b).onclick = () => window.fridaySpeak ? window.fridaySpeak(text, say ? (/[а-я]/i.test(say) ? 'ru-RU' : 'en-US') : 'uz-UZ') : speak(text, say ? (/[а-я]/i.test(say) ? 'ru-RU' : 'en-US') : 'uz-UZ');
      if (acts && acts.length) { const w = document.createElement('div'); w.className = 'acts'; acts.forEach(a => { const bt = document.createElement('button'); bt.textContent = a.l; bt.onclick = a.go; w.appendChild(bt); }); b.appendChild(w); }
      save(); res(); } };
    step();
  });
  async function ask(q) {
    q = q.trim(); if (!q || botS.busy) return; botS.busy = true; setChips([]); addMe(q);
    typing(true); const r = window.fridayAnswer ? await window.fridayAnswer(q) : botBrain(q); typing(false); botS.n++;
    for (let k = 0; k < r.t.length; k++) {
      if (!r.fr) { typing(true); await new Promise(z => setTimeout(z, motionOff() ? 0 : 450 + Math.min(1100, r.t[k].length * 11))); typing(false); }
      await stream(r.t[k], k === r.t.length - 1 ? r.a : [], r.say);
    }
    if (window.fridayAfter) { window.fridayAfter(r, botS.viaVoice); } botS.viaVoice = false;
    setChips(r.c.length ? r.c : ['Bugun nima qilay?', 'Mening holatim', 'Viktorina', 'Tariflar']); botS.busy = false; $('#bq', d).focus();
  }
  if (botS.log) { chat.innerHTML = botS.log; chat.scrollTop = chat.scrollHeight; setChips(['Bugun nima qilay?', 'Mening holatim', 'Viktorina', 'Tariflar']); }
  else {
    const hr = new Date().getHours(), part = hr < 5 ? 'Xayrli tun' : hr < 11 ? 'Xayrli tong' : hr < 17 ? 'Xayrli kun' : hr < 22 ? 'Xayrli kech' : 'Xayrli tun';
    botS.busy = true; (async () => {
      typing(true); await new Promise(z => setTimeout(z, 500)); typing(false); await stream(`${part}, ${name}! 👋 Men Friday — ILB yordamchisiman.`);
      typing(true); await new Promise(z => setTimeout(z, 600)); typing(false); await stream('Dars, tarif, qulaylik haqida so\'rang, so\'z tarjima qildiring yoki viktorina o\'ynaymiz. Nimadan boshlaymiz?');
      setChips(['Bugun nima qilay?', 'Mening holatim', 'Viktorina', 'Tariflar']); botS.busy = false;
    })();
  }
  $('#fBot', d).onsubmit = e => { e.preventDefault(); const i = $('#bq', d); const v = i.value; i.value = ''; ask(v); };
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition, mic = $('#bmic', d);
  if (!SR) mic.style.display = 'none'; else mic.onclick = () => { const r = new SR(); r.lang = 'uz-UZ'; mic.classList.add('live'); r.onresult = e => { botS.viaVoice = true; ask(e.results[0][0].transcript); }; r.onend = () => mic.classList.remove('live'); r.onerror = () => mic.classList.remove('live'); try { r.start(); } catch { mic.classList.remove('live'); } };
  $('#bq', d).focus();
}
function initBotFab() {
  const f = $('#botfab'); f.innerHTML = `${botAvatar()}<i class="online"></i><span class="tip" id="botTip">Salom! Yordam kerakmi? 👋</span>`;
  const tip = $('#botTip'); let shown = LS.get('ilb_tip', 0);
  if (!shown) setTimeout(() => { if (!$('#app').hidden) { tip.classList.add('on'); setTimeout(() => tip.classList.remove('on'), 6000); LS.set('ilb_tip', 1); } }, 7000);
}

/* =====================================================================
   v4: Logo, header (dock), imkoniyatlar kartalari
   ===================================================================== */
const IC2 = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.2-4.2"/>',
  a11y: '<circle cx="12" cy="4.6" r="1.9"/><path class="arms" d="M4.5 8.6c5 1.5 10 1.5 15 0"/><path d="M12 8.8v5.2M12 14l-3.4 6.2M12 14l3.4 6.2"/>',
  mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3.2M9 21.2h6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  crown: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  leaf: '<path d="M5 19C5 10 10 5 20 4c0 10-5 15-14 15zM5 19c3-5 6-8 10-10"/>'
};
const sv = (k, c = '') => `<svg class="hi ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC2[k]}</svg>`;
const FLAME = '<svg class="flame" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="fl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff5a1f"/><stop offset="1" stop-color="#ffd23f"/></linearGradient></defs><path d="M12 2c1 4-3 5.5-3 9.5a3.4 3.4 0 0 0 1.7 3C10 12 13 11.5 12 2zm0 0c4 3 7 6 7 11a7 7 0 0 1-14 0c0-2 1-3.8 2.2-5C7 10 8 11 9 11c0-4 2-6 3-9z" fill="url(#fl)"/></svg>';
const STARI = '<svg class="starx" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#f5a31a"/></linearGradient></defs><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" fill="url(#sg)"/></svg>';
function initHeader() {
  $('#btnSearch').innerHTML = `${sv('search')}<kbd>Ctrl K</kbd><span class="tt">Qidiruv</span>`;
  $('#btnA11y').innerHTML = `${sv('a11y')}<span class="tt">Qulaylik</span>`;
  $('#btnMic').innerHTML = `${sv('mic')}<i class="mr"></i><i class="mr m2"></i><span class="tt">Ovozli buyruq</span>`;
  $('#btnBurger').innerHTML = sv('menu');
  $$('.top-actions .icon-btn:not(.burger)').forEach(b => b.classList.add('dk'));
}
function renderChip() {
  const u = me(); if (!u) return; renderRails();
  $('#btnXp').hidden = !!u.guest; if (u.guest) return;
  const lv = lvlOf(u.xp), nx = 60 * lv * lv, pv = 60 * (lv - 1) * (lv - 1), pc = Math.max(0, Math.min(1, (u.xp - pv) / (nx - pv)));
  $('#btnXp').innerHTML = `<span class="cx f">${FLAME}<b>${u.streak.count}</b></span><span class="cx s"><span class="lvr" style="--p:${(pc * 100).toFixed(0)}">${STARI}</span><b>${lv}</b></span>`;
  $('#btnXp').title = `${u.streak.count} kunlik ketma-ketlik · ${lv}-daraja · ${u.xp} XP`;
}
function renderMe() {
  const u = me(); if (!u) return; const p = plan();
  if (u.guest) { $('#btnMe').innerHTML = '<span class="av"><b>→</b></span><span class="un">Kirish</span>'; $('#btnMe').setAttribute('aria-label', 'Kirish yoki ro\'yxatdan o\'tish'); return; }
  $('#btnMe').setAttribute('aria-label', 'Profil');
  const bd = p === 'free' ? '' : `<span class="badge ${p}">${sv(p === 'yearly' ? 'crown' : 'spark')}${PLAN_NAME[p]}</span>`;
  $('#btnMe').innerHTML = `<span class="av"><b>${esc(u.name[0].toUpperCase())}</b></span><span class="un">${esc(u.name.split(' ')[0])}${bd}</span>`;
}

/* ---- Imkoniyatlar kartalari uchun animatsiyali SVG tasvirlar ---- */
function featArt(k) {
  const art = {
    bot: `<span class="fa-bot">${botAvatar()}</span>`,
    sign: `<svg viewBox="0 0 64 64" aria-hidden="true"><g class="hand"><rect x="21" y="30" width="22" height="22" rx="9" fill="#fff"/><rect x="21" y="12" width="5.6" height="24" rx="2.8" fill="#fff"/><rect x="28" y="8" width="5.6" height="28" rx="2.8" fill="#fff"/><rect x="35" y="11" width="5.6" height="25" rx="2.8" fill="#fff"/><rect x="42" y="17" width="5" height="19" rx="2.5" fill="#fff" transform="rotate(8 44 30)"/><rect x="11" y="30" width="5.4" height="16" rx="2.7" fill="#fff" transform="rotate(-48 14 40)"/></g><g class="wv" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M50 10q5 4 5 10"/><path d="M54 6q8 6 8 14"/></g></svg>`,
    sound: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 25h10l13-11v36L20 39H10z" fill="#fff"/><g fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"><path class="w1" d="M40 24c3 4.5 3 11.500 0 16"/><path class="w2" d="M46 18c6 8 6 20 0 28"/><path class="w3" d="M52 12c9 12 9 28 0 40"/></g></svg>`,
    pwa: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="17" y="6" width="30" height="52" rx="7" fill="none" stroke="#fff" stroke-width="3.4"/><path d="M27 11h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/><g class="dl"><path d="M32 21v18M24 32l8 8 8-8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="23" y="46" width="18" height="4" rx="2" fill="#ffffff55"/><rect class="pb" x="23" y="46" width="18" height="4" rx="2" fill="#fff"/></svg>`
  };
  return `<div class="fico ${k}"><i class="orb1"></i><i class="orb2"></i>${art[k]}</div>`;
}

/* =====================================================================
   v4: O'YINLAR — har soha uchun alohida; tarifga qarab ochiladi
   Free: 3 ta · Pro: 8 ta · Premium: 14 ta
   ===================================================================== */
const GAME_LIM = { free: PLAN_LIMITS.free.games, monthly: PLAN_LIMITS.monthly.games, yearly: PLAN_LIMITS.yearly.games };
const shuf = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
const noTimer = () => a11y.notimer || motionOff();
const GLY = {
  pairs: '<rect x="8" y="14" width="22" height="30" rx="5" fill="#fff"/><rect x="34" y="20" width="22" height="30" rx="5" fill="#ffffffaa"/><path d="M15 29h8M41 35h8" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  spell: '<text x="32" y="38" text-anchor="middle" font-size="30" font-weight="800" fill="#fff" font-family="Lexend,Arial">Abc</text><path d="M12 48h40" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
  build: '<rect x="8" y="12" width="20" height="12" rx="4" fill="#fff"/><rect x="32" y="12" width="24" height="12" rx="4" fill="#ffffffaa"/><rect x="8" y="28" width="30" height="12" rx="4" fill="#ffffffaa"/><rect x="42" y="28" width="14" height="12" rx="4" fill="#fff"/><path d="M12 52h40" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="4 7"/>',
  grammar: '<text x="30" y="42" text-anchor="middle" font-size="32" font-weight="800" fill="#fff" font-family="Lexend,Arial">Aa</text><path d="M40 20l6 7 11-13" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  rain: '<g stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M16 8v12M32 18v14M48 6v12" opacity=".7"/></g><rect x="8" y="34" width="22" height="12" rx="6" fill="#fff"/><rect x="34" y="42" width="22" height="12" rx="6" fill="#ffffffaa"/>',
  hang: '<path d="M10 56h30M20 56V8h24v8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="44" cy="22" r="6" fill="none" stroke="#fff" stroke-width="3.5"/><path d="M44 28v14M44 33l-7 5M44 33l7 5M44 42l-6 9M44 42l6 9" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>',
  case: '<text x="32" y="42" text-anchor="middle" font-size="34" font-weight="800" fill="#fff" font-family="Lexend,Arial">Яю</text><path d="M12 52h40" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
  cyr: '<text x="32" y="43" text-anchor="middle" font-size="36" font-weight="800" fill="#fff" font-family="Lexend,Arial">Дж</text>',
  anag: '<path d="M10 22h34l-7-7M54 42H20l7 7" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  bug: '<ellipse cx="32" cy="36" rx="13" ry="16" fill="#fff"/><circle cx="32" cy="17" r="7" fill="#fff"/><path d="M19 28l-10-5M19 38H7M20 47l-9 6M45 28l10-5M45 38h12M44 47l9 6M27 11l-4-5M37 11l4-5" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><path d="M32 24v26" stroke="currentColor" stroke-width="2.5"/>',
  term: '<rect x="6" y="10" width="52" height="44" rx="8" fill="#fff"/><path d="M15 24l9 8-9 8" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M30 42h16" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
  bin: '<text x="32" y="30" text-anchor="middle" font-size="22" font-weight="800" fill="#fff" font-family="monospace">1011</text><text x="32" y="52" text-anchor="middle" font-size="22" font-weight="800" fill="#ffffffaa" font-family="monospace">0100</text>',
  out: '<text x="32" y="43" text-anchor="middle" font-size="34" font-weight="800" fill="#fff" font-family="monospace">{ }</text>',
  asm: '<rect x="8" y="10" width="40" height="10" rx="3" fill="#fff"/><rect x="16" y="24" width="40" height="10" rx="3" fill="#ffffffaa"/><rect x="16" y="38" width="30" height="10" rx="3" fill="#fff"/><path d="M8 56h48" stroke="#fff" stroke-width="3" stroke-dasharray="3 6" stroke-linecap="round"/>',
  catch: '<ellipse cx="32" cy="38" rx="11" ry="13" fill="#fff"/><circle cx="32" cy="22" r="6" fill="#fff"/><path d="M21 31l-9-4M21 40h-9M43 31l9-4M43 40h9" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M6 58l52-14" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>'
};
const gGlyph = g => `<svg viewBox="0 0 64 64" aria-hidden="true" style="color:${g.c[1]}">${GLY[g.gl]}</svg>`;

/* ---------- Ma'lumotlar ---------- */
const GD = {
  sentEn: [["I like to read books", "Men kitob o'qishni yaxshi ko'raman"], ["She is my best friend", "U mening eng yaxshi do'stim"], ["We are learning English every day", "Biz har kuni ingliz tilini o'rganamiz"], ["They went to school yesterday", "Ular kecha maktabga borishdi"], ["He can speak three languages", "U uchta tilda gapira oladi"], ["My brother works in a hospital", "Akam kasalxonada ishlaydi"], ["Where do you live", "Siz qayerda yashaysiz"], ["The weather is very nice today", "Bugun ob-havo juda yaxshi"], ["Can you help me please", "Iltimos, menga yordam bera olasizmi"], ["She drinks tea every morning", "U har ertalab choy ichadi"], ["We will visit Samarkand tomorrow", "Ertaga Samarqandga boramiz"], ["I have a small family", "Mening kichik oilam bor"]],
  sentRu: [["Я люблю читать книги", "Men kitob o'qishni yaxshi ko'raman"], ["Меня зовут Анвар", "Mening ismim Anvar"], ["Мы живём в Ташкенте", "Biz Toshkentda yashaymiz"], ["Она учит русский язык", "U rus tilini o'rganyapti"], ["Где находится библиотека", "Kutubxona qayerda joylashgan"], ["Сегодня очень хорошая погода", "Bugun ob-havo juda yaxshi"], ["У меня есть брат и сестра", "Mening akam va opam bor"], ["Он работает в школе", "U maktabda ishlaydi"], ["Как тебя зовут", "Isming nima"], ["Я хочу пить воду", "Men suv ichmoqchiman"]],
  gram: [["She ___ to school every day.", ["go", "goes", "going"], 1, "He/She/It bilan hozirgi oddiy zamonda fe'lga -s/-es qo'shiladi."], ["I ___ a student.", ["am", "is", "are"], 0, "I bilan faqat «am» ishlatiladi."], ["They ___ playing football now.", ["is", "are", "am"], 1, "They bilan «are»."], ["He ___ breakfast yesterday.", ["eat", "eats", "ate"], 2, "Yesterday — o'tgan zamon: eat → ate."], ["We ___ to Tashkent next week.", ["will go", "went", "goes"], 0, "Next week — kelasi zamon: will + fe'l."], ["There ___ two books on the table.", ["is", "are", "be"], 1, "Ko'plik (two books) → are."], ["I have ___ apple.", ["a", "an", "the"], 1, "Unli tovush oldidan «an»."], ["She is ___ than her sister.", ["tall", "taller", "tallest"], 1, "Ikki narsani solishtirish — qiyosiy daraja: taller."], ["If it rains, we ___ at home.", ["will stay", "stayed", "staying"], 0, "If + hozirgi zamon → will + fe'l."], ["I ___ here since 2020.", ["live", "lived", "have lived"], 2, "Since bilan Present Perfect: have lived."], ["This is the ___ film I have seen.", ["good", "better", "best"], 2, "«The ... I have seen» — orttirma daraja: best."], ["He doesn't ___ coffee.", ["likes", "like", "liking"], 1, "Doesn't dan keyin fe'l asl holida: like."]],
  case: [["Я читаю ___ (kitob)", ["книга", "книгу", "книги"], 1, "Vinitelniy kelishik: книга → книгу."], ["Нет ___ (suv)", ["вода", "воду", "воды"], 2, "«Нет» dan keyin Roditelniy: воды."], ["Я живу в ___ (shahar)", ["город", "города", "городе"], 2, "«В» + Predlojniy (qayerda?): в городе."], ["Мы идём в ___ (maktab)", ["школа", "школу", "школе"], 1, "Qayerga? → Vinitelniy: в школу."], ["Я говорю с ___ (do'st)", ["друг", "друга", "другом"], 2, "«С» (bilan) + Tvoritelniy: с другом."], ["Это книга моего ___ (aka)", ["брат", "брата", "брату"], 1, "Kimning? → Roditelniy: брата."], ["Я люблю ___ (ona)", ["мама", "маму", "мамы"], 1, "Vinitelniy: маму."], ["Он дал ___ книгу (menga)", ["я", "меня", "мне"], 2, "Kimga? → Datelniy: мне."], ["У ___ есть собака (menda)", ["я", "меня", "мне"], 1, "«У» + Roditelniy: у меня."], ["Я работаю в ___ (kasalxona)", ["больница", "больницу", "больнице"], 2, "Qayerda? → Predlojniy: в больнице."], ["Мы пьём ___ (choy)", ["чай", "чая", "чаю"], 0, "Jonsiz ot, erkak jinsi: Vinitelniy = Imenitelniy: чай."], ["Я вижу ___ (uy)", ["дом", "дома", "доме"], 0, "Jonsiz otda Vinitelniy = Imenitelniy: дом."]],
  cyr: [["A", "А"], ["B", "Б"], ["V", "В"], ["G", "Г"], ["D", "Д"], ["Z", "З"], ["K", "К"], ["L", "Л"], ["M", "М"], ["N", "Н"], ["O", "О"], ["P", "П"], ["R", "Р"], ["S", "С"], ["T", "Т"], ["F", "Ф"], ["Sh", "Ш"], ["Ch", "Ч"], ["Ya", "Я"], ["Yu", "Ю"], ["Zh", "Ж"], ["X", "Х"], ["Ts", "Ц"], ["I", "И"]],
  bug: [{ q: "Qaysi qatorda xato bor?", lines: ['x = 5', 'if x > 3', '    print("katta")'], a: 1, w: "if shartidan keyin «:» (ikki nuqta) kerak." }, { q: "Qaysi qatorda xato bor?", lines: ['name = "Ali"', 'print("Salom, " + nme)'], a: 1, w: "O'zgaruvchi nomi «name», «nme» emas — NameError." }, { q: "Qaysi qatorda xato bor?", lines: ['nums = [1, 2, 3]', 'print(nums[3])'], a: 1, w: "Indekslar 0 dan boshlanadi: oxirgisi nums[2]. nums[3] — IndexError." }, { q: "Qaysi qatorda xato bor?", lines: ['let a = 10;', 'const b = 5;', 'b = 7;'], a: 2, w: "const o'zgaruvchisiga qayta qiymat berib bo'lmaydi." }, { q: "Qaysi qatorda xato bor?", lines: ['<ul>', '  <li>Bir</li>', '  <li>Ikki</li>', '<ul>'], a: 3, w: "Yopuvchi teg </ul> bo'lishi kerak." }, { q: "Qaysi qatorda xato bor?", lines: ['def add(a, b):', '    return a + b', 'print(add(2))'], a: 2, w: "add() ikkita argument talab qiladi, bittasi berilgan." }, { q: "Qaysi qatorda xato bor?", lines: ['age = input("Yosh: ")', 'print(age + 1)'], a: 1, w: "input() matn qaytaradi; matn + son qo'shib bo'lmaydi. int(age) kerak." }, { q: "Qaysi qatorda xato bor?", lines: ['if (x = 5) {', '  run();', '}'], a: 0, w: "Solishtirish uchun === (yoki ==) ishlatiladi, = esa qiymat beradi." }, { q: "Qaysi qatorda xato bor? (CSS)", lines: ['a { color: red }', 'p { font-size 16px }'], a: 1, w: "Xususiyat va qiymat orasida «:» bo'lishi kerak." }, { q: "Qaysi qatorda xato bor?", lines: ['x = 1', 'print("Salom)'], a: 1, w: "Qo'shtirnoq yopilmagan." }],
  out: [{ c: 'print(2 + 3 * 4)', o: ['20', '14', '24'], a: 1, w: "Ko'paytirish avval bajariladi: 3*4=12, 2+12=14." }, { c: 'print("a" * 3)', o: ['aaa', 'a3', 'xato'], a: 0, w: "Matnni songa ko'paytirsa, takrorlanadi." }, { c: 'x = [1, 2, 3]\nprint(len(x))', o: ['2', '3', '6'], a: 1, w: "len() elementlar sonini qaytaradi." }, { c: 'print(10 // 3)', o: ['3.33', '3', '1'], a: 1, w: "// — butun bo'lish: 10 // 3 = 3." }, { c: 'print(10 % 3)', o: ['3', '0', '1'], a: 2, w: "% — qoldiq: 10 ni 3 ga bo'lsak, qoldiq 1." }, { c: 's = "ILB"\nprint(s[0])', o: ['I', 'L', 'B'], a: 0, w: "Indeks 0 dan boshlanadi: birinchi harf «I»." }, { c: 'print(bool(0))', o: ['True', 'False', '0'], a: 1, w: "0 — «yolg\'on» qiymat: bool(0) = False." }, { c: 'print("5" + "5")', o: ['10', '55', 'xato'], a: 1, w: "Matnlar yopishtiriladi: «5»+«5» = «55»." }, { c: 'print(2 ** 5)', o: ['10', '25', '32'], a: 2, w: "** — daraja: 2 ning 5-darajasi = 32." }, { c: 'i = 0\nwhile i < 3:\n    i += 1\nprint(i)', o: ['2', '3', '4'], a: 1, w: "i 3 ga yetganda sikl to'xtaydi." }, { c: 'print("hello".upper())', o: ['hello', 'Hello', 'HELLO'], a: 2, w: "upper() — katta harflarga o'tkazadi." }, { c: 'a = [3, 1, 2]\na.sort()\nprint(a)', o: ['[3, 1, 2]', '[1, 2, 3]', '[3, 2, 1]'], a: 1, w: "sort() ro'yxatni o'sish tartibida saralaydi." }],
  cmd: [["Joriy papkadagi fayllarni ko'rsatish", ["ls", "cd", "rm"], 0], ["Yangi papka yaratish", ["mkdir yangi", "touch yangi", "mv yangi"], 0], ["Boshqa papkaga kirish", ["cd papka", "ls papka", "cat papka"], 0], ["Git: o'zgarishlarni commit uchun tayyorlash", ["git push", "git add .", "git clone"], 1], ["Git: tayyorlangan o'zgarishlarni saqlash", ["git commit -m \"xabar\"", "git pull", "git init"], 0], ["Git: masofaviy repozitoriyani ko'chirib olish", ["git clone URL", "git merge", "git status"], 0], ["Python dasturini ishga tushirish", ["python app.py", "run app.py", "open app.py"], 0], ["Python kutubxonasini o'rnatish", ["pip install requests", "git install requests", "python get requests"], 0], ["Hozirgi papka manzilini ko'rish", ["pwd", "ls -a", "cd .."], 0], ["Faylni o'chirish", ["rm fayl.txt", "mkdir fayl.txt", "cat fayl.txt"], 0], ["Commitlar tarixini ko'rish", ["git log", "git add", "git init"], 0], ["Fayl ichidagi matnni ko'rsatish", ["cat fayl.txt", "cd fayl.txt", "mv fayl.txt"], 0], ["Yangi Git repozitoriyasini boshlash", ["git init", "git push", "git diff"], 0], ["O'zgargan fayllar holatini ko'rish", ["git status", "git branch", "git clone"], 0]],
  asm: [{ n: "Foydalanuvchidan ism so'rab, salomlashish", l: ['name = input("Ism: ")', 'print("Salom, " + name)'] }, { n: "Sonning kvadratini hisoblaydigan funksiya", l: ['def square(n):', '    return n * n', 'print(square(4))'] }, { n: "0 dan 2 gacha chop etish", l: ['for i in range(3):', '    print(i)'] }, { n: "Ro'yxat yig'indisi", l: ['numbers = [1, 2, 3]', 'total = 0', 'for n in numbers:', '    total += n', 'print(total)'] }, { n: "Yoshga qarab xabar", l: ['age = 20', 'if age >= 18:', '    print("Katta")', 'else:', '    print("Kichik")'] }, { n: "Ro'yxatga element qo'shish", l: ['fruits = ["olma"]', 'fruits.append("anor")', 'print(len(fruits))'] }]
};

/* ---------- O'yinlar ro'yxati (har sohada boshqacha) ---------- */
const GAMES = {
  en: [
    { id: 'en-pairs', n: "So'z juftligi", sk: "Lug'at va xotira", d: "So'z va tarjimasini toping.", gl: 'pairs', c: ['#2457e6', '#6d3df0'], xp: 40, run: () => gMemory(GAMES.en[0], VOCAB.en, 6) },
    { id: 'en-spell', n: "Imlo asalarisi", sk: "Imlo va talaffuz", d: "So'zni eshiting va to'g'ri yozing.", gl: 'spell', c: ['#f59e0b', '#ef4444'], xp: 45, run: () => gSpell(GAMES.en[1]) },
    { id: 'en-build', n: "Gap quruvchi", sk: "Gap tuzilishi", d: "So'zlarni to'g'ri tartibda joylang.", gl: 'build', c: ['#0e9f8a', '#2457e6'], xp: 50, run: () => gBuild(GAMES.en[2], GD.sentEn.map(s => ({ t: s[0].split(' '), uz: s[1] })), false) },
    { id: 'en-gram', n: "Grammatika blitz", sk: "Grammatika", d: "Vaqt tugamasdan to'g'ri shaklni tanlang.", gl: 'grammar', c: ['#8b5cf6', '#ec4899'], xp: 55, run: () => gQuiz(GAMES.en[3], shuf(GD.gram).slice(0, 10).map(x => ({ q: `<div class="g-sent">${esc(x[0]).replace('___', '<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>')}</div>`, o: x[1], a: x[2], w: x[3] })), { sec: 12 }) },
    { id: 'en-rain', n: "So'z yomg'iri", sk: "Lug'at tezligi", d: "Tushayotgan so'zlardan to'g'ri tarjimani tuting.", gl: 'rain', c: ['#06b6d4', '#3b82f6'], xp: 50, run: () => gRain(GAMES.en[4], VOCAB.en.map(v => ({ p: v[0], ok: v[1], say: v[0] })), VOCAB.en.map(v => v[1])) },
    { id: 'en-hang', n: "So'z ustasi", sk: "Imlo va mantiq", d: "Harflarni topib, so'zni toping.", gl: 'hang', c: ['#10b981', '#0e9f8a'], xp: 45, run: () => gHang(GAMES.en[5]) }
  ],
  ru: [
    { id: 'ru-case', n: "Kelishik safari", sk: "Kelishiklar (падежи)", d: "Gapga mos kelishik shaklini tanlang.", gl: 'case', c: ['#d6344f', '#e0551f'], xp: 55, run: () => gQuiz(GAMES.ru[0], shuf(GD.case).slice(0, 10).map(x => ({ q: `<div class="g-sent">${esc(x[0])}</div>`, o: x[1], a: x[2], w: x[3] })), { sec: 15 }) },
    { id: 'ru-cyr', n: "Kirill chaqmog'i", sk: "Kirill alifbosi", d: "Tovushga mos harfni tez toping.", gl: 'cyr', c: ['#6d3df0', '#d63fa5'], xp: 45, run: () => gQuiz(GAMES.ru[1], shuf(GD.cyr).slice(0, 14).map(x => { const rev = Math.random() < .35, bad = shuf(GD.cyr.filter(y => y[0] !== x[0])).slice(0, 3); return rev ? { q: `<div class="g-big">${x[1]}</div><p>Bu harf qaysi tovush?</p>`, o: shuf([x[0], ...bad.map(b => b[0])]), a: -1, ans: x[0], w: `${x[1]} = «${x[0]}»`, say: x[1] } : { q: `<div class="g-big">${x[0]}</div><p>Bu tovushga qaysi harf mos?</p>`, o: shuf([x[1], ...bad.map(b => b[1])]), a: -1, ans: x[1], w: `«${x[0]}» = ${x[1]}` }; }), { sec: 8, big: true }) },
    { id: 'ru-anag', n: "Harf jumbog'i", sk: "So'z tuzilishi", d: "Aralash harflardan rus so'zini tuzing.", gl: 'anag', c: ['#f59e0b', '#d6344f'], xp: 45, run: () => gAnag(GAMES.ru[2]) },
    { id: 'ru-build', n: "Gap quruvchi", sk: "Gap tuzilishi", d: "Rus gapini to'g'ri tartibda yig'ing.", gl: 'build', c: ['#0e9f8a', '#2457e6'], xp: 50, run: () => gBuild(GAMES.ru[3], GD.sentRu.map(s => ({ t: s[0].split(' '), uz: s[1] })), false) },
    { id: 'ru-rain', n: "Слова-дождь", sk: "Lug'at tezligi", d: "Rus so'zining tarjimasini tuting.", gl: 'rain', c: ['#06b6d4', '#3b82f6'], xp: 50, run: () => gRain(GAMES.ru[4], VOCAB.ru.map(v => ({ p: v[0], ok: v[1], say: v[0] })), VOCAB.ru.map(v => v[1])) },
    { id: 'ru-pairs', n: "So'z juftligi", sk: "Lug'at va xotira", d: "Rus so'zi va tarjimasini toping.", gl: 'pairs', c: ['#2457e6', '#6d3df0'], xp: 40, run: () => gMemory(GAMES.ru[5], VOCAB.ru, 6) }
  ],
  it: [
    { id: 'it-bug', n: "Xato ovchisi", sk: "Debug qilish", d: "Kodda xato bor qatorni toping.", gl: 'bug', c: ['#d6344f', '#7c3aed'], xp: 55, run: () => gQuiz(GAMES.it[0], shuf(GD.bug).slice(0, 8).map(x => ({ q: x.q, lines: x.lines, a: x.a, w: x.w })), { sec: 25 }) },
    { id: 'it-term', n: "Terminal missiyasi", sk: "Terminal va Git", d: "Vazifaga mos buyruqni tanlang.", gl: 'term', c: ['#0d9488', '#1e3a8a'], xp: 50, run: () => gQuiz(GAMES.it[1], shuf(GD.cmd).slice(0, 10).map(x => { const o = shuf(x[1].map((t, k) => [t, k === x[2]])); return { q: `<div class="g-sent">${esc(x[0])}</div>`, o: o.map(z => z[0]), a: o.findIndex(z => z[1]), w: `To'g'ri buyruq: ${x[1][x[2]]}` }; }), { sec: 15, mono: true }) },
    { id: 'it-bin', n: "Ikkilik ustasi", sk: "Sanoq tizimlari (0 va 1)", d: "Sonlarni ikkilik ko'rinishga o'tkazing.", gl: 'bin', c: ['#0ea5e9', '#6366f1'], xp: 50, run: () => gBin(GAMES.it[2]) },
    { id: 'it-out', n: "Kod natijasi", sk: "Kodni o'qish", d: "Kod nima chiqarishini oldindan ayting.", gl: 'out', c: ['#f59e0b', '#ef4444'], xp: 55, run: () => gQuiz(GAMES.it[3], shuf(GD.out).slice(0, 10).map(x => ({ q: `<p>Bu kod nima chiqaradi?</p><pre class="g-code static">${esc(x.c)}</pre>`, o: x.o, a: x.a, w: x.w })), { sec: 20, mono: true }) },
    { id: 'it-asm', n: "Kod yig'uvchi", sk: "Algoritmik fikrlash", d: "Aralash qatorlardan ishlaydigan dastur tuzing.", gl: 'asm', c: ['#8b5cf6', '#06b6d4'], xp: 55, run: () => gBuild(GAMES.it[4], GD.asm.map(x => ({ t: x.l, uz: x.n })), true) },
    { id: 'it-catch', n: "Termin tutqich", sk: "IT terminlari", d: "IT terminining ma'nosini tuting.", gl: 'catch', c: ['#10b981', '#2457e6'], xp: 50, run: () => gRain(GAMES.it[5], VOCAB.it.map(v => ({ p: v[0], ok: v[1], say: v[0] })), VOCAB.it.map(v => v[1])) }
  ]
};
const gLocked = k => k >= GAME_LIM[plan()];

/* =====================================================================
   v7: YANA 24 TA O'YIN (har yo'nalishga +8): jami 14 tadan
   Free — 3 ta, Pro — 8 ta, Premium — 14 ta
   ===================================================================== */
Object.assign(GLY, {
  emoji: '<text x="32" y="44" text-anchor="middle" font-size="38">🍎</text>',
  ear: '<path d="M20 30a12 12 0 1 1 24 0c0 8-8 10-8 17a6 6 0 0 1-12 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M28 30a4 4 0 0 1 8 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
  opp: '<path d="M10 24h34l-8-8M54 42H20l8 8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  prep: '<rect x="8" y="36" width="48" height="10" rx="3" fill="#fff"/><circle cx="32" cy="22" r="9" fill="#ffffffcc"/>',
  verb: '<path d="M10 44l14-26 10 16 8-10 12 20z" fill="#fff"/>',
  tf: '<path d="M10 34l9 9 16-22" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 16l14 14M54 16L40 30" stroke="#ffffffcc" stroke-width="5" stroke-linecap="round"/>',
  num: '<text x="32" y="44" text-anchor="middle" font-size="34" font-weight="800" fill="#fff" font-family="Lexend,Arial">123</text>',
  gate: '<path d="M8 20h14M8 44h14M22 12v40c20 0 28-8 34-20-6-12-14-20-34-20z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M56 32h6" stroke="#fff" stroke-width="3"/>',
  shield: '<path d="M32 6l22 8v16c0 14-9 24-22 28C19 54 10 44 10 30V14z" fill="#fff"/><path d="M22 32l8 8 14-16" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  db: '<ellipse cx="32" cy="16" rx="20" ry="8" fill="#fff"/><path d="M12 16v32c0 5 9 8 20 8s20-3 20-8V16" fill="#ffffffaa"/><path d="M12 32c0 5 9 8 20 8s20-3 20-8" fill="none" stroke="currentColor" stroke-width="3"/>',
  net: '<circle cx="32" cy="14" r="7" fill="#fff"/><circle cx="12" cy="48" r="7" fill="#fff"/><circle cx="52" cy="48" r="7" fill="#fff"/><path d="M28 20L16 42M36 20l12 22M19 48h26" stroke="#fff" stroke-width="3.5"/>',
  web: '<rect x="6" y="10" width="52" height="44" rx="7" fill="#fff"/><path d="M6 22h52" stroke="currentColor" stroke-width="3"/><text x="32" y="44" text-anchor="middle" font-size="20" font-weight="800" fill="currentColor" font-family="monospace">&lt;/&gt;</text>',
  py: '<text x="32" y="42" text-anchor="middle" font-size="26" font-weight="800" fill="#fff" font-family="monospace">3.14</text>',
  gen: '<circle cx="32" cy="32" r="8" fill="#fff"/><path d="M32 6v8M32 50v8M6 32h8M50 32h8M14 14l6 6M44 44l6 6M50 14l-6 6M20 44l-6 6" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'
});
const mkQ = (q, right, wrong, w, x) => { const o = shuf([right, ...wrong]); return Object.assign({ q, o, a: o.indexOf(right), w }, x || {}); };
const poolOf = (arr, k, n, not) => shuf(arr.map(x => x[k]).filter(v => v !== not)).slice(0, n);
const replay = (s, l) => `<button class="btn ghost sm" data-act="speak" data-s="${esc(s)}" data-l="${l}">🔊 Qayta eshitish</button>`;
const TF = [['✓ To\'g\'ri', '✗ Xato']];
const tfQ = (txt, ok, w) => ({ q: `<div class="g-sent">${esc(txt)}</div>`, o: ["✓ To'g'ri", "✗ Xato"], a: ok ? 0 : 1, w });

const GD2 = {
  emEn: [['🍎', 'apple'], ['🍌', 'banana'], ['🚗', 'car'], ['🏠', 'house'], ['🐱', 'cat'], ['🐶', 'dog'], ['📚', 'books'], ['⏰', 'clock'], ['☀️', 'sun'], ['🌧️', 'rain'], ['🍞', 'bread'], ['🥛', 'milk'], ['✈️', 'airplane'], ['🚲', 'bicycle'], ['🌳', 'tree'], ['🎂', 'cake'], ['🔑', 'key'], ['📱', 'phone'], ['🍕', 'pizza'], ['🌙', 'moon'], ['🎁', 'gift'], ['👟', 'shoes']],
  emRu: [['🍎', 'яблоко'], ['🍌', 'банан'], ['🚗', 'машина'], ['🏠', 'дом'], ['🐱', 'кошка'], ['🐶', 'собака'], ['📚', 'книги'], ['⏰', 'часы'], ['☀️', 'солнце'], ['🌧️', 'дождь'], ['🍞', 'хлеб'], ['🥛', 'молоко'], ['✈️', 'самолёт'], ['🚲', 'велосипед'], ['🌳', 'дерево'], ['🎂', 'торт'], ['🔑', 'ключ'], ['📱', 'телефон'], ['🍕', 'пицца'], ['🌙', 'луна'], ['🎁', 'подарок'], ['👟', 'кроссовки']],
  wEn: [['teacher', "o'qituvchi"], ['window', 'deraza'], ['school', 'maktab'], ['friend', "do'st"], ['brother', 'aka/uka'], ['sister', 'opa/singil'], ['morning', 'ertalab'], ['evening', 'kechqurun'], ['kitchen', 'oshxona'], ['street', "ko'cha"], ['market', 'bozor'], ['doctor', 'shifokor'], ['mountain', "tog'"], ['river', 'daryo'], ['winter', 'qish'], ['summer', 'yoz'], ['happy', 'xursand'], ['tired', 'charchagan'], ['hungry', 'och'], ['beautiful', "go'zal"], ['quickly', 'tez'], ['always', 'doim'], ['borrow', 'qarz olmoq'], ['travel', 'sayohat qilmoq'], ['library', 'kutubxona'], ['computer', 'kompyuter'], ['yesterday', 'kecha'], ['tomorrow', 'ertaga']],
  wRu: [['учитель', "o'qituvchi"], ['окно', 'deraza'], ['школа', 'maktab'], ['друг', "do'st"], ['брат', 'aka/uka'], ['сестра', 'opa/singil'], ['утро', 'ertalab'], ['вечер', 'kechqurun'], ['кухня', 'oshxona'], ['улица', "ko'cha"], ['рынок', 'bozor'], ['врач', 'shifokor'], ['гора', "tog'"], ['река', 'daryo'], ['зима', 'qish'], ['лето', 'yoz'], ['весёлый', 'quvnoq'], ['усталый', 'charchagan'], ['голодный', 'och'], ['красивый', "go'zal"], ['быстро', 'tez'], ['всегда', 'doim'], ['работа', 'ish'], ['семья', 'oila'], ['вчера', 'kecha'], ['завтра', 'ertaga'], ['библиотека', 'kutubxona'], ['компьютер', 'kompyuter']],
  opEn: [['hot', 'cold'], ['big', 'small'], ['fast', 'slow'], ['happy', 'sad'], ['open', 'close'], ['old', 'young'], ['early', 'late'], ['easy', 'difficult'], ['clean', 'dirty'], ['full', 'empty'], ['strong', 'weak'], ['rich', 'poor'], ['light', 'dark'], ['near', 'far'], ['always', 'never'], ['beautiful', 'ugly'], ['buy', 'sell'], ['love', 'hate']],
  opRu: [['большой', 'маленький'], ['горячий', 'холодный'], ['быстро', 'медленно'], ['хороший', 'плохой'], ['новый', 'старый'], ['открыть', 'закрыть'], ['начало', 'конец'], ['день', 'ночь'], ['высокий', 'низкий'], ['далеко', 'близко'], ['лёгкий', 'трудный'], ['правда', 'ложь'], ['светлый', 'тёмный'], ['друг', 'враг'], ['входить', 'выходить'], ['много', 'мало']],
  prEn: [["The book is ___ the table.", 'on', ['in', 'at', 'to'], "Yuzada turgan narsa: on the table."], ["I wake up ___ 7 o'clock.", 'at', ['in', 'on', 'by'], "Aniq vaqt oldidan «at»."], ["She was born ___ 1998.", 'in', ['on', 'at', 'of'], "Yil oldidan «in»."], ["We go to school ___ bus.", 'by', ['with', 'on', 'in'], "Transport vositasi: by bus."], ["He is afraid ___ dogs.", 'of', ['from', 'at', 'for'], "afraid of — qo'rqmoq."], ["I'm interested ___ music.", 'in', ['on', 'at', 'for'], "interested in."], ["Wait ___ me!", 'for', ['to', 'at', 'on'], "wait for — kutmoq."], ["She is good ___ maths.", 'at', ['in', 'on', 'with'], "good at — biror narsada kuchli."], ["See you ___ Monday.", 'on', ['at', 'in', 'by'], "Hafta kunlari oldidan «on»."], ["Listen ___ the teacher.", 'to', ['at', 'for', 'on'], "listen to."], ["He walked ___ the bridge.", 'across', ['in', 'at', 'on'], "across — bir tomondan ikkinchisiga."], ["The cat is ___ the box.", 'under', ['between', 'to', 'of'], "under — ostida."], ["I'll finish ___ Friday.", 'by', ['on', 'in', 'to'], "by — ... gacha (muddat)."], ["We live ___ Tashkent.", 'in', ['on', 'at', 'to'], "Shahar oldidan «in»."]],
  irr: [['go', 'went'], ['see', 'saw'], ['buy', 'bought'], ['eat', 'ate'], ['take', 'took'], ['write', 'wrote'], ['bring', 'brought'], ['teach', 'taught'], ['think', 'thought'], ['drink', 'drank'], ['sing', 'sang'], ['begin', 'began'], ['know', 'knew'], ['give', 'gave'], ['run', 'ran'], ['sleep', 'slept'], ['speak', 'spoke'], ['fly', 'flew'], ['forget', 'forgot'], ['find', 'found']],
  tfEn: [["He don't like tea.", 0, "He/She/It bilan «doesn't»: He doesn't like tea."], ["She has two brothers.", 1, "To'g'ri."], ["I am agree with you.", 0, "To'g'ri: I agree with you (am kerak emas)."], ["There are many people in the park.", 1, "To'g'ri."], ["They was happy.", 0, "They bilan «were»."], ["We have lunch at noon.", 1, "To'g'ri."], ["I have 20 years old.", 0, "To'g'ri: I am 20 years old."], ["She can sings well.", 0, "can dan keyin fe'l asosiy shaklda: can sing."], ["Everyone is here.", 1, "To'g'ri: everyone — birlik."], ["I look forward to seeing you.", 1, "To'g'ri: look forward to + -ing."], ["Much people came.", 0, "Sanaladigan ot bilan «many»: many people."], ["He goes to school by foot.", 0, "To'g'ri: on foot."]],
  gen: [['стол', 0], ['книга', 1], ['окно', 2], ['мама', 1], ['дом', 0], ['море', 2], ['школа', 1], ['город', 0], ['дерево', 2], ['ручка', 1], ['учитель', 0], ['неделя', 1], ['имя', 2], ['день', 0], ['машина', 1], ['молоко', 2], ['телефон', 0], ['семья', 1], ['письмо', 2], ['друг', 0]],
  vbRu: [['Я ___ книгу. (читать)', 'читаю', ['читает', 'читаешь', 'читают'], 'я → -ю: читаю.'], ['Ты ___ письмо. (писать)', 'пишешь', ['пишу', 'пишет', 'пишем'], 'ты → -шь: пишешь.'], ['Он ___ по-русски. (говорить)', 'говорит', ['говорю', 'говоришь', 'говорят'], 'он → -ит: говорит.'], ['Мы ___ домой. (идти)', 'идём', ['идёт', 'идут', 'иду'], 'мы → идём.'], ['Они ___ в Ташкенте. (жить)', 'живут', ['живёт', 'живём', 'живу'], 'они → -ут: живут.'], ['Вы ___ его? (знать)', 'знаете', ['знаешь', 'знают', 'знаю'], 'вы → -ете: знаете.'], ['Я ___ маму. (любить)', 'люблю', ['любит', 'любишь', 'любим'], 'я → люблю (б → бл).'], ['Она ___ . (спать)', 'спит', ['спишь', 'спят', 'сплю'], 'она → спит.'], ['Мы ___ уроки. (делать)', 'делаем', ['делает', 'делают', 'делаю'], 'мы → -ем: делаем.'], ['Они ___ пить. (хотеть)', 'хотят', ['хочет', 'хотим', 'хочу'], 'они → хотят.'], ['Ты ___ чай. (пить)', 'пьёшь', ['пьют', 'пью', 'пьём'], 'ты → пьёшь.'], ['Я ___ хлеб. (есть)', 'ем', ['ешь', 'ест', 'едим'], 'я → ем.']],
  prRu: [['Я иду ___ магазин.', 'в', ['на', 'у', 'из'], 'Куда? в магазин.'], ['Книга лежит ___ столе.', 'на', ['в', 'у', 'из'], 'На поверхности: на столе.'], ['Я живу ___ Ташкенте.', 'в', ['на', 'к', 'от'], 'Где? в городе.'], ['Мы едем ___ работу.', 'на', ['в', 'к', 'из'], 'на работу.'], ['Он идёт ___ другу.', 'к', ['у', 'от', 'на'], 'К кому? к другу.'], ['Это подарок ___ мамы.', 'для', ['из', 'у', 'в'], 'Подарок для мамы.'], ['Я учусь ___ университете.', 'в', ['на', 'у', 'по'], 'в университете.'], ['Мы были ___ концерте.', 'на', ['в', 'к', 'из'], 'на концерте.'], ['Я приехал ___ Москвы.', 'из', ['в', 'на', 'к'], 'Откуда? из Москвы.'], ['Кошка сидит ___ столом.', 'под', ['над', 'на', 'за'], 'под столом.'], ['Он стоит ___ окна.', 'у', ['в', 'к', 'о'], 'у окна — yonida.']],
  tfRu: [['Я люблю чай.', 1, "To'g'ri."], ['Она читает книга.', 0, 'To\'g\'ri: читает книгу (Vinitelniy).'], ['Мы живём в Ташкент.', 0, 'Где? в Ташкенте (Predlojniy).'], ['У меня есть брат.', 1, "To'g'ri."], ['Он идёт в школа.', 0, 'В школу (Vinitelniy).'], ['Это мой книга.', 0, 'Книга — ж.р.: моя книга.'], ['Я не знаю.', 1, "To'g'ri."], ['Они работает.', 0, 'Они работают.'], ['Как тебя зовут?', 1, "To'g'ri."], ['Мне 21 годов.', 0, 'Мне 21 год.'], ['Мне 20 лет.', 1, "To'g'ri."], ['Я хочу пить воду.', 1, "To'g'ri."]],
  gates: [['AND', (a, b) => a & b, 'AND: ikkalasi 1 bo\'lsa 1.'], ['OR', (a, b) => a | b, 'OR: kamida bittasi 1 bo\'lsa 1.'], ['XOR', (a, b) => a ^ b, 'XOR: qiymatlar har xil bo\'lsa 1.'], ['NAND', (a, b) => 1 - (a & b), 'NAND = AND ning teskarisi.'], ['NOR', (a, b) => 1 - (a | b), 'NOR = OR ning teskarisi.']],
  py: [['type(3.14)', "<class 'float'>", ["<class 'int'>", "<class 'str'>", "<class 'bool'>"], 'Kasrli son — float.'], ["type('5')", "<class 'str'>", ["<class 'int'>", "<class 'float'>", "<class 'list'>"], 'Qo\'shtirnoq ichidagi — matn (str).'], ['type(True)', "<class 'bool'>", ["<class 'int'>", "<class 'str'>", "<class 'NoneType'>"], 'True/False — bool.'], ['type([1, 2])', "<class 'list'>", ["<class 'tuple'>", "<class 'dict'>", "<class 'set'>"], 'Kvadrat qavs — list.'], ['type((1, 2))', "<class 'tuple'>", ["<class 'list'>", "<class 'dict'>", "<class 'set'>"], 'Oddiy qavs — tuple.'], ["type({'a': 1})", "<class 'dict'>", ["<class 'set'>", "<class 'list'>", "<class 'tuple'>"], 'Kalit: qiymat — dict.'], ["len('salom')", '5', ['4', '6', '3'], 'Harflar soni: 5.'], ['10 // 3', '3', ['3.33', '4', '1'], '// — butun bo\'lish.'], ['10 % 3', '1', ['3', '0', '2'], '% — qoldiq.'], ['2 ** 3', '8', ['6', '5', '9'], '** — daraja.'], ["'ab' + 'cd'", "'abcd'", ["'ab cd'", "'cdab'", 'xato'], 'Matnlar birlashadi.'], ['bool(0)', 'False', ['True', '0', 'None'], '0 — False.'], ['max([4, 9, 2])', '9', ['4', '2', '15'], 'Eng katta son.'], ['"hi".upper()', "'HI'", ["'hi'", "'Hi'", 'xato'], 'upper() — katta harf.']],
  tfIt: [['HTML — dasturlash tili emas, belgilash tili.', 1, "To'g'ri."], ['CPU — kompyuterning doimiy xotirasi.', 0, 'CPU — protsessor (hisoblaydi). Xotira — RAM/SSD.'], ["RAM o'chirilganda ma'lumotlar saqlanib qoladi.", 0, 'RAM vaqtinchalik xotira: o\'chsa, yo\'qoladi.'], ['1 bayt = 8 bit.', 1, "To'g'ri."], ['Git — versiyalarni boshqarish tizimi.', 1, "To'g'ri."], ['JavaScript va Java — bir xil til.', 0, 'Bular boshqa-boshqa tillar.'], ['SSD odatda HDD dan tezroq.', 1, "To'g'ri."], ['Parolni hammaga aytish xavfsiz.', 0, 'Parol — maxfiy.'], ["Ikkilik tizimda faqat 0 va 1 ishlatiladi.", 1, "To'g'ri."], ['CSS sahifaga dizayn (ko\'rinish) beradi.', 1, "To'g'ri."], ["SQL — ma'lumotlar bazasi bilan ishlash tili.", 1, "To'g'ri."], ['Linux — brauzer nomi.', 0, 'Linux — operatsion tizim.'], ['HTTPS — HTTP ning xavfsiz (shifrlangan) versiyasi.', 1, "To'g'ri."], ['Wi-Fi — faqat kabel orqali ishlaydi.', 0, 'Wi-Fi — simsiz.']],
  web: [['Eng katta sarlavha tegi qaysi?', '<h1>', ['<head>', '<title>', '<big>'], 'h1 — eng katta sarlavha.'], ['Havola yaratish tegi?', '<a>', ['<link>', '<href>', '<url>'], '<a href="...">.'], ["Rasm qo'yish tegi?", '<img>', ['<image>', '<pic>', '<src>'], '<img src="...">.'], ['Matn rangini o\'zgartiradigan CSS xossasi?', 'color', ['text-style', 'font-color', 'foreground'], 'color: red;'], ['Fon rangi uchun CSS xossasi?', 'background-color', ['bgcolor', 'color-bg', 'fill'], 'background-color.'], ['Nuqtali ro\'yxat tegi?', '<ul>', ['<ol>', '<li>', '<list>'], 'ul — unordered list.'], ['Sahifadagi elementni JS bilan topish?', 'document.querySelector()', ['page.find()', 'window.get()', 'html.select()'], 'querySelector().'], ['Yangi qatorga o\'tish tegi?', '<br>', ['<nl>', '<lb>', '<line>'], 'br — break.'], ['Matn kiritish maydoni?', '<input>', ['<text>', '<field>', '<write>'], '<input type="text">.'], ['CSS da sinf (class) selektori?', '.nom', ['#nom', '*nom', '@nom'], 'Nuqta — class.'], ['CSS da id selektori?', '#nom', ['.nom', '&nom', '$nom'], '# — id.'], ['Elementlarni qator qilib joylash tizimi?', 'Flexbox', ['Floatbox', 'Rowbox', 'Linebox'], 'display: flex.']],
  sec: [['Sizga «Kartangiz bloklandi, linkni bosing» degan SMS keldi. Nima qilasiz?', 'Linkni bosmay, bankka rasmiy raqam orqali bog\'lanaman', ['Linkni bosib, karta raqamini kiritaman', 'SMS dagi raqamga qo\'ng\'iroq qilaman', 'Do\'stlarimga yuboraman'], 'Fishing: ishonchsiz linklarni bosmang.'], ['Eng xavfsiz parol qaysi?', 'T7!kq9#Lm2vR', ['12345678', 'ali2005', 'password'], 'Uzun, aralash belgili parol xavfsiz.'], ['2 bosqichli himoya (2FA) nima?', 'Parolga qo\'shimcha tasdiqlash kodi', ['Ikkita parol yozish', 'Ikkita kompyuter', 'Parolni ikki marta kiritish'], '2FA — qo\'shimcha qatlam.'], ['Noma\'lum fayl kelsa (.exe) nima qilasiz?', 'Ochmayman, o\'chiraman', ['Darhol ochaman', 'Hammaga yuboraman', 'Antivirusni o\'chiraman'], 'Noma\'lum fayl — xavf.'], ['Ochiq Wi-Fi da bank ilovasi?', 'Xavfli — o\'zimning mobil internetdan foydalanaman', ['Xavfsiz', 'Faqat tunda xavfsiz', 'Faqat kompyuterda xavfsiz'], 'Ochiq tarmoqda ma\'lumotlar o\'g\'irlanishi mumkin.'], ['Kimdir SMS kodingizni so\'rasa?', 'Hech kimga aytmayman', ['Bankdan bo\'lsa aytaman', 'Do\'stimga aytaman', 'Rasmga olib yuboraman'], 'SMS kod — faqat sizniki.'], ['HTTPS dagi qulf belgisi nimani bildiradi?', 'Ulanish shifrlangan', ['Sayt 100% xavfsiz', 'Sayt bepul', 'Sayt tez'], 'Qulf — shifrlash, lekin saytning halolligi kafolat emas.'], ['Zaxira nusxa (backup) nima uchun kerak?', 'Ma\'lumot yo\'qolsa tiklash uchun', ['Kompyuterni tezlashtirish', 'Internetni tezlashtirish', 'Parolni almashtirish'], 'Backup — xavfsizlik tarmog\'i.']],
  sql: [['Jadvaldan barcha ma\'lumotni olish?', 'SELECT * FROM users;', ['GET ALL users;', 'OPEN users;', 'SHOW users ALL;'], 'SELECT * FROM jadval.'], ['Yangi qator qo\'shish?', 'INSERT INTO', ['ADD ROW', 'PUT INTO', 'NEW ROW'], 'INSERT INTO.'], ['Mavjud ma\'lumotni o\'zgartirish?', 'UPDATE', ['CHANGE', 'MODIFY', 'ALTER ROW'], 'UPDATE ... SET ...'], ['Qatorni o\'chirish?', 'DELETE FROM', ['REMOVE FROM', 'DROP ROW', 'CUT FROM'], 'DELETE FROM ... WHERE ...'], ['Shart qo\'yish?', 'WHERE', ['IF', 'WHEN', 'ONLY'], 'WHERE — filtr.'], ['Natijani saralash?', 'ORDER BY', ['SORT BY', 'ARRANGE', 'GROUP'], 'ORDER BY ustun.'], ['Qatorlar sonini hisoblash?', 'COUNT(*)', ['SUM(*)', 'TOTAL()', 'LEN(*)'], 'COUNT(*).'], ['Ikki jadvalni bog\'lash?', 'JOIN', ['MERGE', 'LINK', 'TIE'], 'JOIN ... ON ...'], ['Guruhlab hisoblash?', 'GROUP BY', ['SPLIT BY', 'ORDER BY', 'UNION'], 'GROUP BY.'], ['Takrorlanmas qiymatlar?', 'DISTINCT', ['UNIQUE ONLY', 'SINGLE', 'DIFF'], 'SELECT DISTINCT.']],
  net: [['443-port qaysi protokolga tegishli?', 'HTTPS', ['HTTP', 'FTP', 'SSH'], '443 — HTTPS, 80 — HTTP.'], ['DNS nima qiladi?', 'Domen nomini IP manzilga aylantiradi', ['Faylni arxivlaydi', 'Parolni shifrlaydi', 'Sahifani chop etadi'], 'DNS — internet telefon daftari.'], ['Router vazifasi?', 'Tarmoqlarni bir-biriga ulaydi', ['Fayl saqlaydi', 'Ovoz yozadi', 'Dastur yozadi'], 'Router — yo\'l tanlovchi.'], ['HTTP 404 nimani bildiradi?', 'Sahifa topilmadi', ['Muvaffaqiyatli', 'Server o\'chdi', 'Ruxsat yo\'q'], '404 — Not Found.'], ['HTTP 200 nimani bildiradi?', 'Hammasi joyida (OK)', ['Topilmadi', 'Xato', 'Yo\'naltirildi'], '200 — OK.'], ['localhost IP manzili?', '127.0.0.1', ['192.168.1.1', '8.8.8.8', '255.255.255.0'], '127.0.0.1 — o\'z kompyuteringiz.'], ['VPN nima uchun?', 'Ulanishni shifrlash va yashirish', ['Kompyuterni tozalash', 'Fayl yuklash tezligini oshirish', 'Rasmni tahrirlash'], 'VPN — himoyalangan tunnel.'], ['ping buyrug\'i nima qiladi?', 'Ulanishni tekshiradi', ['Faylni o\'chiradi', 'Parolni topadi', 'Sahifani yuklaydi'], 'ping — javob vaqtini o\'lchaydi.'], ['IP manzil nima?', 'Qurilmaning tarmoqdagi manzili', ['Foydalanuvchi paroli', 'Fayl nomi', 'Brauzer turi'], 'IP — manzil.'], ['Wi-Fi nima?', 'Simsiz tarmoq texnologiyasi', ['Dasturlash tili', 'Operatsion tizim', 'Antivirus'], 'Wi-Fi — simsiz.']],
  algo: [{ n: 'Eng katta sonni topish', l: ['nums = [3, 9, 4]', 'big = nums[0]', 'for n in nums:', '    if n > big:', '        big = n', 'print(big)'] }, { n: 'Faktorial funksiyasi', l: ['def fact(n):', '    r = 1', '    for i in range(1, n + 1):', '        r = r * i', '    return r', 'print(fact(5))'] }, { n: 'Juft sonlarni sanash', l: ['count = 0', 'for i in range(10):', '    if i % 2 == 0:', '        count += 1', 'print(count)'] }, { n: "So'zni teskari yozish", l: ['s = input("So\'z: ")', 'print(s[::-1])'] }, { n: 'Yig\'indi hisoblash', l: ['total = 0', 'for i in range(1, 6):', '    total += i', 'print(total)'] }, { n: 'Parol uzunligini tekshirish', l: ['pw = input("Parol: ")', 'if len(pw) >= 8:', '    print("Yaxshi")', 'else:', '    print("Qisqa")'] }, { n: "Ro'yxatni saralash", l: ['a = [5, 2, 8, 1]', 'a.sort()', 'print(a)'] }, { n: 'Sonning juft-toqligi', l: ['n = int(input())', 'if n % 2 == 0:', '    print("juft")', 'else:', '    print("toq")'] }]
};
const spkL = tr => tr === 'ru' ? 'ru-RU' : 'en-US';
const numItems = (tr, N) => Array.from({ length: N }, (_, i) => { const hi = i < 3 ? 20 : i < 6 ? 100 : 1000, n = 1 + Math.floor(Math.random() * hi), bad = new Set(); while (bad.size < 3) { const d = Math.max(1, n + Math.floor(Math.random() * 21) - 10); if (d !== n) bad.add(d); } const o = shuf([n, ...bad]).map(String);
  return { q: `<p>Eshiting va sonni toping</p><div class="g-big sp">🔊</div>${replay(String(n), spkL(tr))}`, o, a: o.indexOf(String(n)), w: `${n}`, say: String(n) }; });
const gateItems = N => Array.from({ length: N }, () => { const g = GD2.gates[Math.floor(Math.random() * 5)], a = Math.round(Math.random()), b = Math.round(Math.random()), r = g[1](a, b); return { q: `<p>Mantiq darvozasi:</p><div class="g-big sp mono">${a} ${g[0]} ${b} = ?</div>`, o: ['0', '1'], a: r, w: `${a} ${g[0]} ${b} = ${r}. ${g[2]}` }; }).concat([{ q: `<p>NOT darvozasi:</p><div class="g-big sp mono">NOT 1 = ?</div>`, o: ['0', '1'], a: 0, w: 'NOT — teskarisi.' }, { q: `<p>NOT darvozasi:</p><div class="g-big sp mono">NOT 0 = ?</div>`, o: ['0', '1'], a: 1, w: 'NOT — teskarisi.' }]);
const topicBanks = {
  en: [[['apple', 'olma'], ['bread', 'non'], ['milk', 'sut'], ['rice', 'guruch'], ['meat', "go'sht"], ['egg', 'tuxum'], ['cheese', 'pishloq'], ['water', 'suv'], ['tea', 'choy'], ['soup', "sho'rva"]], [['dog', 'it'], ['cat', 'mushuk'], ['horse', 'ot'], ['bird', 'qush'], ['fish', 'baliq'], ['cow', 'sigir'], ['sheep', "qo'y"], ['lion', 'sher'], ['rabbit', 'quyon'], ['wolf', "bo'ri"]], [['doctor', 'shifokor'], ['teacher', "o'qituvchi"], ['driver', 'haydovchi'], ['farmer', 'dehqon'], ['nurse', 'hamshira'], ['cook', 'oshpaz'], ['pilot', 'uchuvchi'], ['police', 'politsiya'], ['singer', 'xonanda'], ['builder', 'quruvchi']], [['head', 'bosh'], ['hand', "qo'l"], ['eye', "ko'z"], ['ear', 'quloq'], ['nose', 'burun'], ['mouth', "og'iz"], ['leg', 'oyoq'], ['hair', 'soch'], ['tooth', 'tish'], ['heart', 'yurak']]],
  ru: [[['яблоко', 'olma'], ['хлеб', 'non'], ['молоко', 'sut'], ['рис', 'guruch'], ['мясо', "go'sht"], ['яйцо', 'tuxum'], ['сыр', 'pishloq'], ['вода', 'suv'], ['чай', 'choy'], ['суп', "sho'rva"]], [['собака', 'it'], ['кошка', 'mushuk'], ['лошадь', 'ot'], ['птица', 'qush'], ['рыба', 'baliq'], ['корова', 'sigir'], ['овца', "qo'y"], ['лев', 'sher'], ['заяц', 'quyon'], ['волк', "bo'ri"]], [['врач', 'shifokor'], ['учитель', "o'qituvchi"], ['водитель', 'haydovchi'], ['фермер', 'dehqon'], ['повар', 'oshpaz'], ['лётчик', 'uchuvchi'], ['певец', 'xonanda'], ['строитель', 'quruvchi'], ['продавец', 'sotuvchi'], ['художник', 'rassom']], [['голова', 'bosh'], ['рука', "qo'l"], ['глаз', "ko'z"], ['ухо', 'quloq'], ['нос', 'burun'], ['рот', "og'iz"], ['нога', 'oyoq'], ['волосы', 'soch'], ['зуб', 'tish'], ['сердце', 'yurak']]]
};
const qz = (g, items, o) => gQuiz(g, items, Object.assign({ sec: 15 }, o || {}));
const listenQ = (W, tr, N) => shuf(W).slice(0, N).map(w => { const o = shuf([w[1], ...poolOf(W, 1, 3, w[1])]); return { q: `<p>Eshiting va ma'nosini toping</p><div class="g-big sp">🔊</div>${replay(w[0], spkL(tr))}`, o, a: o.indexOf(w[1]), w: `${w[0]} = ${w[1]}`, say: w[0] }; });
const emojiQ = (E, N) => shuf(E).slice(0, N).map(e => { const o = shuf([e[1], ...poolOf(E, 1, 3, e[1])]); return { q: `<p>Bu nima?</p><div class="g-big sp" style="font-size:3.6rem">${e[0]}</div>`, o, a: o.indexOf(e[1]), w: e[1], say: e[1] }; });
const oppQ = (A, N) => shuf(A).slice(0, N).map(p => { const rev = Math.random() < .5, [x, y] = rev ? [p[1], p[0]] : p, o = shuf([y, ...poolOf(A.flat().map(v => [v]), 0, 3, y).filter(v => v !== x)].slice(0, 4)); return { q: `<p>Qarama-qarshi ma'noli so'z:</p><div class="g-big sp">${esc(x)}</div>`, o, a: o.indexOf(y), w: `${x} ↔ ${y}` }; });

GAMES.en.push(
  { id: 'en-emoji', n: "Rasmli so'zlar", sk: "Lug'at (rasm orqali)", d: "Rasmga qarab inglizcha so'zni toping.", gl: 'emoji', c: ['#f43f5e', '#f59e0b'], xp: 45, run: () => qz(GAMES.en[6], emojiQ(GD2.emEn, 10), { sec: 12, lang: 'en-US' }) },
  { id: 'en-listen', n: "Tinglab top", sk: "Listening", d: "So'zni eshiting va ma'nosini tanlang.", gl: 'ear', c: ['#0ea5e9', '#6366f1'], xp: 50, run: () => qz(GAMES.en[7], listenQ(GD2.wEn, 'en', 10), { sec: 14, lang: 'en-US' }) },
  { id: 'en-opp', n: "Antonim jangi", sk: "Qarama-qarshi ma'no", d: "Qarama-qarshi ma'noli so'zni toping.", gl: 'opp', c: ['#14b8a6', '#22c55e'], xp: 45, run: () => qz(GAMES.en[8], oppQ(GD2.opEn, 10), { sec: 10 }) },
  { id: 'en-prep', n: "Predlog ustasi", sk: "Predloglar (in/on/at)", d: "Gapga mos predlogni tanlang.", gl: 'prep', c: ['#8b5cf6', '#3b82f6'], xp: 55, run: () => qz(GAMES.en[9], shuf(GD2.prEn).slice(0, 10).map(x => mkQ(`<div class="g-sent">${esc(x[0]).replace('___', '<u>&nbsp;&nbsp;&nbsp;&nbsp;</u>')}</div>`, x[1], x[2], x[3])), { sec: 14, big: true }) },
  { id: 'en-irr', n: "Tartibsiz fe'llar", sk: "O'tgan zamon (Past Simple)", d: "Fe'lning o'tgan zamon shaklini toping.", gl: 'verb', c: ['#ef4444', '#a855f7'], xp: 55, run: () => qz(GAMES.en[10], shuf(GD2.irr).slice(0, 10).map(v => mkQ(`<p>«${v[0]}» fe'lining o'tgan zamon shakli:</p>`, v[1], [v[0] + 'ed', ...poolOf(GD2.irr, 1, 2, v[1])], `${v[0]} → ${v[1]}`)), { sec: 12 }) },
  { id: 'en-tf', n: "To'g'ri yoki xato?", sk: "Grammatik xatolar", d: "Gapda xato bormi? Tez aniqlang.", gl: 'tf', c: ['#22c55e', '#0ea5e9'], xp: 50, run: () => qz(GAMES.en[11], shuf(GD2.tfEn).slice(0, 10).map(x => tfQ(x[0], x[1], x[2])), { sec: 9 }) },
  { id: 'en-num', n: "Raqam eshituvchi", sk: "Sonlar (Listening)", d: "Aytilgan sonni eshitib toping.", gl: 'num', c: ['#f59e0b', '#ec4899'], xp: 45, run: () => qz(GAMES.en[12], numItems('en', 10), { sec: 12, lang: 'en-US', big: true }) },
  { id: 'en-topic', n: "Mavzuli xotira", sk: "Mavzu bo'yicha lug'at", d: "Oziq-ovqat, hayvonlar, kasblar, tana — juftlarni toping.", gl: 'pairs', c: ['#06b6d4', '#8b5cf6'], xp: 45, run: () => gMemory(GAMES.en[13], shuf(topicBanks.en)[0], 8) }
);
GAMES.ru.push(
  { id: 'ru-emoji', n: "Rasmli so'zlar", sk: "Lug'at (rasm orqali)", d: "Rasmga qarab ruscha so'zni toping.", gl: 'emoji', c: ['#f43f5e', '#f59e0b'], xp: 45, run: () => qz(GAMES.ru[6], emojiQ(GD2.emRu, 10), { sec: 12, lang: 'ru-RU' }) },
  { id: 'ru-listen', n: "Tinglab top", sk: "Аудирование", d: "Rus so'zini eshiting va ma'nosini tanlang.", gl: 'ear', c: ['#0ea5e9', '#6366f1'], xp: 50, run: () => qz(GAMES.ru[7], listenQ(GD2.wRu, 'ru', 10), { sec: 14, lang: 'ru-RU' }) },
  { id: 'ru-gen', n: "Jins ustasi", sk: "Род (он / она / оно)", d: "So'z qaysi jinsga mansubligini toping.", gl: 'gen', c: ['#d6344f', '#7c3aed'], xp: 50, run: () => qz(GAMES.ru[8], shuf(GD2.gen).slice(0, 12).map(x => ({ q: `<p>Bu so'z qaysi jinsda?</p><div class="g-big sp">${x[0]}</div>`, o: ['Erkak (он)', 'Ayol (она)', "O'rta (оно)"], a: x[1], w: `${x[0]} — ${['мужской', 'женский', 'средний'][x[1]]} род.`, say: x[0] })), { sec: 8 }) },
  { id: 'ru-verb', n: "Fe'l ustasi", sk: "Fe'l tuslanishi (спряжение)", d: "Fe'lni shaxsga mos tuslang.", gl: 'verb', c: ['#f59e0b', '#d6344f'], xp: 55, run: () => qz(GAMES.ru[9], shuf(GD2.vbRu).slice(0, 10).map(x => mkQ(`<div class="g-sent">${esc(x[0]).replace('___', '<u>&nbsp;&nbsp;&nbsp;&nbsp;</u>')}</div>`, x[1], x[2], x[3])), { sec: 14, big: true }) },
  { id: 'ru-prep', n: "Predlog ustasi", sk: "Predloglar (в / на / из…)", d: "Gapga mos predlogni tanlang.", gl: 'prep', c: ['#8b5cf6', '#2457e6'], xp: 55, run: () => qz(GAMES.ru[10], shuf(GD2.prRu).slice(0, 10).map(x => mkQ(`<div class="g-sent">${esc(x[0]).replace('___', '<u>&nbsp;&nbsp;&nbsp;&nbsp;</u>')}</div>`, x[1], x[2], x[3])), { sec: 12, big: true }) },
  { id: 'ru-tf', n: "To'g'ri yoki xato?", sk: "Grammatik xatolar", d: "Rus gapida xato bormi?", gl: 'tf', c: ['#22c55e', '#0ea5e9'], xp: 50, run: () => qz(GAMES.ru[11], shuf(GD2.tfRu).slice(0, 10).map(x => tfQ(x[0], x[1], x[2])), { sec: 9 }) },
  { id: 'ru-num', n: "Raqam eshituvchi", sk: "Числа (Аудирование)", d: "Aytilgan sonni eshitib toping.", gl: 'num', c: ['#f59e0b', '#ec4899'], xp: 45, run: () => qz(GAMES.ru[12], numItems('ru', 10), { sec: 12, lang: 'ru-RU', big: true }) },
  { id: 'ru-opp', n: "Antonimlar", sk: "Qarama-qarshi ma'no (антонимы)", d: "Qarama-qarshi ma'noli rus so'zini toping.", gl: 'opp', c: ['#14b8a6', '#22c55e'], xp: 45, run: () => qz(GAMES.ru[13], oppQ(GD2.opRu, 10), { sec: 10 }) }
);
GAMES.it.push(
  { id: 'it-gate', n: "Mantiq darvozalari", sk: "Mantiq (AND / OR / NOT)", d: "Mantiqiy ifoda natijasini toping.", gl: 'gate', c: ['#6366f1', '#06b6d4'], xp: 50, run: () => qz(GAMES.it[6], shuf(gateItems(8)).slice(0, 10), { sec: 10, big: true }) },
  { id: 'it-py', n: "Python qiymatlari", sk: "Python turlari va amallar", d: "Ifoda qiymati yoki turini toping.", gl: 'py', c: ['#facc15', '#2457e6'], xp: 55, run: () => qz(GAMES.it[7], shuf(GD2.py).slice(0, 10).map(x => mkQ(`<p>Natija nima?</p><pre class="g-code static">${esc(x[0])}</pre>`, x[1], x[2], x[3])), { sec: 16, mono: true }) },
  { id: 'it-tf', n: "IT: rost yoki yolg'on", sk: "IT asoslari", d: "IT haqidagi da'volar to'g'rimi?", gl: 'tf', c: ['#22c55e', '#0ea5e9'], xp: 50, run: () => qz(GAMES.it[8], shuf(GD2.tfIt).slice(0, 10).map(x => tfQ(x[0], x[1], x[2])), { sec: 10 }) },
  { id: 'it-web', n: "Veb arxitektori", sk: "HTML, CSS, JavaScript", d: "Teg, xossa yoki funksiyani toping.", gl: 'web', c: ['#f97316', '#e11d48'], xp: 55, run: () => qz(GAMES.it[9], shuf(GD2.web).slice(0, 10).map(x => mkQ(`<p>${esc(x[0])}</p>`, x[1], x[2], x[3])), { sec: 15, mono: true }) },
  { id: 'it-sec', n: "Kiber qalqon", sk: "Raqamli xavfsizlik", d: "Xavfli vaziyatda to'g'ri qaror qiling.", gl: 'shield', c: ['#0d9488', '#1e3a8a'], xp: 55, run: () => qz(GAMES.it[10], shuf(GD2.sec).slice(0, 8).map(x => mkQ(`<p>${esc(x[0])}</p>`, x[1], x[2], x[3])), { sec: 20 }) },
  { id: 'it-sql', n: "SQL missiyasi", sk: "Ma'lumotlar bazasi (SQL)", d: "Vazifaga mos SQL so'zini tanlang.", gl: 'db', c: ['#0ea5e9', '#7c3aed'], xp: 55, run: () => qz(GAMES.it[11], shuf(GD2.sql).slice(0, 10).map(x => mkQ(`<p>${esc(x[0])}</p>`, x[1], x[2], x[3])), { sec: 15, mono: true }) },
  { id: 'it-net', n: "Tarmoq kashfiyotchisi", sk: "Internet va tarmoqlar", d: "IP, DNS, HTTP va portlar bo'yicha bilimingizni sinang.", gl: 'net', c: ['#10b981', '#2457e6'], xp: 50, run: () => qz(GAMES.it[12], shuf(GD2.net).slice(0, 10).map(x => mkQ(`<p>${esc(x[0])}</p>`, x[1], x[2], x[3])), { sec: 16 }) },
  { id: 'it-algo', n: "Algoritm tartibi", sk: "Algoritmik fikrlash", d: "Aralash qatorlardan to'g'ri algoritm tuzing.", gl: 'asm', c: ['#8b5cf6', '#ec4899'], xp: 60, run: () => gBuild(GAMES.it[13], GD2.algo.map(x => ({ t: x.l, uz: x.n })), true) }
);

const GT = []; let GK = null;
function gameStop() { camStop(); signGameMode(false); GT.splice(0).forEach(t => { clearInterval(t); clearTimeout(t); }); if (GK) { document.removeEventListener('keydown', GK); GK = null; } }
const gT = (fn, ms, iv) => { const t = iv ? setInterval(fn, ms) : setTimeout(fn, ms); GT.push(t); return t; };
const gKeys = fn => { if (GK) document.removeEventListener('keydown', GK); GK = e => { if (e.target.tagName === 'INPUT' || e.ctrlKey || e.metaKey) return; fn(e); }; document.addEventListener('keydown', GK); };
function gamesHub() {
  const tr = track(), L = GAMES[tr], p = plan(), n = GAME_LIM[p], best = (me().flags.best ||= {});
  return `<div class="card gh rv z"><div class="gh-h"><div><h3 style="margin:0">🎮 ${T().name} o'yinlari</h3><p style="color:var(--muted);margin:4px 0 0">Har bir o'yin bilimingizni oshiradi va XP beradi. <b>${PLAN_NAME[p]}</b> tarifda <b>${n} ta</b> o'yin ochiq${p !== 'yearly' ? ` — ${p === 'free' ? "Pro'da 8 ta, Premium'da 14 ta" : "Premium'da 14 ta"}` : ''}.</p></div><span class="chip">${n}/${L.length} ochiq</span></div>
    <div class="gcards">${L.map((g, k) => { const lk = gLocked(k), need = lockTag('games', k); return `<button class="gcard ${lk ? 'lk' : ''}" style="--g1:${g.c[0]};--g2:${g.c[1]}" data-act="game" data-i="${k}" aria-label="${esc(g.n)}${lk ? ' — ' + need + ' tarifda ochiladi' : ''}">
      <span class="gtile">${gGlyph(g)}<i></i></span><span class="gtx"><b>${esc(g.n)}</b><small>${esc(g.sk)}</small><em>${esc(g.d)}</em></span>
      ${lk ? `<span class="glock"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>${need}</span>` : `<span class="gplay">▶ O'ynash${best[g.id] ? ` · 🏅 ${best[g.id]}%` : ''}</span>`}</button>`; }).join('')}</div>
    <div class="gcards" style="margin-top:12px">${signGameCard()}</div></div>`;
}
function gameOpen(k) {
  if (needLogin("O'yin o'ynash")) return;
  const g = k === 'sign' ? SIGN_GAME : GAMES[track()][k]; if (!g) return;
  if (k !== 'sign' && gLocked(k)) return paywall(`«${g.n}» o'yini ${lockTag('games', k)} tarifda ochiladi`, 'games', k);
  gameStop(); g.k = k;
  modal(`<div class="g-h" style="--g1:${g.c[0]};--g2:${g.c[1]}"><div class="g-ic">${gGlyph(g)}</div><div class="g-t"><span class="eyebrow">${esc(g.sk)}</span><h2>${esc(g.n)}</h2></div><div class="g-sc"><b id="gS">0</b><small>ball</small></div><button class="x" data-act="close" aria-label="Yopish">✕</button></div><div class="g-b" id="gB"></div>`, 'game');
  g.run();
}
function gScore(n) { const e = $('#gS'); if (e) { e.textContent = n; e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); } }
function gEnd(g, ok, total, note) {
  gameStop(); const pct = Math.round(ok / total * 100), u = me(), best = (u.flags.best ||= {}), prev = best[g.id] || 0, stars = pct >= 90 ? 3 : pct >= 60 ? 2 : pct >= 30 ? 1 : 0;
  const xp = Math.max(5, Math.round(g.xp * pct / 100)); if (pct > prev) best[g.id] = pct; u.flags.games = (u.flags.games || 0) + 1; if (g.gl === 'pairs' && pct >= 60) u.flags.mem = true; saveUsers(); award(xp);
  $('#gB').innerHTML = `<div class="g-end"><div class="g-stars">${[0, 1, 2].map(i => `<svg viewBox="0 0 24 24" class="${i < stars ? 'on' : ''}" style="--i:${i}"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>`).join('')}</div>
    <h3>${pct >= 90 ? 'Ajoyib natija!' : pct >= 60 ? 'Yaxshi!' : pct >= 30 ? 'Yomon emas, davom eting!' : 'Mashq qilsangiz, yaxshilanadi!'}</h3><p class="g-big2">${ok} / ${total} <small>(${pct}%)</small></p>${note ? `<p style="color:var(--muted)">${note}</p>` : ''}
    <p>+${Math.round(xp * XPM[plan()])} XP${pct > prev && prev ? ' · 🏅 Yangi rekord!' : ''}</p>
    <div class="stack" style="justify-content:center"><button class="btn" id="gAgain">🔄 Qayta o'ynash</button><button class="btn ghost" data-act="close">Mashq markaziga</button></div></div>`;
  $('#gAgain').onclick = () => { gameStop(); gameOpen(g.k); }; if (pct >= 60) confetti();
  dirty = true;
}
const gFb = (ok, t) => { const f = $('#gF'); if (f) { f.className = 'g-fb ' + (ok ? 'ok' : 'no'); f.innerHTML = `<b>${ok ? '✓ To\'g\'ri!' : '✗ Xato.'}</b> ${esc(t || '')}`; } };

/* ---------- 1. Viktorina (tezkor test) ---------- */
function gQuiz(g, items, o) {
  let i = 0, ok = 0, combo = 0, left = 0, done = false; const B = $('#gB'), N = items.length;
  const show = () => {
    const it = items[i]; done = false; left = o.sec; const tm = !noTimer();
    B.innerHTML = `<div class="g-top"><span>${i + 1} / ${N}</span><span class="cmb">${combo > 1 ? '🔥 ×' + combo : ''}</span></div>${tm ? '<div class="g-bar"><i id="gT"></i></div>' : ''}<div class="g-q">${it.q}</div>
    ${it.lines ? `<div class="g-code">${it.lines.map((l, k) => `<button class="cl" data-i="${k}" aria-label="${k + 1}-qator: ${esc(l)}"><em>${k + 1}</em><code>${esc(l)}</code></button>`).join('')}</div>` : `<div class="g-opts ${o.mono ? 'mono' : ''} ${o.big ? 'big' : ''}">${it.o.map((x, k) => `<button class="g-o" data-i="${k}"><kbd>${k + 1}</kbd><span>${esc(x)}</span></button>`).join('')}</div>`}
    <div class="g-fb" id="gF" aria-live="polite"></div><div class="g-nx"><button class="btn sm" id="gNx" hidden>Keyingisi →</button></div>`;
    $$('.g-o,.cl', B).forEach(b => b.onclick = () => ans(+b.dataset.i)); $('#gNx').onclick = next;
    if (it.say) speak(it.say, o.lang || 'ru-RU');
    if (tm) { const bar = $('#gT'); gT(() => { if (done) return; left -= .1; bar.style.width = Math.max(0, left / o.sec * 100) + '%'; bar.classList.toggle('low', left < o.sec * .3); if (left <= 0) ans(-2); }, 100, true); }
  };
  const ans = k => {
    if (done) return; done = true; gameStop(); gKeys(keys); const it = items[i];
    const right = it.ans !== undefined ? (it.o[k] === it.ans) : k === it.a, correct = it.ans !== undefined ? it.o.indexOf(it.ans) : it.a;
    $$('.g-o,.cl', B).forEach((b, j) => { b.disabled = true; if (j === correct) b.classList.add('ok'); else if (j === k) b.classList.add('no'); });
    if (right) { ok++; combo++; gScore(ok * 10 + Math.min(combo, 6) * 2); } else { combo = 0; }
    gFb(right, (k === -2 ? 'Vaqt tugadi. ' : '') + (it.w || '')); $('#gNx').hidden = false; $('#gNx').focus();
    if (noTimer() === false) gT(next, 2600);
  };
  const next = () => { gameStop(); gKeys(keys); i++; if (i >= N) gEnd(g, ok, N); else show(); };
  const keys = e => { if (e.key >= '1' && e.key <= '9') { const b = $$('.g-o,.cl', B)[+e.key - 1]; if (b && !b.disabled) b.click(); } };
  gKeys(keys); show();
}

/* ---------- 2. Xotira (juftliklar) ---------- */
function gMemory(g, V, n) {
  const pick = shuf(V).slice(0, n), cards = shuf(pick.flatMap((p, id) => [{ id, t: p[0] }, { id, t: p[1] }])); let open = [], okc = new Set(), moves = 0, lock = false; const B = $('#gB');
  B.innerHTML = `<div class="g-top"><span id="gM">Yurishlar: 0</span><span>Juftlar: <b id="gP">0</b> / ${n}</span></div><div class="mem g-mem">${cards.map((c, i) => `<button class="mc" data-i="${i}" aria-label="Karta ${i + 1}"><div><span class="f">?</span><span class="b">${esc(c.t)}</span></div></button>`).join('')}</div><div class="g-fb" id="gF" aria-live="polite"></div>`;
  const els = $$('.mc', B);
  els.forEach((b, i) => b.onclick = () => {
    if (lock || okc.has(i) || open.includes(i)) return; open.push(i); b.classList.add('on'); if (open.length < 2) return;
    moves++; $('#gM').textContent = 'Yurishlar: ' + moves; const [a, c] = open;
    if (cards[a].id === cards[c].id) { okc.add(a); okc.add(c); els[a].classList.add('ok'); els[c].classList.add('ok'); open = []; $('#gP').textContent = okc.size / 2; gScore(okc.size / 2 * 10); gFb(true, `${cards[a].t} = ${cards[c].t}`); if (okc.size === cards.length) gT(() => gEnd(g, Math.max(2, Math.round(n * Math.max(.4, 1 - (moves - n) / (n * 2.5)))), n, `${moves} yurishda bajarildi`), 700); }
    else { lock = true; gFb(false, ''); gT(() => { els[a].classList.remove('on'); els[c].classList.remove('on'); open = []; lock = false; }, 800); }
  });
}

/* ---------- 3. Imlo asalarisi ---------- */
function gSpell(g) {
  const W = shuf(VOCAB.en.filter(v => /^[a-z]+$/i.test(v[0]))).slice(0, 8); let i = 0, ok = 0, hint = 0; const B = $('#gB');
  const show = () => {
    const [w, uz] = W[i]; hint = 0;
    B.innerHTML = `<div class="g-top"><span>${i + 1} / ${W.length}</span><span>Imlo asalarisi</span></div><div class="g-q"><p>So'zni eshiting va yozing</p><div class="g-big sp">${esc(uz)}</div><button class="btn ghost sm" id="gSay">🔊 Eshitish</button> <button class="btn ghost sm" id="gHint">💡 Maslahat (harf)</button></div>
    <div class="g-hint" id="gH">${'_ '.repeat(w.length).trim()}</div><form id="gForm" class="g-form"><input id="gIn" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="So'zni yozing" maxlength="24"><button class="btn" type="submit">Tekshirish</button></form><div class="g-fb" id="gF" aria-live="polite"></div><div class="g-nx"><button class="btn sm" id="gNx" hidden>Keyingisi →</button></div>`;
    $('#gSay').onclick = () => speak(w, 'en-US'); $('#gHint').onclick = () => { hint = Math.min(w.length - 1, hint + 1); $('#gH').textContent = w.slice(0, hint).split('').join(' ') + ' ' + '_ '.repeat(w.length - hint).trim(); $('#gIn').focus(); };
    $('#gForm').onsubmit = e => { e.preventDefault(); const v = $('#gIn').value.trim().toLowerCase(); if (!v) return; const right = v === w.toLowerCase(); if (right) { ok += hint ? .5 : 1; gScore(Math.round(ok * 10)); } gFb(right, right ? (hint ? '(maslahat bilan — yarim ball)' : '') : `To'g'ri yozilishi: ${w}`); $('#gIn').disabled = true; $('#gNx').hidden = false; $('#gNx').focus(); speak(w, 'en-US'); };
    $('#gNx').onclick = () => { i++; i >= W.length ? gEnd(g, Math.round(ok), W.length) : show(); }; $('#gIn').focus(); speak(w, 'en-US');
  };
  show();
}

/* ---------- 4. Qurish (gap / kod) ---------- */
function gBuild(g, all, code) {
  const R = shuf(all).slice(0, code ? 5 : 6); let i = 0, ok = 0; const B = $('#gB');
  const show = () => {
    const r = R[i]; let bank = shuf(r.t.map((t, k) => ({ t, k }))), put = []; if (bank.length > 1 && bank.every((b, k) => b.k === k)) bank.reverse();
    const draw = () => {
      $('#gPut').innerHTML = put.length ? put.map((b, k) => `<button class="tk ${code ? 'code' : ''}" data-p="${k}">${esc(b.t)}</button>`).join('') : '<span class="ph">Bu yerga bosib joylang…</span>';
      $('#gBank').innerHTML = bank.map((b, k) => `<button class="tk ${code ? 'code' : ''}" data-b="${k}">${esc(b.t)}</button>`).join('');
      $$('[data-p]', B).forEach(x => x.onclick = () => { bank.push(put.splice(+x.dataset.p, 1)[0]); draw(); }); $$('[data-b]', B).forEach(x => x.onclick = () => { put.push(bank.splice(+x.dataset.b, 1)[0]); draw(); });
    };
    B.innerHTML = `<div class="g-top"><span>${i + 1} / ${R.length}</span><span>${code ? 'Dastur tuzing' : 'Gap tuzing'}</span></div><div class="g-q"><p>${esc(r.uz)}</p></div><div class="g-put ${code ? 'code' : ''}" id="gPut" aria-label="Javob"></div><div class="g-bank" id="gBank" aria-label="So'zlar"></div>
    <div class="stack" style="margin-top:14px"><button class="btn" id="gChk">Tekshirish</button><button class="btn ghost" id="gClr">↺ Tozalash</button><button class="btn ghost" id="gHt">💡 Birinchisi</button></div><div class="g-fb" id="gF" aria-live="polite"></div><div class="g-nx"><button class="btn sm" id="gNx" hidden>Keyingisi →</button></div>`;
    draw();
    $('#gClr').onclick = () => { bank = bank.concat(put.splice(0)); draw(); };
    $('#gHt').onclick = () => { const k = bank.findIndex(b => b.k === put.length); if (k >= 0 && put.every((b, j) => b.k === j)) { put.push(bank.splice(k, 1)[0]); draw(); } };
    $('#gChk').onclick = () => {
      if (put.length !== r.t.length) return gFb(false, 'Avval hamma elementlarni joylang.'); const right = put.every((b, k) => b.k === k) || put.map(b => b.t).join(' ') === r.t.join(' ');
      if (right) { ok++; gScore(ok * 10); } gFb(right, right ? '' : 'To\'g\'ri javob: ' + r.t.join(code ? ' ⏎ ' : ' ')); $('#gChk').disabled = true; $('#gNx').hidden = false; $('#gNx').focus(); if (!code) speak(r.t.join(' '), track() === 'ru' ? 'ru-RU' : 'en-US');
    };
    $('#gNx').onclick = () => { i++; i >= R.length ? gEnd(g, ok, R.length) : show(); };
  };
  show();
}

/* ---------- 5. Yomg'ir (arkada) ---------- */
function gRain(g, items, pool) {
  const R = shuf(items).slice(0, 10); let i = 0, ok = 0, lives = 3, fin = false; const B = $('#gB'), still = motionOff();
  const round = () => {
    gameStop(); const r = R[i], bad = shuf(pool.filter(x => x !== r.ok)).slice(0, 3), opts = shuf([r.ok, ...bad]), dur = Math.max(3.4, 7.6 - i * .4);
    B.innerHTML = `<div class="g-top"><span>${i + 1} / ${R.length}</span><span class="lives" aria-label="Jon: ${lives}">${'♥'.repeat(lives)}<s>${'♥'.repeat(3 - lives)}</s></span></div><div class="g-q"><div class="g-big sp">${esc(r.p)}</div><button class="btn ghost sm" id="gSay">🔊</button><p>qaysi tarjima to'g'ri? Tushayotgan so'zlarni bosing.</p></div>
    <div class="rain ${still ? 'still' : ''}" id="gRn" style="--dur:${dur}s">${opts.map((o, k) => `<button class="rd" data-k="${k}" style="left:${k * 25 + 1.5}%;animation-delay:${(Math.random() * .9).toFixed(2)}s"><kbd>${k + 1}</kbd>${esc(o)}</button>`).join('')}</div><div class="g-fb" id="gF" aria-live="polite"></div>`;
    $('#gSay').onclick = () => speak(r.p, r.say && /[а-я]/i.test(r.say) ? 'ru-RU' : 'en-US'); if (track() !== 'it') speak(r.p, /[а-я]/i.test(r.p) ? 'ru-RU' : 'en-US');
    const rn = $('#gRn'); rn.style.setProperty('--h', (rn.clientHeight - 54) + 'px'); let fired = false;
    const lose = txt => { if (fired) return; fired = true; lives--; gFb(false, txt); finish(false); };
    const win = () => { if (fired) return; fired = true; ok++; gScore(ok * 10); gFb(true, `${r.p} = ${r.ok}`); finish(true); };
    const finish = good => { $$('.rd', rn).forEach(b => { b.disabled = true; if (b.textContent.replace(/^\d/, '') === r.ok) b.classList.add('ok'); }); gT(() => { if (lives <= 0) return gEnd(g, ok, R.length, 'Jonlar tugadi'); i++; i >= R.length ? gEnd(g, ok, R.length) : round(); }, good ? 900 : 1600); };
    $$('.rd', rn).forEach(b => { const t = b.textContent.replace(/^\d/, ''); b.onclick = () => { if (fired) return; t === r.ok ? win() : (b.classList.add('no'), b.disabled = true, lives--, B.querySelector('.lives').innerHTML = '♥'.repeat(Math.max(0, lives)) + '<s>' + '♥'.repeat(3 - Math.max(0, lives)) + '</s>', gFb(false, 'Bu to\'g\'ri tarjima emas.'), lives <= 0 && (fired = true, finish(false))); };
      if (t === r.ok && !still) b.addEventListener('animationend', () => lose(`Ulgurmadingiz. To'g'ri javob: ${r.ok}`)); });
    gKeys(e => { if (e.key >= '1' && e.key <= '4') { const b = $$('.rd', rn)[+e.key - 1]; b && !b.disabled && b.click(); } });
  };
  round();
}

/* ---------- 6. So'z ustasi (Hangman) ---------- */
function gHang(g) {
  const W = shuf(VOCAB.en.filter(v => /^[a-z]{4,9}$/i.test(v[0]))).slice(0, 4); let i = 0, ok = 0; const B = $('#gB');
  const show = () => {
    const [w, uz] = W[i], word = w.toLowerCase(); let used = new Set(), wrong = 0;
    const man = n => `<svg viewBox="0 0 120 130" class="hm" aria-hidden="true"><path d="M10 124h60M30 124V10h56v16" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>${[`<circle cx="86" cy="38" r="12" fill="none" stroke="#ef4444" stroke-width="4"/>`, `<path d="M86 50v34" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>`, `<path d="M86 58l-16 14" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>`, `<path d="M86 58l16 14" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>`, `<path d="M86 84l-14 22" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>`, `<path d="M86 84l14 22" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>`].slice(0, n).join('')}</svg>`;
    const draw = () => {
      const shown = word.split('').map(c => used.has(c) ? c : '_').join(' '), won = !shown.includes('_'), lost = wrong >= 6;
      $('#gWr').textContent = 'Xato: ' + wrong + ' / 6'; $('#gHm').innerHTML = `<div class="hm-w">${man(wrong)}<div><div class="g-big sp">${shown}</div><p style="color:var(--muted)">Maslahat: «${esc(uz)}»</p></div></div>`;
      $('#gKb').innerHTML = 'abcdefghijklmnopqrstuvwxyz'.split('').map(c => `<button data-c="${c}" ${used.has(c) || won || lost ? 'disabled' : ''} class="${used.has(c) ? (word.includes(c) ? 'ok' : 'no') : ''}">${c}</button>`).join('');
      $$('[data-c]', B).forEach(b => b.onclick = () => pick(b.dataset.c));
      if (won || lost) { if (won) { ok++; gScore(ok * 10); } gFb(won, won ? '' : `So'z: ${w}`); speak(w, 'en-US'); $('#gNx').hidden = false; $('#gNx').focus(); }
    };
    const pick = c => { if (used.has(c) || wrong >= 6 || !word.split('').some(x => !used.has(x))) return; used.add(c); if (!word.includes(c)) wrong++; draw(); };
    B.innerHTML = `<div class="g-top"><span>${i + 1} / ${W.length}</span><span id="gWr">Xato: 0 / 6</span></div><div id="gHm"></div><div class="g-kb" id="gKb"></div><div class="g-fb" id="gF" aria-live="polite"></div><div class="g-nx"><button class="btn sm" id="gNx" hidden>Keyingisi →</button></div>`;
    $('#gNx').onclick = () => { i++; i >= W.length ? gEnd(g, ok, W.length) : show(); };
    gKeys(e => { if (/^[a-z]$/i.test(e.key)) pick(e.key.toLowerCase()); }); draw();
  };
  show();
}

/* ---------- 7. Harf jumbog'i (Anagram) ---------- */
function gAnag(g) {
  const W = shuf(VOCAB.ru.filter(v => /^[а-яё]{4,9}$/i.test(v[0]))).slice(0, 7); let i = 0, ok = 0; const B = $('#gB');
  const show = () => {
    const [w, uz] = W[i]; let L = shuf(w.split('').map((c, k) => ({ c, k }))); if (L.length > 1 && L.map(x => x.c).join('') === w) L.reverse(); let put = [], fin = false;
    const draw = () => {
      $('#gAp').innerHTML = w.split('').map((_, k) => `<button class="lt ${put[k] ? 'f' : ''}" data-p="${k}" ${put[k] ? '' : 'tabindex="-1"'}>${put[k] ? put[k].c : ''}</button>`).join('');
      $('#gAb').innerHTML = L.map((x, k) => `<button class="lt" data-b="${k}">${x.c}</button>`).join('');
      $$('[data-b]', B).forEach(b => b.onclick = () => { if (fin) return; put.push(L.splice(+b.dataset.b, 1)[0]); draw(); chk(); });
      $$('[data-p]', B).forEach(b => b.onclick = () => { if (fin || !put[+b.dataset.p]) return; L.push(put.splice(+b.dataset.p, 1)[0]); draw(); });
    };
    const chk = () => { if (put.length !== w.length) return; fin = true; const right = put.map(x => x.c).join('') === w; if (right) { ok++; gScore(ok * 10); } gFb(right, right ? `${w} — ${uz}` : `To'g'ri so'z: ${w} (${uz})`); speak(w, 'ru-RU'); $('#gNx').hidden = false; $('#gNx').focus(); };
    B.innerHTML = `<div class="g-top"><span>${i + 1} / ${W.length}</span><span>Rus so'zini tuzing</span></div><div class="g-q"><p>Tarjimasi: <b class="g-big sp">${esc(uz)}</b></p></div><div class="g-ap" id="gAp"></div><div class="g-ab" id="gAb"></div>
    <div class="stack" style="margin-top:12px"><button class="btn ghost sm" id="gSh">🔀 Aralashtir</button><button class="btn ghost sm" id="gCl">↺ Tozalash</button></div><div class="g-fb" id="gF" aria-live="polite"></div><div class="g-nx"><button class="btn sm" id="gNx" hidden>Keyingisi →</button></div>`;
    $('#gSh').onclick = () => { if (!fin) { L = shuf(L); draw(); } }; $('#gCl').onclick = () => { if (!fin) { L = L.concat(put.splice(0)); draw(); } };
    $('#gNx').onclick = () => { i++; i >= W.length ? gEnd(g, ok, W.length) : show(); }; draw();
  };
  show();
}

/* ---------- 8. Ikkilik ustasi ---------- */
function gBin(g) {
  const N = 8; let i = 0, ok = 0; const B = $('#gB');
  const show = () => {
    const bits = i < 2 ? 4 : i < 4 ? 6 : 8, max = Math.pow(2, bits) - 1, val = 1 + Math.floor(Math.random() * (max - 1)), mode = i % 2 === 0 ? 'A' : 'B';
    if (mode === 'A') {
      let st = Array(bits).fill(0); const cur = () => st.reduce((a, b, k) => a + b * Math.pow(2, bits - 1 - k), 0);
      B.innerHTML = `<div class="g-top"><span>${i + 1} / ${N}</span><span>${bits} bit</span></div><div class="g-q"><p>Quyidagi sonni ikkilik ko'rinishda yig'ing:</p><div class="g-big sp">${val}</div></div><div class="bits">${st.map((_, k) => `<button class="bit" data-k="${k}" aria-pressed="false" aria-label="${Math.pow(2, bits - 1 - k)} biti"><small>${Math.pow(2, bits - 1 - k)}</small><b>0</b></button>`).join('')}</div><p class="g-cur">Hozir: <b id="gCur">0</b></p><div class="stack"><button class="btn" id="gChk">Tekshirish</button></div><div class="g-fb" id="gF" aria-live="polite"></div><div class="g-nx"><button class="btn sm" id="gNx" hidden>Keyingisi →</button></div>`;
      $$('.bit', B).forEach(b => b.onclick = () => { const k = +b.dataset.k; st[k] ^= 1; b.classList.toggle('on', !!st[k]); b.setAttribute('aria-pressed', !!st[k]); b.querySelector('b').textContent = st[k]; $('#gCur').textContent = cur(); });
      $('#gChk').onclick = () => { const right = cur() === val; if (right) { ok++; gScore(ok * 10); } gFb(right, right ? `${val} = ${val.toString(2).padStart(bits, '0')}` : `To'g'ri javob: ${val.toString(2).padStart(bits, '0')}`); $('#gChk').disabled = true; $('#gNx').hidden = false; $('#gNx').focus(); };
    } else {
      const bad = new Set(); while (bad.size < 3) { const x = Math.max(1, Math.min(max, val + Math.floor(Math.random() * 11) - 5)); if (x !== val) bad.add(x); } const opts = shuf([val, ...bad]);
      B.innerHTML = `<div class="g-top"><span>${i + 1} / ${N}</span><span>${bits} bit</span></div><div class="g-q"><p>Bu ikkilik son nechaga teng?</p><div class="g-big sp mono">${val.toString(2).padStart(bits, '0')}</div></div><div class="g-opts big">${opts.map((o, k) => `<button class="g-o" data-v="${o}"><kbd>${k + 1}</kbd><span>${o}</span></button>`).join('')}</div><div class="g-fb" id="gF" aria-live="polite"></div><div class="g-nx"><button class="btn sm" id="gNx" hidden>Keyingisi →</button></div>`;
      $$('.g-o', B).forEach(b => b.onclick = () => { const right = +b.dataset.v === val; $$('.g-o', B).forEach(x => { x.disabled = true; if (+x.dataset.v === val) x.classList.add('ok'); }); if (!right) b.classList.add('no'); if (right) { ok++; gScore(ok * 10); } gFb(right, `${val.toString(2).padStart(bits, '0')} = ${val}`); $('#gNx').hidden = false; $('#gNx').focus(); });
    }
    $('#gNx').onclick = () => { i++; i >= N ? gEnd(g, ok, N) : show(); };
  };
  show();
}

/* =====================================================================
   v4: KUCHAYTIRILGAN OVOZLI BOSHQARUV
   O'zbek, rus va ingliz buyruqlari · video boshqaruvi · doimiy tinglash
   ===================================================================== */
const VN = s => String(s).toLowerCase().replace(/[ʻʼ’‘`´]/g, "'").replace(/[.,!?;:"«»()\-]/g, ' ').replace(/\s+/g, ' ').trim();
const V_TENS = [["o'n", 10], ['yigirma', 20], ["o'ttiz", 30], ['qirq', 40], ['ellik', 50]], V_UNITS = [["to'qqiz", 9], ['sakkiz', 8], ['yetti', 7], ['olti', 6], ["to'rt", 4], ['besh', 5], ['uch', 3], ['ikki', 2], ['bir', 1]];
const V_RU = { 'перв': 1, 'втор': 2, 'трет': 3, 'четвёрт': 4, 'четверт': 4, 'пят': 5, 'шест': 6, 'седьм': 7, 'восьм': 8, 'девят': 9, 'десят': 10 }, V_EN = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10, one: 1, two: 2, three: 3, four: 4, five: 5 };
function vNum(s) {
  const d = s.match(/(\d+)/); if (d) return +d[1];
  let tot = 0, hit = false;
  for (const t of s.split(' ')) {
    const ru = Object.keys(V_RU).find(k => t.startsWith(k)); if (ru) { tot += V_RU[ru]; hit = true; continue; }
    if (V_EN[t]) { tot += V_EN[t]; hit = true; continue; }
    const ok = rem => rem === '' || /^(i?nchi|nchi|chi|ta|ni)/.test(rem);
    const tn = V_TENS.find(([k]) => t.startsWith(k) && ok(t.slice(k.length))); if (tn) { tot += tn[1]; hit = true; continue; }
    const un = V_UNITS.find(([k]) => t.startsWith(k) && ok(t.slice(k.length))); if (un) { tot += un[1]; hit = true; }
  }
  return hit ? tot : null;
}
let curLesson = -1;
const VS = { on: false, cont: false, lang: LS.get('ilb_vlang', 'uz-UZ'), rec: null, vol: 100, hist: [] };
const FRH = k => { try { window.FRHOOK && window.FRHOOK(k); } catch { } };
const vSay = t => { if (a11y.vfb) speak(t, 'uz-UZ'); };
function vidCtl(cmd, arg) {
  const m = $('#modal'), f = $('iframe.vid', m), v = $('video.vid', m);
  if (!f && !v) return $('.vid-empty', m) ? 'Bu darsga video hali qo\'yilmagan.' : 'Avval darsni oching: «birinchi videoni qo\'y».';
  if (v) {
    if (cmd === 'play') v.play(); if (cmd === 'pause') v.pause(); if (cmd === 'mute') v.muted = true; if (cmd === 'unmute') v.muted = false;
    if (cmd === 'vol') v.volume = Math.min(1, Math.max(0, v.volume + arg / 100)); if (cmd === 'seek') v.currentTime = Math.max(0, v.currentTime + arg); if (cmd === 'fs') v.requestFullscreen && v.requestFullscreen(); if (cmd === 'restart') { v.currentTime = 0; v.play(); } return '';
  }
  if (cmd === 'fs') { f.requestFullscreen && f.requestFullscreen(); return ''; }
  if (cmd === 'seek') return 'Bu videoda oldinga/orqaga o\'tkazish ovozli buyruq bilan ishlamaydi.';
  const yt = /youtube/.test(f.src), send = (fn, args) => f.contentWindow.postMessage(yt ? JSON.stringify({ event: 'command', func: fn, args: args || [] }) : JSON.stringify({ method: fn, value: args && args[0] }), '*');
  if (cmd === 'vol') VS.vol = Math.min(100, Math.max(0, VS.vol + arg));
  const mp = { play: yt ? 'playVideo' : 'play', pause: yt ? 'pauseVideo' : 'pause', mute: yt ? 'mute' : 'setVolume', unmute: yt ? 'unMute' : 'setVolume', vol: yt ? 'setVolume' : 'setVolume', restart: yt ? 'seekTo' : 'setCurrentTime' };
  const args = cmd === 'vol' ? [VS.vol] : cmd === 'mute' && !yt ? [0] : cmd === 'unmute' && !yt ? [1] : cmd === 'restart' ? [0, true] : [];
  send(mp[cmd], args); if (cmd === 'restart') send(yt ? 'playVideo' : 'play'); return '';
}
function vGo(h) { if (location.hash === '#/' + h) route(); else location.hash = '#/' + h; }
function vSearchFor(q) { openSearch(q); }
const VCMD = [
  // --- qulaylik / talkback / imo-ishora / saralanganlar ---
  [s => /(qulaylik|qulayliklar|hammasini|barchasini|все настройки)/.test(s) && /(o'chir|bekor|reset|сброс|выключи)/.test(s), () => { a11yOffAll(); return 'Qulayliklar o\'chirildi'; }],
  [s => /(talkback|tokbek|tolkbek|tallback|talk back|tok bek)/.test(s), s => { const off = /(o'chir|выключ|off|bekor)/.test(s); a11y.talkback = !off; applyA11y(); return off ? 'TalkBack o\'chirildi' : 'TalkBack yoqildi'; }],
  [s => /(imo.?ishora|сурдо|sign language)/.test(s) && /(yop|o'chir|закрой)/.test(s), () => { signToggle(false); return 'Imo-ishora avatari yopildi'; }],
  [s => /(imo.?ishora|сурдо|sign language)/.test(s), () => { signToggle(true); return 'Imo-ishora avatari'; }],
  [s => /(saralangan|избранн|favorite|sevimli)/.test(s), s => { const f = /(film|kino|фильм)/.test(s); closeModal(); vfSet(f ? 'film' : 'lib', 'fav'); vGo(f ? 'films' : 'library'); return f ? 'Saralangan filmlar' : 'Saralangan kitoblar'; }],
  // --- yopish / orqaga ---
  [s => /^(yop|yopish|yopgin|oynani yop|yopib qo'y|закрой|закрыть|close)$/.test(s) || /(oynani|panelni|oynani) yop/.test(s), () => { closeModal(); closePanel(); return 'Yopildi'; }],
  [s => /(orqaga|ortga|oldingi sahifa|назад|go back|back)\b/.test(s) && !/video|dars|soniya|sekund|sek|second|секунд|\d/.test(s), () => { closeModal(); history.back(); return 'Orqaga qaytildi'; }],
  // --- video boshqaruvi ---
  [s => /(to'xtat|pauza|pause|stop|останов|пауза|тўхтат)/.test(s) && /(video|dars|ijro|ko'rsat|film|стоп|видео|^to'xtat$|^pauza$|^stop$|^пауза$)/.test(s), () => vidCtl('pause') || 'Video to\'xtatildi'],
  [s => /(davom et|davom ettir|davom|продолж|resume|continue|ijro et|boshla videoni|play|включи|воспроизв)/.test(s) && !/o'yin|game|игр/.test(s), () => vidCtl('play') || 'Video davom etmoqda'],
  [s => /(qayta boshla|boshidan|qaytadan qo'y|заново|restart|replay)/.test(s), () => vidCtl('restart') || 'Video boshidan'],
  [s => /(ovozni o'chir|ovozsiz|mute|без звука|выключи звук|jim)/.test(s), () => vidCtl('mute') || 'Ovoz o\'chirildi'],
  [s => /(ovozni yoq|ovozni qo'y|unmute|включи звук)/.test(s), () => vidCtl('unmute') || 'Ovoz yoqildi'],
  [s => /(ovozni (oshir|ko'tar|balandlat)|balandroq|louder|громче|volume up)/.test(s), () => vidCtl('vol', 20) || 'Ovoz oshirildi'],
  [s => /(ovozni (pasayt|kamayt|past)|pastroq|quieter|тише|volume down)/.test(s), () => vidCtl('vol', -20) || 'Ovoz pasaytirildi'],
  [s => /(to'liq ekran|fullscreen|full screen|полный экран|ekranni kattalashtir)/.test(s), () => vidCtl('fs') || 'To\'liq ekran'],
  [s => /(oldinga|ilgari|forward|вперёд|вперед)/.test(s) && /(soniya|sekund|sek|second|секунд|\d)/.test(s), s => { const n = vNum(s) || 10; return vidCtl('seek', n) || `${n} soniya oldinga`; }],
  [s => /(orqaga|ortga|back|назад)/.test(s) && /(soniya|sekund|sek|second|секунд|\d)/.test(s), s => { const n = vNum(s) || 10; return vidCtl('seek', -n) || `${n} soniya orqaga`; }],
  [s => /(keyingi|next|следующ)/.test(s) && /(video|dars|урок|видео|lesson)/.test(s), () => { const n = (curLesson < 0 ? 0 : curLesson + 1); if (n > 49) return 'Bu oxirgi dars'; vOpenLesson(n); return `${n + 1}-dars`; }],
  [s => /(oldingi|avvalgi|previous|предыдущ)/.test(s) && /(video|dars|урок|видео|lesson)/.test(s), () => { const n = curLesson - 1; if (n < 0) return 'Bu birinchi dars'; vOpenLesson(n); return `${n + 1}-dars`; }],
  // --- raqamli: N-video / N-dars / N-kitob / N-o'yin ---
  [s => vNum(s) && /(video|dars|урок|видео|lesson)/.test(s) && !/bugungi|сегодня|today/.test(s), s => { const n = vNum(s); if (n < 1 || n > 50) return 'Darslar 1 dan 50 gacha'; vOpenLesson(n - 1); return `${n}-dars ochildi`; }],
  [s => vNum(s) && /(kitob|книг|book)/.test(s), s => { const n = vNum(s); if (n < 1 || n > 50) return 'Kitoblar 1 dan 50 gacha'; closeModal(); lockedFree(n - 1, 'books') ? paywall() : openBook(n - 1); return `${n}-kitob ochildi`; }],
  [s => vNum(s) && /(o'yin|игр|game)/.test(s), s => { const n = vNum(s); vGo('practice'); setTimeout(() => { if (n >= 1 && n <= 6) gameOpen(n - 1); }, 350); return `${n}-o'yin`; }],
  // --- yordamchi, qidiruv, qulaylik, profil ---
  [s => /(yordamchi|yordamchini|bot|ilbo|friday|fraydey|помощник|assistant)/.test(s) && /(och|chaqir|ko'rsat|открой|open|call)/.test(s), () => { closeModal(); openBot(); return 'Yordamchi ochildi'; }],
  [s => /(yordamchi|yordamchini|bot|помощник)/.test(s) && /(yop|o'chir|закрой|close)/.test(s), () => { closeModal(); return 'Yordamchi yopildi'; }],
  [s => /(qidir|izla|найди|поиск|search|find)/.test(s), s => { const q = s.replace(/(.*?)(qidiruvni och|qidirib ber|qidiring|qidir|izlab ber|izla|найди|поиск|search for|search|find)\s*/, '').replace(/\s*(ni|ni qidir|ni izla|ni topib ber)$/, '').trim(); closeModal(); openSearch(q.length > 1 ? q : ''); return q.length > 1 ? `Qidiruv: ${q}` : 'Qidiruv ochildi'; }],
  [s => /(qulaylik|доступност|accessib|sozlamalar)/.test(s) && /(och|ko'rsat|открой|open|sozla)/.test(s), () => { closeModal(); openA11y(); return 'Qulaylik sozlamalari'; }],
  [s => /(kontrast|контраст|contrast)/.test(s), s => { const off = /(o'chir|выключ|off|bekor)/.test(s); a11y.contrast = !off; applyA11y(); return off ? 'Kontrast o\'chirildi' : 'Yuqori kontrast yoqildi'; }],
  [s => /(matn|shrift|yozuv|текст|шрифт|text|font)/.test(s) && /(katta|oshir|увелич|bigger|larger|increase)/.test(s), () => { a11y.scale = Math.min(1.6, +(a11y.scale + .15).toFixed(2)); applyA11y(); return 'Matn kattalashtirildi'; }],
  [s => /(matn|shrift|yozuv|текст|шрифт|text|font)/.test(s) && /(kichik|kichray|kamay|pasay|уменьш|smaller|decrease)/.test(s), () => { a11y.scale = Math.max(.9, +(a11y.scale - .15).toFixed(2)); applyA11y(); return 'Matn kichraytirildi'; }],
  [s => /(animatsiya|анимац|animation|harakat effekt)/.test(s), s => { const off = !/(yoq|включ|on|qaytar)/.test(s); a11y.motion = off; applyA11y(); return off ? 'Animatsiyalar o\'chirildi' : 'Animatsiyalar yoqildi'; }],
  [s => /(sahifani o'qib|o'qib ber|прочитай|read (the )?page|read aloud)/.test(s), () => { speak(($('#modal:not([hidden]) .dlg') || $('#view')).innerText); return 'O\'qiyapman…'; }],
  [s => /(o'qishni to'xtat|ovozni to'xtat|jim bo'l|замолчи|stop reading)/.test(s), () => { speechSynthesis.cancel(); return 'To\'xtadi'; }],
  [s => /(profil|профиль|profile)/.test(s), () => { closeModal(); openProfile(); return 'Profil'; }],
  [s => /(sertifikat|сертификат|certificate)/.test(s), () => { closeModal(); openCert(); return 'Sertifikat'; }],
  [s => /(tizimdan chiq|akkauntdan chiq|выйти|log ?out|sign out)/.test(s), () => { logout(); return 'Chiqildi'; }],
  // --- yo'nalish ---
  [s => /(ingliz|английск|english)/.test(s) && /(o't|tanla|och|переключ|switch|ga)/.test(s), () => { switchTrack('en'); return 'Ingliz tili'; }],
  [s => /(rus tili|rus tiliga|русск|russian)/.test(s), () => { switchTrack('ru'); return 'Rus tili'; }],
  [s => /(\bit\b|dasturlash|программир|coding|information tech)/.test(s) && /(o't|tanla|och|переключ|switch|ga|ni)/.test(s) && !/(bugun)/.test(s), () => { switchTrack('it'); return 'IT yo\'nalishi'; }],
  // --- sahifalar ---
  [s => /(jonli|onlayn dars|online dars|live|прямой эфир|эфир|вебинар)/.test(s), () => { closeModal(); vGo('live'); return 'Jonli darslar sahifasi ochildi'; }],
  [s => /(bugungi|bugun|сегодня|today|uy vazifa|домашн|homework)/.test(s), () => { closeModal(); vGo('today'); return 'Bugungi darslar sahifasi ochildi'; }],
  [s => /(o'yin|mashq|игр|практик|games?|practice|lug'at kart)/.test(s), () => { closeModal(); vGo('practice'); return 'Mashq markazi sahifasi ochildi'; }],
  [s => /(tarif|narx|obuna|тариф|подписк|plans?|pricing|to'lov)/.test(s), () => { closeModal(); vGo('plans'); return 'Tariflar sahifasi ochildi'; }],
  [s => /(film|kino|фильм|кино|movies?)/.test(s), () => { closeModal(); vGo('films'); return 'Filmlar sahifasi ochildi'; }],
  [s => /(kutubxona|kitoblar|библиотек|книги|library|books)/.test(s), () => { closeModal(); vGo('library'); return 'Kutubxona sahifasi ochildi'; }],
  [s => /(dars|video|урок|видео|lessons?)/.test(s) && /(bo'lim|och|ko'rsat|kir|o't|открой|перейди|open|go|show)|^darslar$|^lessons$/.test(s), () => { closeModal(); vGo('lessons'); return 'Darslar sahifasi ochildi'; }],
  [s => /(asosiy|bosh sahifa|bosh menyu|menyu|главн|домой|на главную|home|main page)/.test(s), () => { closeModal(); vGo('home'); return 'Asosiy sahifa ochildi'; }],
  // --- aylantirish ---
  [s => /(pastga|pastroq|tushir|scroll down|вниз|down)/.test(s), () => { scrollBy({ top: innerHeight * .8, behavior: 'smooth' }); return 'Pastga'; }],
  [s => /(yuqoriga|tepaga|chiq|scroll up|вверх|up)/.test(s) && !/(tizim|akkaunt)/.test(s), () => { scrollBy({ top: -innerHeight * .8, behavior: 'smooth' }); return 'Yuqoriga'; }],
  [s => /(sahifa boshi|eng tepa|boshiga|top of|в начало|to'p)/.test(s), () => { scrollTo({ top: 0, behavior: 'smooth' }); return 'Sahifa boshi'; }],
  [s => /(sahifa oxiri|eng past|oxiriga|bottom|в конец)/.test(s), () => { scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }); return 'Sahifa oxiri'; }],
  // --- yordam ---
  [s => /(buyruqlar|nima deyman|yordam ber|qanday buyruq|команды|help|what can i say)/.test(s), () => { voiceHelp(); return 'Buyruqlar ro\'yxati'; }],
  [s => /(tinglashni to'xtat|mikrofonni o'chir|stop listening|хватит слушать|ovozli boshqaruvni o'chir)/.test(s), () => { voiceStop(); return 'Tinglash to\'xtadi'; }]
];
function vOpenLesson(i) {
  if (lockedFree(i, 'lessons')) { closeModal(); paywall(); return; }
  closeModal(); openLesson(i);
  const go = () => vidCtl('play'); const f = $('#modal iframe.vid'); if (f) f.addEventListener('load', () => setTimeout(go, 600)); setTimeout(go, 1800);
}

/* Ovoz orqali har qanday qulaylikni yoqish/o'chirish (Friday ham shu orqali boshqaradi) */
const VA11Y = [
  ['cursor', /kursor|курсор/, 'Katta kursor'], ['focus', /fokus|ramka|рамк/, 'Qalin fokus ramkasi'], ['links', /havola|ssilka|ссылк/, 'Havolalarni ajratish'],
  ['read', /bosib eshit|matnni eshit|нажат/, 'Matnni bosib eshitish'], ['autoread', /sahifa nomini|sahifa nomi/, 'Sahifa nomini aytish'],
  ['cap', /subtitr|titr|субтитр/, 'Subtitr'], ['vis', /vizual signal|tebranish|вибраци/, 'Vizual va tebranish signallari'],
  ['big', /katta tugma|tugmalarni katta|крупн.* кнопк/, 'Katta tugmalar'], ['dwell', /bosmasdan|dwell|без нажати/, 'Bosmasdan tanlash'],
  ['notimer', /vaqt chegarasiz|taymersiz|vaqtsiz|без таймер/, 'Vaqt chegarasiz o\'yinlar'], ['vfb', /ovozli tasdiq|голосов.* подтверж/, 'Ovozli tasdiq'],
  ['dys', /disleksiya|o'qishga qulay|дислекси/, 'O\'qishga qulay shrift'], ['ruler', /chizg'ich|chizgich|линейк/, 'O\'qish chizg\'ichi'],
  ['simple', /sodda ko'rinish|soddalashtir|простой вид/, 'Sodda ko\'rinish'], ['motion', /animatsiya|harakatlanuvchi|анимаци/, 'Animatsiyani o\'chirish']
];
const VOFF = /(o'chir|bekor|yop|kerak emas|olib tashla|выключ|отключ|\boff\b|disable)/;
VCMD.unshift([s => !/(hammasini|barchasini|все настройки)/.test(s) && (VA11Y.some(([, re]) => re.test(s)) || /(harf|so'z) oralig|qator balandlig|rang rejim|ovoz tezlig|kulrang|oq.?qora|teskari rang|iliq rang|to'yingan rang/.test(s)), s => {
  const off = VOFF.test(s), out = [];
  for (const [k, re, l] of VA11Y) if (re.test(s)) { a11y[k] = !off; out.push(l + (off ? ' o\'chirildi' : ' yoqildi')); }
  if (/(harf|so'z) oralig/.test(s)) { a11y.sp = off ? 0 : /juda/.test(s) ? 3 : /(kamay|kichik|torroq)/.test(s) ? Math.max(0, a11y.sp - 1) : Math.min(3, (a11y.sp || 0) + 1); out.push('Harf oralig\'i: ' + A11Y_RV.sp[a11y.sp]); }
  if (/qator balandlig/.test(s)) { a11y.lh = off ? 0 : /juda/.test(s) ? 3 : /(kamay|kichik|past)/.test(s) ? Math.max(0, a11y.lh - 1) : Math.min(3, (a11y.lh || 0) + 1); out.push('Qator balandligi: ' + A11Y_RV.lh[a11y.lh]); }
  if (/ovoz tezlig/.test(s)) { a11y.rate = Math.min(1.4, Math.max(.6, +((a11y.rate || 1) + (/(sekin|past|kamay)/.test(s) ? -.2 : .2)).toFixed(1))); out.push('Ovoz tezligi: ×' + a11y.rate.toFixed(1)); }
  if (/(kulrang|oq.?qora)/.test(s)) { a11y.filt = off ? '' : 'gray'; out.push(off ? 'Rang rejimi standart' : 'Oq-qora rang rejimi'); }
  else if (/teskari/.test(s)) { a11y.filt = off ? '' : 'inv'; out.push(off ? 'Rang rejimi standart' : 'Teskari rang rejimi'); }
  else if (/iliq/.test(s)) { a11y.filt = off ? '' : 'warm'; out.push(off ? 'Rang rejimi standart' : 'Iliq rang rejimi'); }
  else if (/to'yingan/.test(s)) { a11y.filt = off ? '' : 'sat'; out.push(off ? 'Rang rejimi standart' : 'To\'yingan ranglar'); }
  else if (/rang rejim/.test(s)) { a11y.filt = ''; out.push('Rang rejimi standart'); }
  applyA11y(); if ($('#qBody') && typeof openA11y === 'function') { const q = aQ; openA11y(); aQ = q; }
  return out.join(', ') || 'Bajarildi';
}]);
function voiceExec(raw, dry) {
  const s = VN(raw); if (!s) return null;
  for (const [t, run] of VCMD) { let hit = false; try { hit = t(s); } catch { } if (hit) { if (dry) return 'moslik'; let msg = ''; try { msg = run(s); } catch (e) { msg = 'Xatolik: ' + e.message; } return msg || 'Bajarildi'; } }
  return null;
}
const V_EX = ['Asosiy sahifaga o\'t', 'Darslar bo\'limini och', 'Birinchi videoni qo\'y', 'Videoni to\'xtat', 'Davom ettir', 'Yordamchini och', 'Kutubxonani och', 'Kontrastni yoq', 'Matnni kattalashtir', 'Pastga tushir'];
const V_HELP = [['🧭 Sahifalar', ['«Asosiy sahifaga o\'t»', '«Darslar bo\'limini och»', '«Kutubxona», «Filmlar», «Bugungi darslar»', '«Mashq markazi», «O\'yinlar», «Tariflar»', '«Orqaga qayt»', '«Ingliz tiliga o\'t», «Rus tili», «IT»']], ['🎬 Video va kitob', ['«Birinchi videoni qo\'y», «5-darsni och», «yigirma beshinchi dars»', '«Videoni to\'xtat», «Davom ettir», «Qayta boshla»', '«Ovozni oshir / pasaytir / o\'chir»', '«To\'liq ekran», «10 soniya oldinga / orqaga»', '«Keyingi video», «Oldingi video»', '«3-kitobni och», «Birinchi o\'yinni boshla»']], ['🤖 Yordamchi va qidiruv', ['«Yordamchini och»', '«Qidiruvni och», «Python ni qidir»', '«Profilni och», «Sertifikat»']], ['♿ Qulaylik', ['«Qulaylik sozlamalarini och»', '«Kontrastni yoq / o\'chir»', '«Matnni kattalashtir / kichraytir»', '«Animatsiyani o\'chir»', '«Sahifani o\'qib ber», «O\'qishni to\'xtat»', '«Pastga tushir», «Yuqoriga chiq», «Sahifa boshiga»']], ['🌍 Tillar', ['Rus va ingliz buyruqlari ham tushuniladi: «открой уроки», «главная», «stop», «next lesson»']]];
function voiceHelp() { modal(`<div class="dlg-h"><div><span class="eyebrow">Ovozli boshqaruv</span><h2 style="margin:0">Qanday buyruqlar bor?</h2></div><button class="x" data-act="close" aria-label="Yopish">✕</button></div><p class="lead" style="font-size:1rem">🎙️ tugmasini bosing va gapiring. Buyruqlarni pastdagi maydonga yozib ham berish mumkin.</p>${V_HELP.map(([h, l]) => `<h3 style="margin:16px 0 6px">${h}</h3><ul class="vh">${l.map(x => `<li>${x}</li>`).join('')}</ul>`).join('')}`, 'vhelp'); }
const LANGS = [['uz-UZ', 'UZ'], ['ru-RU', 'RU'], ['en-US', 'EN']];
function voiceUI() {
  let b = $('#vbar'); if (b) { FRH('vui'); return b; } b = document.createElement('div'); b.id = 'vbar'; b.className = 'vbar'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Ovozli boshqaruv');
  b.innerHTML = `<div class="vrow"><div class="vorb" id="vOrb"><i></i><i></i><i></i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC2.mic}</svg></div>
    <div class="vtx"><b id="vSt">Tinglayapman…</b><span id="vTr" aria-live="polite">Buyruq ayting: «darslar bo'limini och»</span></div>
    <div class="vbt"><button id="vLang" title="Til" aria-label="Tinglash tili">UZ</button><button id="vCont" title="Doimiy tinglash" aria-pressed="false">∞</button><button id="vHelp" title="Buyruqlar" aria-label="Buyruqlar ro'yxati">?</button><button id="vX" title="Yopish" aria-label="Yopish">✕</button></div></div>
    <form class="vform" id="vForm"><input id="vIn" placeholder="yoki buyruqni yozing…" autocomplete="off" aria-label="Buyruqni yozing"><button type="submit" aria-label="Bajarish">↵</button></form>
    <div class="vch" id="vCh"></div>`;
  document.body.appendChild(b);
  $('#vX').onclick = voiceStop; $('#vHelp').onclick = voiceHelp;
  $('#vLang').onclick = () => { const k = (LANGS.findIndex(l => l[0] === VS.lang) + 1) % 3; VS.lang = LANGS[k][0]; LS.set('ilb_vlang', VS.lang); $('#vLang').textContent = LANGS[k][1]; if (VS.on) { try { VS.rec && VS.rec.stop(); } catch { } } };
  $('#vCont').onclick = () => { VS.cont = !VS.cont; $('#vCont').setAttribute('aria-pressed', VS.cont); $('#vCont').classList.toggle('on', VS.cont); toast(VS.cont ? '∞ Doimiy tinglash yoqildi' : 'Doimiy tinglash o\'chirildi'); };
  $('#vForm').onsubmit = e => { e.preventDefault(); const v = $('#vIn').value; $('#vIn').value = ''; vHandle(v); };
  $('#vCh').innerHTML = V_EX.map(x => `<button type="button">${x}</button>`).join(''); $$('#vCh button').forEach(c => c.onclick = () => vHandle(c.textContent));
  $('#vLang').textContent = (LANGS.find(l => l[0] === VS.lang) || LANGS[0])[1]; FRH('vui'); return b;
}
function vHandle(raw) {
  $('#vTr').textContent = '“' + raw + '”'; const r = voiceExec(raw), st = $('#vSt');
  if (r) { st.textContent = '✓ ' + r; st.className = 'ok'; vSay(r); } else if (window.fridayVoice) { window.fridayVoice(raw); return; } else { st.textContent = 'Buyruq tushunilmadi'; st.className = 'no'; vSay('Buyruq tushunilmadi'); }
  clearTimeout(VS.rt); VS.rt = setTimeout(() => { if (VS.on) { st.className = ''; st.textContent = 'Tinglayapman…'; } }, r ? 4500 : 8000);
}
function voiceStart() {
  FRH('vstart');
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; voiceUI().classList.add('on'); VS.on = true; $('#btnMic').classList.add('live');
  if (!SR) { $('#vSt').textContent = 'Mikrofon qo\'llab-quvvatlanmaydi'; $('#vTr').textContent = 'Buyruqni pastdagi maydonga yozing (Chrome tavsiya etiladi).'; $('#vOrb').classList.add('off'); $('#vIn').focus(); return; }
  const go = () => {
    if (!VS.on) return; const r = new SR(); VS.rec = r; r.lang = VS.lang; r.interimResults = true; r.continuous = true; r.maxAlternatives = 3;
    r.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) { const res = e.results[i], t = res[0].transcript; if (res.isFinal) $('#vTr').textContent = '“' + t + '”'; if (res.isFinal && !(res[0].confidence > 0 && res[0].confidence < 0.7)) { let done = false; for (let k = 0; k < res.length && !done; k++) { if (voiceExec(res[k].transcript, true) !== null) { vHandle(res[k].transcript); done = true; } } if (!done) vHandle(t); if (!VS.cont && done) { setTimeout(voiceStop, 900); } } } };
    r.onerror = e => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { VS.on = false; $('#vSt').textContent = 'Mikrofonga ruxsat berilmagan'; $('#vOrb').classList.add('off'); } };
    r.onend = () => { if (VS.on) setTimeout(go, 250); };
    try { r.start(); $('#vOrb').classList.remove('off'); } catch { }
  };
  go();
}
function voiceStop() { FRH('vstop0'); VS.on = false; try { VS.rec && VS.rec.abort(); } catch { } VS.rec = null; $('#btnMic').classList.remove('live'); const b = $('#vbar'); if (b) b.classList.remove('on'); FRH('vstop'); }
function voice() { VS.on ? voiceStop() : voiceStart(); }

/* =====================================================================
   v4: QULAYLIKLAR (slayddagi ro'yxat bo'yicha kengaytirildi)
   ko'rish · eshitish · harakat · diqqat/o'qish · tezkor profillar
   ===================================================================== */
function applyA11y() {
  const r = document.documentElement, S = (k, on, v = 'on') => on ? r.setAttribute(k, v) : r.removeAttribute(k);
  r.style.setProperty('--scale', a11y.scale);
  S('data-contrast', a11y.contrast, 'high'); S('data-font', a11y.dys, 'dys'); S('data-motion', a11y.motion || a11y.simple, 'off'); S('data-big', a11y.big);
  S('data-sp', a11y.sp > 0, String(a11y.sp)); S('data-lh', a11y.lh > 0, String(a11y.lh)); S('data-ruler', a11y.ruler); S('data-cursor', a11y.cursor); S('data-focus', a11y.focus);
  S('data-links', a11y.links); S('data-simple', a11y.simple); S('data-filt', !!a11y.filt, a11y.filt || '');
  const ru = $('#ruler'); if (ru) ru.hidden = !a11y.ruler; if (!a11y.dwell && window.dwellOff) window.dwellOff();
  LS.set('ilb_a11y', a11y); fxRestart(); abarSync(); signSync();
}
const A11Y_G = [
  ['Ko\'rish', 'eye', [['talkback', 'TalkBack', 'Tugmani bir marta bossangiz nomini aytadi, ikki marta bossangiz ochadi (ko\'rish qiyin bo\'lganlar uchun)'], ['contrast', 'Yuqori kontrast', 'Qora fon, sariq matn — ko\'rish qiyin bo\'lganlar uchun'], ['scale', 'Matn o\'lchami', '', 'range', [1, 1.6, .05]], ['filt', 'Rang rejimi', 'Ranglarga bog\'liqlikni kamaytiradi', 'sel', [['', 'Standart'], ['gray', 'Oq-qora (kulrang)'], ['sat', 'To\'yingan, aniq ranglar'], ['warm', 'Iliq (ko\'zni asrash)'], ['inv', 'Teskari (yorug\'likka sezgir)']]], ['cursor', 'Katta kursor', 'Sichqoncha ko\'rsatkichi kattalashadi'], ['focus', 'Qalin fokus ramkasi', 'Klaviatura bilan yurganda aniq ko\'rinadi'], ['links', 'Havolalarni ajratish', 'Barcha havolalar tagiga chiziladi va ajratiladi'], ['read', 'Matnni bosib eshitish', 'Matnga bosing — ovoz chiqarib o\'qib beradi'], ['autoread', 'Sahifa nomini aytish', 'Sahifa almashganda sarlavha o\'qiladi'], ['rate', 'Ovoz tezligi', '', 'range', [.6, 1.4, .1]]]],
  ['Eshitish', 'ear', [['cap', 'Subtitr (ovoz matni)', 'Har bir ovozli o\'qish ekranda matn bo\'lib chiqadi'], ['vis', 'Vizual va tebranish signallari', 'Xabarlar ekran yonishi va telefon tebranishi bilan ham bildiriladi'], ['sign', 'Imo-ishora avatari (beta)', 'Ekranda avatar so\'z va gaplarni imo-ishorada ko\'rsatadi. Ilova gapirgan matn ham ishoraga o\'tadi']]],
  ['Harakat', 'hand', [['big', 'Katta tugmalar', 'Bosish oson: tugmalar kattaroq'], ['dwell', 'Bosmasdan tanlash', 'Tugma ustida 1,3 soniya tursangiz, u o\'zi bosiladi'], ['notimer', 'Vaqt chegarasiz o\'yinlar', 'Taymer va tushayotgan so\'zlar o\'rniga tinch rejim'], ['vfb', 'Ovozli tasdiq', 'Ovozli buyruq bajarilganda ovozda tasdiqlaydi']]],
  ['Diqqat va o\'qish', 'brain', [['dys', 'O\'qishga qulay shrift', 'Disleksiya uchun harflar aniq shrift'], ['sp', 'Harf va so\'z oralig\'i', '', 'range', [0, 3, 1]], ['lh', 'Qator balandligi', '', 'range', [0, 3, 1]], ['ruler', 'O\'qish chizg\'ichi', 'Faqat bitta qator yorqin — qolgani xiralashadi'], ['simple', 'Sodda ko\'rinish', 'Bezaklar, yon panellar va animatsiyalar o\'chadi'], ['motion', 'Animatsiyani o\'chirish', 'Harakatlanuvchi effektlarsiz']]]
];
const A11Y_GI = { eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', ear: '<path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a2.500 2.500 0 0 1-5 0"/><path d="M12 8a2 2 0 0 1 2 2"/>', hand: '<path d="M8 13V5a1.500 1.500 0 0 1 3 0v6M11 11V3.500a1.500 1.500 0 0 1 3 0V11M14 11V5a1.500 1.500 0 0 1 3 0v8a7 7 0 0 1-7 7H9a6 6 0 0 1-4.500-2L3 15a1.500 1.500 0 0 1 2.500-1.500L8 16"/>', brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V4a3 3 0 0 0-3 0zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>' };
const A11Y_P = [
  ['eye', 'Ko\'rish qiyin', { scale: 1.3, contrast: true, cursor: true, focus: true, links: true, read: false, talkback: true, autoread: true, vfb: true, dys: false }],
  ['ear', 'Eshitish qiyin', { cap: true, vis: true, read: false, notimer: false, sign: true }],
  ['hand', 'Harakat cheklovi', { big: true, dwell: true, notimer: true, vfb: true, focus: true, cursor: true }],
  ['brain', 'Diqqat / disleksiya', { dys: true, sp: 2, lh: 2, ruler: true, simple: true, notimer: true }]
];
const A11Y_RV = { sp: ['Oddiy', 'Biroz', 'Keng', 'Juda keng'], lh: ['Oddiy', 'Biroz', 'Keng', 'Juda keng'] };
const a11yVal = (k, v) => A11Y_RV[k] ? A11Y_RV[k][v] : k === 'scale' ? Math.round(v * 100) + '%' : k === 'rate' ? '×' + (+v).toFixed(1) : v;
const a11yOn = (k) => { const v = a11y[k], d = A11Y0[k]; return typeof d === 'boolean' ? !!v : v !== d; };
function a11yRow([k, l, , t, o]) {
  if (t === 'range') return `<div class="qr"><div class="qt"><label for="a-${k}">${l}</label><b id="av-${k}">${a11yVal(k, a11y[k])}</b></div><input id="a-${k}" type="range" min="${o[0]}" max="${o[1]}" step="${o[2]}" value="${a11y[k]}" data-k="${k}"><div class="qe"><span>${k === 'rate' ? 'Sekin' : k === 'scale' ? '100%' : 'Oddiy'}</span><span>${k === 'rate' ? 'Tez' : k === 'scale' ? '160%' : 'Juda keng'}</span></div></div>`;
  if (t === 'sel') return `<div class="qr"><div class="qt"><label for="a-${k}">${l}</label></div><select id="a-${k}" data-k="${k}">${o.map(([v, n]) => `<option value="${v}" ${a11y[k] === v ? 'selected' : ''}>${n}</option>`).join('')}</select></div>`;
  const on = !!a11y[k];
  return `<label class="qr qs" for="a-${k}"><span class="ql">${l}</span><span class="qo">${on ? 'Yoq' : 'O\'chiq'}</span><span class="tg"><input id="a-${k}" type="checkbox" role="switch" data-k="${k}" ${on ? 'checked' : ''}><i></i></span></label>`;
}
let aOpen = 0, aQ = '';
function openA11y() {
  const p = $('#panel'); p.hidden = false;
  const X = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const sv = i => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${A11Y_GI[i]}</svg>`;
  p.innerHTML = `<aside class="side a11y-p q-p" role="dialog" aria-modal="true" aria-label="Qulaylik sozlamalari"><span class="q-grab" aria-hidden="true"></span>
    <div class="q-h"><div><span class="eyebrow">Hamma uchun</span><h2>Qulaylik</h2></div><button class="q-x" data-act="close-panel" aria-label="Yopish">${X}</button></div>
    <div class="q-body"><label class="q-s"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="qSearch" type="search" placeholder="Sozlamani qidirish" aria-label="Sozlamani qidirish" autocomplete="off" value="${esc(aQ)}"></label><div id="qBody"></div></div>
    <div class="q-f"><button class="q-reset" data-act="a11y-reset">Qayta tiklash</button><button class="btn" data-act="close-panel">Tayyor</button></div></aside>`;
  const allRows = A11Y_G.flatMap(([h, , rows]) => rows.map(r => [h, r]));
  const render = () => {
    const act = allRows.filter(([, r]) => a11yOn(r[0]));
    let h = '';
    if (aQ) {
      const q = aQ.toLowerCase(), m = allRows.filter(([g, r]) => r[1].toLowerCase().includes(q) || g.toLowerCase().includes(q));
      h = m.length ? `<div class="q-card q-open">${m.map(([, r]) => a11yRow(r)).join('')}</div>` : '<p class="q-none">Hech narsa topilmadi</p>';
    } else {
      h = (act.length ? `<div class="q-chips" role="group" aria-label="Yoqilgan sozlamalar">${act.map(([, r]) => `<button class="q-chip" data-off="${r[0]}" aria-label="${esc(r[1])} — o'chirish">${esc(r[1].split(' — ')[0])}<b aria-hidden="true">✕</b></button>`).join('')}</div>` : '')
        + `<div class="q-sub">Tezkor profil</div><div class="q-pre">${A11Y_P.map(([i, n, o], x) => { const on = Object.entries(o).every(([k, v]) => a11y[k] === v) && Object.entries(o).some(([k, v]) => v !== A11Y0[k]); return `<button data-pre="${x}" aria-pressed="${on}" class="${on ? 'on' : ''}">${sv(i)}<span>${n}</span></button>`; }).join('')}</div>`
        + A11Y_G.map(([n, i, rows], x) => { const c = rows.filter(r => a11yOn(r[0])).length, op = aOpen === x;
          return `<section class="q-card ${op ? 'q-open' : ''}"><button class="q-hd" data-grp="${x}" aria-expanded="${op}"><span class="q-ic">${sv(i)}</span><span class="q-nm">${n}</span>${c ? `<span class="q-n">${c}</span>` : ''}<svg class="q-ch" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>${op ? `<div class="q-rows">${i === 'brain' ? '<p class="q-sample">Har kuni ozgina o\'qish — katta natija beradi.</p>' : ''}${rows.map(a11yRow).join('')}</div>` : ''}</section>`; }).join('');
    }
    $('#qBody').innerHTML = h;
  };
  render();
  const body = $('#qBody');
  $('#qSearch').oninput = e => { aQ = e.target.value.trim(); render(); };
  body.addEventListener('click', e => {
    const g = e.target.closest('[data-grp]'); if (g) { aOpen = aOpen === +g.dataset.grp ? -1 : +g.dataset.grp; render(); const n = $(`[data-grp="${aOpen}"]`); n && n.focus(); return; }
    const o = e.target.closest('[data-off]'); if (o) { const k = o.dataset.off; a11y[k] = A11Y0[k]; applyA11y(); render(); return; }
    const pr = e.target.closest('[data-pre]'); if (pr) { const [, n, o2] = A11Y_P[+pr.dataset.pre]; if (pr.getAttribute('aria-pressed') === 'true') Object.keys(o2).forEach(k => a11y[k] = A11Y0[k]); else Object.assign(a11y, A11Y0, o2); applyA11y(); render(); toast(pr.getAttribute('aria-pressed') === 'true' ? 'Profil o\'chirildi' : '✓ ' + n); }
  });
  body.addEventListener('input', e => { const el = e.target; if (el.type !== 'range') return; const k = el.dataset.k; a11y[k] = +el.value; $('#av-' + k).textContent = a11yVal(k, a11y[k]); applyA11y(); });
  body.addEventListener('change', e => { const el = e.target, k = el.dataset.k; if (!k) return;
    if (el.type === 'checkbox') { a11y[k] = el.checked; applyA11y(); const so = el.closest('.qs'); so && (so.querySelector('.qo').textContent = el.checked ? 'Yoq' : 'O\'chiq'); }
    else if (el.tagName === 'SELECT') { a11y[k] = el.value; applyA11y(); } });
}

/* ---- Yordamchi qismlar: chizg'ich, bosmasdan tanlash, subtitr, signal, oflayn, yorliqlar ---- */
function a11yInit() {
  document.body.insertAdjacentHTML('beforeend', '<div id="ruler" class="ruler" hidden aria-hidden="true"></div><div id="dwell" class="dwell" hidden aria-hidden="true"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="18"/></svg></div><div id="cap" class="capbar" hidden role="status"></div><div id="flash" class="flash" aria-hidden="true"></div><div id="ann" class="sr-only" aria-live="polite" role="status"></div>');
  const ru = $('#ruler'); ru.hidden = !a11y.ruler;
  const mv = y => { if (a11y.ruler) ru.style.top = (y - 32) + 'px'; };
  addEventListener('mousemove', e => mv(e.clientY), { passive: true }); addEventListener('touchmove', e => mv(e.touches[0].clientY), { passive: true });
  addEventListener('focusin', e => { if (a11y.ruler && e.target.getBoundingClientRect) { const r = e.target.getBoundingClientRect(); mv(r.top + r.height / 2); } });
  // bosmasdan tanlash
  let dt = null, dp = null; const ring = $('#dwell'), CL = 'button,a[href],[data-act],summary,.tab,.opt,.g-o,.tk,.lt,.bit,.rd,.mc,.cl,input[type=checkbox],select';
  window.dwellOff = () => { clearTimeout(dt); dt = null; ring.hidden = true; dp = null; };
  addEventListener('mousemove', e => {
    if (!a11y.dwell) return; const el = e.target.closest && e.target.closest(CL); if (!el || el.disabled) return dwellOff();
    if (dp && Math.hypot(e.clientX - dp.x, e.clientY - dp.y) < 12 && dp.el === el) return;
    dwellOff(); dp = { x: e.clientX, y: e.clientY, el }; ring.style.left = (e.clientX + 14) + 'px'; ring.style.top = (e.clientY + 14) + 'px'; ring.hidden = false; ring.classList.remove('go'); void ring.offsetWidth; ring.classList.add('go');
    dt = setTimeout(() => { ring.hidden = true; el.click(); dp = null; }, 1300);
  }, { passive: true });
  document.addEventListener('mouseleave', dwellOff);
  // oflayn
  const net = () => { const e = $('#aNet'); if (e) e.textContent = navigator.onLine ? '● Onlayn' : '○ Oflayn'; };
  addEventListener('offline', () => { toast('○ Internet yo\'q. Oflayn rejim: ochilgan sahifalar ishlayveradi.', true); net(); }); addEventListener('online', () => { toast('● Internet qaytdi'); net(); });
  // yorliqlar
  addEventListener('keydown', e => {
    if (!e.altKey || e.ctrlKey || e.metaKey || !me()) return; const k = e.key.toLowerCase(), R = ['home', 'lessons', 'library', 'films', 'today', 'practice', 'live', 'plans'];
    if (k >= '1' && k <= '8') { e.preventDefault(); closeModal(); location.hash = '#/' + R[+k - 1]; } else if (k === 'a') { e.preventDefault(); openA11y(); } else if (k === 'm') { e.preventDefault(); voice(); } else if (k === 'y') { e.preventDefault(); openBot(); }
  });
}
let capT = 0;
function showCap(t) { if (!a11y.cap) return; const c = $('#cap'); if (!c) return; c.textContent = String(t).slice(0, 220); c.hidden = false; clearTimeout(capT); capT = setTimeout(() => c.hidden = true, Math.min(14000, 2500 + String(t).length * 70)); }
function flashAlert() { if (!a11y.vis) return; const f = $('#flash'); if (f) { f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); } try { navigator.vibrate && navigator.vibrate([90, 50, 90]); } catch { } }

/* =====================================================================
   v5: Tarif limitlari · Saralanganlar · Talkback · Qulaylikni o'chirish
   ===================================================================== */
const LIM = k => (PLAN_LIMITS[plan()] || PLAN_LIMITS.free)[k];
const limOf = (p, k) => PLAN_LIMITS[p][k];
const limTxt = (p, k) => { const v = limOf(p, k); return v >= 999 ? 'cheksiz' : v; };
const needPlan = (k, i) => i < limOf('monthly', k) ? 'monthly' : 'yearly';
const KIND_N = { lessons: 'dars', books: 'kitob', films: 'film', days: 'kunlik reja', games: "o'yin", signs: 'imo-ishora', words: "lug'at so'zi" };
const cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);
const lockTag = (k, i) => PLAN_NAME[needPlan(k, i)];

function paywall(msg, kind, i) {
  if (isGuest()) return needLogin('Bu kontentni ochish');
  const p = plan(), nxt = p === 'free' ? (kind && i != null && !isNaN(i) ? needPlan(kind, i) : 'monthly') : 'yearly';
  const rows = kind && KIND_N[kind]
    ? ['free', 'monthly', 'yearly'].map(t => `<li class="${t === p ? 'cur' : ''}"><span>${PLAN_NAME[t]}</span><b>${limTxt(t, kind)} ${limOf(t, kind) >= 999 ? '' : 'ta '}${KIND_N[kind]}</b></li>`).join('')
    : ['lessons', 'books', 'films', 'games', 'signs'].map(k => `<li><span>${cap1(KIND_N[k])}</span><b>${limTxt('free', k)} → ${limTxt('monthly', k)} → ${limTxt('yearly', k)}</b></li>`).join('');
  modal(`<div class="dlg-h"><span class="eyebrow">Obunachilar uchun</span><button class="x" data-act="close" aria-label="Yopish">✕</button></div>
    <div style="text-align:center"><div class="pw-lock"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></div>
    <h2>${msg || (kind && KIND_N[kind] ? `Bu ${KIND_N[kind]} ${PLAN_NAME[nxt]} tarifda ochiladi` : 'Bu kontent obuna bilan ochiladi')}</h2>
    <p class="lead" style="margin:0 auto 14px;font-size:1rem">${kind ? 'Har bir tarifda ochiq miqdor:' : 'Tariflar bo\'yicha ochiq miqdor (Free → Pro → Premium):'}</p>
    <ul class="pwl">${rows}</ul>
    <div class="stack" style="justify-content:center;margin-top:18px">${p === 'yearly' ? '' : `<button class="btn ${nxt === 'yearly' ? 'gold' : ''}" data-act="pay" data-p="${nxt}">${nxt === 'yearly' ? '👑' : '✨'} ${PLAN_NAME[nxt]} tarif — ${money(PRICES[nxt])} so'm</button>`}<button class="btn ghost" data-act="goto-plans">💎 Tariflarni solishtirish</button></div></div>`, 'sm');
}
const limitsHTML = p => `<ul class="lims">${['lessons', 'books', 'films', 'games', 'signs'].map(k => `<li><b>${limTxt(p, k)}</b> ${KIND_N[k]}</li>`).join('')}</ul>`;

/* ---------- Saralanganlar ---------- */
const VF = Object.assign({ lib: 'all', film: 'all' }, LS.get('ilb_vf', {}));
const vfSet = (k, v) => { VF[k] = v; LS.set('ilb_vf', VF); };
const favCount = (k, tr = track()) => favSet(tr, k).filter(Boolean).length;
const vtabs = (key, items) => `<div class="vtabs" role="tablist">${items.map(([v, l, n]) => `<button role="tab" aria-selected="${VF[key] === v}" class="${VF[key] === v ? 'on' : ''}" data-act="vf" data-key="${key}" data-v="${v}">${l}<b data-vc="${key}-${v}">${n}</b></button>`).join('')}</div>`;
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.500-4.600-9.500-9.300C1.200 8.600 3 5 6.500 5c2 0 3.500 1.100 5.500 3.300C14 6.100 15.500 5 17.500 5 21 5 22.800 8.600 21.500 11.700 19.500 16.400 12 21 12 21z"/></svg>';
const favBtn = (k, i, on) => `<button class="favb ${on ? 'on' : ''}" data-act="fav-card" data-k="${k}" data-i="${i}" aria-pressed="${on}" aria-label="${on ? 'Saralanganlardan olib tashlash' : 'Saralashga qo\'shish'}">${HEART}</button>`;
const emptyBox = (ic, h, p) => `<div class="card vempty"><div class="ve-ic">${ic}</div><h3>${h}</h3><p style="color:var(--muted)">${p}</p></div>`;

VIEWS.library = () => {
  const tr = track(), bk = BOOKS[tr], u = me(), lim = LIM('books'), rd = u.reads[tr] || [], mode = VF.lib, nr = rd.filter(Boolean).length;
  const idx = bk.map((_, i) => i).filter(i => mode === 'fav' ? isFav('b', i) : mode === 'read' ? rd[i] : true);
  return `<div class="phead"><div class="wrap"><div><span class="eyebrow">Kutubxona</span><h1 class="h2">${T().icon} <span class="grad-t">50 ta mashhur kitob</span> · ${T().name}</h1>
    <p class="lead" style="margin:0"><b>${lim} ta</b> kitob ochiq</p></div>${trackTabs()}</div></div>
  <section class="blk" style="padding-top:26px"><div class="wrap">${vtabs('lib', [['all', 'Barchasi', bk.length], ['fav', '❤️ Saralanganlar', favCount('b')], ['read', '📖 O\'qilgan', nr]])}
  ${idx.length ? `<div class="shelf">${idx.map(i => {
    const b = bk[i], lk = lockedFree(i, 'books'), [c1, c2] = PAL[i % PAL.length].split(','), fv = isFav('b', i);
    return `<div class="book rv z" role="button" tabindex="0" style="background:linear-gradient(150deg,${c1},${c2})" data-act="${lk ? 'paywall' : 'open-book'}" data-k="books" data-i="${i}" aria-label="Kitob ${i + 1}: ${esc(b[0])}, ${esc(b[1])}${lk ? ' (' + lockTag('books', i) + ' tarifda ochiladi)' : ''}${fv ? ', saralangan' : ''}">
      <span class="bk-art">${coverArt(i)}</span><span class="bk-top"><span class="no">№${String(i + 1).padStart(2, '0')}</span></span><span class="sh"></span>
      <span class="bk-t"><span class="bk-rule"></span><h3>${esc(b[0])}</h3><small>${esc(b[1])}</small></span>${lk ? `<span class="lk" aria-hidden="true"><b>🔒</b><small>${lockTag('books', i)}</small></span>` : favBtn('b', i, fv)}</div>`;
  }).join('')}</div>` : emptyBox('❤️', mode === 'fav' ? 'Hali saralangan kitob yo\'q' : 'Hali o\'qilgan kitob yo\'q', mode === 'fav' ? 'Kitob kartasidagi ❤️ tugmasini bosing — kitob shu yerda saqlanadi.' : 'Kitobni oching — u shu yerga qo\'shiladi.')}</div></section>`;
};

VIEWS.films = () => {
  const u = me(), tr = u.track, fl = FILMS[tr], lim = LIM('films'), seenA = u.films[tr] || [], mode = VF.film;
  const idx = fl.map((_, i) => i).filter(i => mode === 'fav' ? isFav('f', i) : mode === 'seen' ? seenA[i] : true);
  return `<div class="phead"><div class="wrap"><div><span class="eyebrow">Filmlar</span><h1 class="h2">${T().icon} Ilhom va <span class="grad-t">o'rganish</span> uchun filmlar</h1>
    <p class="lead" style="margin:0">${fl.length} ta film · <b>${lim} ta</b> ochiq</p></div>${trackTabs()}</div></div>
  <section class="blk" style="padding-top:26px"><div class="wrap">${vtabs('film', [['all', 'Barchasi', fl.length], ['fav', '❤️ Saralanganlar', favCount('f')], ['seen', '✓ Ko\'rilgan', seenA.filter(Boolean).length]])}
  ${idx.length ? `<div class="grid g2">${idx.map((i, n) => {
    const f = fl[i], [c1, c2] = PAL[(i + 2) % PAL.length].split(','), seen = seenA[i], lk = lockedFree(i, 'films'), fv = isFav('f', i);
    return `<article class="card film rv d${n % 2} ${lk ? 'flk' : ''}"><div class="poster" style="background:linear-gradient(160deg,${c1},${c2})"><span><em aria-hidden="true">🎬</em>${f[1]}</span>${lk ? `<span class="plk"><b>🔒</b><small>${lockTag('films', i)}</small></span>` : favBtn('f', i, fv)}</div>
      <div class="body"><h3>${esc(f[0])}</h3><div class="row"><span class="chip">${f[3]}</span>${seen ? '<span class="chip">✓ Ko\'rilgan</span>' : ''}${lk ? `<span class="chip soon">${lockTag('films', i)} tarifda</span>` : ''}</div>
      <p style="color:var(--muted)">${esc(f[2])}</p>
      ${lk ? `<button class="btn sm" data-act="paywall" data-k="films" data-i="${i}">🔒 Ochish</button>` : `<a class="btn sm ghost" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(f[0] + ' ' + f[1] + ' trailer')}">▶ Treyler</a>
      <button class="btn sm" data-act="film-seen" data-i="${i}">${seen ? 'Bekor qilish' : '✔ Ko\'rdim'}</button>`}</div></article>`;
  }).join('')}</div>` : emptyBox('🎞️', mode === 'fav' ? 'Hali saralangan film yo\'q' : 'Hali ko\'rilgan film yo\'q', mode === 'fav' ? 'Film posteridagi ❤️ tugmasini bosing — film shu yerda saqlanadi.' : '«Ko\'rdim» tugmasini bosing — film shu yerga qo\'shiladi.')}</div></section>`;
};
function favToggleCard(el) {
  const k = el.dataset.k, i = +el.dataset.i, kind = k === 'b' ? 'books' : 'films', key = k === 'b' ? 'lib' : 'film';
  if (lockedFree(i, kind)) return paywall(null, kind, i);
  const on = toggleFav(k, i); toast(on ? '❤️ Saralanganlarga qo\'shildi' : 'Saralanganlardan olib tashlandi');
  if (VF[key] === 'fav') { const y = scrollY; route(); scrollTo(0, y); return; }
  el.classList.toggle('on', on); el.setAttribute('aria-pressed', on); el.setAttribute('aria-label', on ? 'Saralanganlardan olib tashlash' : 'Saralashga qo\'shish');
  const c = $(`[data-vc="${key}-fav"]`); if (c) c.textContent = favCount(k);
}

/* ---------- Ovoz tili: o'zbekcha ovoz bo'lmasa — turkcha (yaqin talaffuz) ---------- */
function voiceLang(lang) {
  if (lang !== 'uz-UZ' || !('speechSynthesis' in window)) return lang;
  const vs = speechSynthesis.getVoices(); if (vs.some(v => /^uz/i.test(v.lang))) return 'uz-UZ'; if (vs.some(v => /^tr/i.test(v.lang))) return 'tr-TR'; return 'uz-UZ';
}

/* ---------- TALKBACK: bir bosish — aytib beradi, ikki marta — ochadi ---------- */
const TB = { el: null, t: 0, ptr: 0, pass: 0, n: LS.get('ilb_tbn', 0) };
const TB_SEL = 'button,a[href],[role=button],[role=tab],[role=switch],[role=radio],[role=checkbox],summary,input,select,textarea,label,[data-act]';
const emo = s => s.replace(/[\p{Extended_Pictographic}️‍]/gu, ' ').replace(/\s+/g, ' ').trim();
function tbLabel(el) {
  let n = el.getAttribute('aria-label') || '';
  if (!n && el.id) { const lb = document.querySelector(`label[for="${el.id}"]`); if (lb) n = lb.textContent; }
  if (!n) n = el.getAttribute('title') || el.getAttribute('placeholder') || '';
  if (!n) n = el.innerText || el.textContent || '';
  if (!n) { const tt = el.querySelector('.tt'); n = tt ? tt.textContent : ''; }
  n = emo(n).slice(0, 140) || 'Nomsiz element';
  const tag = el.tagName, ty = (el.getAttribute('type') || '').toLowerCase(), rl = el.getAttribute('role') || '';
  let role = 'tugma', st = '';
  if (tag === 'A') role = 'havola';
  else if (tag === 'INPUT' && (ty === 'checkbox' || rl === 'switch')) { role = 'yoqish-o\'chirish tugmasi'; st = el.checked ? 'hozir yoqilgan' : 'hozir o\'chiq'; }
  else if (tag === 'INPUT' && ty === 'range') { role = 'slayder'; st = 'qiymati ' + el.value; }
  else if (tag === 'INPUT' || tag === 'TEXTAREA') role = 'yozuv maydoni';
  else if (tag === 'SELECT') { role = 'tanlov ro\'yxati'; st = 'tanlangan: ' + emo(el.options[el.selectedIndex]?.text || ''); }
  else if (rl === 'tab') { role = 'bo\'lim'; st = el.getAttribute('aria-selected') === 'true' ? 'tanlangan' : ''; }
  else if (rl === 'radio') { role = 'tanlov'; st = el.getAttribute('aria-checked') === 'true' ? 'tanlangan' : ''; }
  else if (tag === 'SUMMARY') { role = 'ochiladigan bo\'lim'; st = el.parentElement.open ? 'ochiq' : 'yopiq'; }
  if (el.getAttribute('aria-pressed') === 'true') st = 'bosilgan'; if (el.disabled) st = 'faol emas';
  return [n + ',', role, st].filter(Boolean).join(' ').replace(/,\s*,/g, ',');
}
function tbSay(el, kb) {
  const prev = document.querySelector('.tb-on'); if (prev) prev.classList.remove('tb-on'); el.classList.add('tb-on'); TB.el = el; TB.t = Date.now();
  let t = tbLabel(el); if (TB.n < 4 && !el.disabled) { t += kb ? '. Ochish uchun Enter.' : '. Ochish uchun ikki marta bosing.'; TB.n++; LS.set('ilb_tbn', TB.n); }
  speak(t, 'uz-UZ');
}
function tbInit() {
  document.addEventListener('pointerdown', () => { TB.ptr = Date.now(); }, true);
  document.addEventListener('click', e => {
    if (!a11y.talkback || !e.target.closest) return; const now = Date.now();
    if (now < TB.pass || e.detail === 0) return;            // klaviatura/dasturiy bosish va 2-bosish oqibati — o'tkaziladi
    const el = e.target.closest(TB_SEL);
    if (el && !el.closest('#ruler,#dwell')) {
      if (TB.el === el && now - TB.t < 4500) { el.classList.remove('tb-on'); TB.el = null; TB.pass = now + 500; return; } // ikkinchi bosish
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); tbSay(el); return;
    }
    const tx = e.target.closest('h1,h2,h3,h4,p,li,td,th,dt,dd,small,figcaption,.lead,.chip,label'); // oddiy matn — o'qib beradi
    if (tx) { const t = emo(tx.innerText || ''); if (t) speak(t.slice(0, 300), 'uz-UZ'); }
  }, true);
  document.addEventListener('focusin', e => {
    if (!a11y.talkback || Date.now() - TB.ptr < 700) return; const el = e.target.closest && e.target.closest(TB_SEL); if (el) tbSay(el, true);
  });
}

/* ---------- Faol qulayliklar paneli va «Hammasini o'chirish» ---------- */
function a11yActive() {
  const out = [];
  A11Y_G.forEach(([, , rows]) => rows.forEach(([k, l, , t, o]) => {
    if (t === 'soon') return;
    if (t === 'range') { const on = k === 'scale' ? a11y[k] !== 1 : k === 'rate' ? a11y[k] !== 1 : a11y[k] > 0; if (on) out.push([k, l + ': ' + (k === 'scale' ? Math.round(a11y[k] * 100) + '%' : k === 'rate' ? '×' + a11y[k] : a11y[k])]); }
    else if (t === 'sel') { if (a11y[k]) out.push([k, l + ': ' + ((o.find(x => x[0] === a11y[k]) || [])[1] || a11y[k])]); }
    else if (a11y[k]) out.push([k, l]);
  }));
  return out;
}
function a11yOff(k) { a11y[k] = A11Y0[k]; applyA11y(); }
function a11yOffAll() { a11y = Object.assign({}, A11Y0); applyA11y(); speechSynthesis && speechSynthesis.cancel(); toast('✓ Barcha qulayliklar o\'chirildi'); const p = $('#panel'); if (p && !p.hidden) openA11y(); }
function abarSync() {
  let b = $('#abar'); const list = me() ? a11yActive() : []; document.documentElement.toggleAttribute('data-abar', list.length > 0);
  if (!list.length) { if (b) b.hidden = true; return; }
  if (!b) { b = document.createElement('div'); b.id = 'abar'; b.className = 'abar'; document.body.appendChild(b); b.addEventListener('click', e => { const t = e.target.closest('[data-ab]'); if (!t) return; const a = t.dataset.ab; if (a === 'tog') { b.classList.toggle('open'); abarSync(); } else if (a === 'all') a11yOffAll(); else if (a === 'set') { b.classList.remove('open'); openA11y(); } else a11yOff(a); }); }
  b.hidden = false; const open = b.classList.contains('open');
  b.innerHTML = `<button class="ab-pill" data-ab="tog" aria-expanded="${open}" aria-label="Yoqilgan qulayliklar: ${list.length} ta. ${open ? 'Yopish' : 'Boshqarish'}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC2.a11y}</svg><span><b>${list.length}</b> qulaylik yoqilgan</span><i>${open ? '⌄' : '⌃'}</i></button>
    ${open ? `<div class="ab-list"><ul>${list.map(([k, l]) => `<li><span>${esc(l)}</span><button data-ab="${k}" aria-label="${esc(l)} — o'chirish">O'chirish</button></li>`).join('')}</ul><div class="ab-act"><button class="btn sm" data-ab="all">⏻ Hammasini o'chirish</button><button class="btn sm ghost" data-ab="set">⚙ Sozlamalar</button></div></div>` : ''}`;
}

/* =====================================================================
   v7: IMO-ISHORA AVATARI — jonli yuz, 5 barmoqli qo'llar, ~62 ta so'z
   - Yuz: ko'z qovog'i (pirpirash), qarash, qosh, og'iz shakllari, yonoq, burun
   - Qo'l: har barmoq alohida bukiladi (A, B, 1, V, L, Y, C, O…), 2 bo'g'inli qo'l-tirsak
   - Tanani nafas olishi, bosh qimirlashi
   - TalkBack bilan bog'langan: tugma nomi aytilganda avatar ham ishoralaydi
   DIQQAT: ishoralar umumiy tasviriy (ikonik) harakatlar asosida tuzilgan va hali
   surdotarjimon tomonidan TASDIQLANMAGAN. Haqiqiy O'zbek imo-ishora tili (UzSL) uchun
   mutaxassis videolarini js/signclips.js ga qo'shing — avatar o'rniga shu video ijro etiladi.
   ===================================================================== */
const SKIN = '#f0c4a0', SKIN2 = '#cf9a72', HAIR = '#2a2233', LIP = '#b5534b';
const LM = { FH: [124, 56], TP: [102, 66], EYE: [120, 80], EAR: [98, 88], NO: [128, 98], MO: [126, 112], CH: [126, 134], NK: [126, 154], CS: [122, 198], CSL: [104, 204], BL: [124, 244], FR: [112, 222], OUT: [48, 168], UP: [100, 38], MID: [118, 170] };
const mir = p => [260 - p[0], p[1]];
const hp = (p, s, r, z, o) => [p[0], p[1], s || 'open', r || 0, z || 1, o === undefined ? 1 : o];
const MH = (p, s, r, z, o) => hp(mir(p), s, r === undefined ? 0 : -r, z, o);
const REST = { D: [102, 274, 'relax', 6, 1, 1], N: [158, 274, 'relax', -6, 1, 1], hd: [0, 0, 0], br: 0, bt: 0, mo: 'smile', gz: [0, 0] };
// barmoq bukilishi: [bosh barmoq, ko'rsatkich, o'rta, nomsiz, jimjiloq], yoyilish
const SHAPE = {
  open: [[0, .05, 0, 0, .05], .55], relax: [[.3, .28, .32, .38, .42], .18], flat: [[.8, 0, 0, 0, 0], 0], fist: [[.25, 1, 1, 1, 1], 0], fistT: [[.85, 1, 1, 1, 1], 0],
  point: [[.85, 0, 1, 1, 1], 0], v: [[.85, 0, 0, 1, 1], .75], l: [[0, 0, 1, 1, 1], .3], y: [[0, 1, 1, 1, 0], .8], thumb: [[0, 1, 1, 1, 1], 0], three: [[0, 0, 0, 1, 1], .5],
  four: [[.9, 0, 0, 0, 0], .4], c: [[.35, .42, .42, .42, .42], .2], o: [[.55, .62, .62, .62, .62], 0], bunch: [[.6, .72, .72, .72, .72], 0], pinch: [[.65, .65, 0, 0, 0], .5],
  claw: [[.3, .5, .5, .5, .5], .5], pinky: [[.9, 1, 1, 1, 0], 0], horn: [[.9, 0, 1, 1, 0], .7], hook: [[.8, .55, 1, 1, 1], 0], pointf: [[.85, .1, 1, 1, 1], 0]
};
const MOUTHS = { smile: [.75, 0, .85], flat: [.55, 0, 0], open: [.7, .7, .3], o: [.25, .6, 0], wide: [.95, .45, .7], sad: [.55, 0, -.8], mm: [.45, 0, .1], ee: [.9, .15, .4], talk: [.6, .35, .2] };
const hv = a => { const sh = SHAPE[a[2]] || SHAPE.open; return [a[0], a[1], a[3], a[4], a[5], ...sh[0], sh[1]]; };    // [x,y,rot,z,o,c0..c4,sp]
const toPose = f => ({ D: hv(f.D), N: hv(f.N), hd: f.hd.slice(), br: f.br, bt: f.bt, mo: MOUTHS[f.mo].slice(), gz: f.gz.slice() });
const clone = o => JSON.parse(JSON.stringify(o));
const merge = (base, f) => { const n = Object.assign({}, base); ['D', 'N', 'hd', 'br', 'bt', 'mo', 'gz'].forEach(k => { if (f[k] !== undefined) n[k] = f[k]; }); return n; };
const fr = (d, o) => Object.assign({ d }, o);
// harakat yordamchilari
const wave = (p, s, a, n, d) => Array.from({ length: n }, (_, k) => fr(d, { D: hp([p[0] + (k % 2 ? 12 : -12), p[1] - (k % 2 ? 2 : 0)], s, k % 2 ? -a : a, 1, 1) }));
const circ = (c, s, r, d, hand) => [[0, -r], [r, 0], [0, r], [-r, 0], [0, -r]].map(o => { const q = [c[0] + o[0], c[1] + o[1]]; return fr(d, hand === 'N' ? { N: MH(q, s) } : { D: hp(q, s) }); });
const tap = (p, s, n, d, rot, ex) => Array.from({ length: n * 2 }, (_, k) => fr(d, Object.assign({ D: hp([p[0], p[1] + (k % 2 ? 0 : 7)], s, rot || 0) }, ex || {})));
const END = fr(420, { D: REST.D, N: REST.N, hd: [0, 0, 0], br: 0, bt: 0, mo: 'smile', gz: [0, 0] });
const SGN = (n, a, f, free) => ({ n, a, f: [...f, END], free });

const SIGNS = {
  /* ---------- BEPUL (15) ---------- */
  salom: SGN('Salom', 'salom salomlar assalomu alaykum hello hi привет здравствуйте', [fr(380, { D: hp(LM.FH, 'flat', -10), hd: [-3, 0, 0], br: .6, mo: 'smile' }), fr(320, { D: hp([66, 72], 'flat', -28), br: .5 }), ...wave([64, 74], 'open', 18, 5, 170)], 1),
  xayr: SGN('Xayr', "xayr hayr ko'rishguncha bye goodbye пока свидания", [fr(380, { D: hp([66, 120], 'open', -8), br: .3, mo: 'smile' }), ...[1, 2, 3, 4, 5, 6].map(k => fr(150, { D: hp([66, 120], k % 2 ? 'four' : 'flat', k % 2 ? 22 : -6) }))], 1),
  rahmat: SGN('Rahmat', 'rahmat raxmat tashakkur thanks thank спасибо', [fr(420, { D: hp(LM.MO, 'flat', 12, 1, .6), hd: [0, 2, 0], mo: 'smile', br: .4 }), fr(520, { D: hp([112, 160], 'flat', -6, 1.12, 1), hd: [0, 6, 0], mo: 'smile' }), fr(300, { hd: [0, 0, 0] })], 1),
  iltimos: SGN('Iltimos', 'iltimos please пожалуйста', [fr(400, { D: hp(LM.CS, 'flat', 0, 1, .9), br: .5, mo: 'smile' }), ...circ(LM.CS, 'flat', 12, 170), fr(250, { hd: [0, 3, 0] })], 1),
  ha: SGN('Ha', "ha albatta xo'p xop yes да", [fr(350, { D: hp([104, 188], 'fist', 0), mo: 'smile', br: .3 }), ...[0, 1, 2].flatMap(() => [fr(170, { D: hp([104, 204], 'fist', 18), hd: [0, 7, 0] }), fr(170, { D: hp([104, 190], 'fist', -4), hd: [0, -1, 0] })])], 1),
  yoq: SGN("Yo'q", "yo'q yoq emas no нет", [fr(380, { D: hp([92, 150], 'v', 0), mo: 'flat', br: -.5, bt: -.6 }), ...[0, 1, 2, 3].map(k => fr(180, { D: hp([92, 150], k % 2 ? 'point' : 'v', k % 2 ? 22 : -22), hd: [k % 2 ? 4 : -4, 0, k % 2 ? 2 : -2], mo: 'flat', br: -.5, bt: -.6 }))], 1),
  men: SGN('Men', 'men menga mening meni i me я', [fr(420, { D: hp([112, 200], 'point', 78), hd: [0, 3, 0], mo: 'smile' }), fr(600, { D: hp([116, 200], 'point', 80) })], 1),
  sen: SGN('Sen / Siz', 'sen siz sizga sening sizning you ты вы', [fr(420, { D: hp([92, 160], 'point', 0, 1.35), mo: 'smile', br: .3, gz: [0, 0] }), fr(650, { D: hp([88, 154], 'point', 0, 1.5) })], 1),
  yaxshi: SGN('Yaxshi', "yaxshi ajoyib zo'r a'lo good great хорошо отлично", [fr(420, { D: hp([92, 160], 'thumb', 0), mo: 'wide', br: .6 }), fr(260, { D: hp([92, 150], 'thumb', 0), hd: [0, 5, 0] }), fr(600, { D: hp([92, 160], 'thumb', 0), hd: [0, 0, 0] })], 1),
  tushundim: SGN('Tushundim', 'tushundim tushunarli tushundik understood понял понятно', [fr(420, { D: hp(LM.TP, 'point', 8), mo: 'smile', br: .4 }), fr(260, { D: hp([100, 44], 'point', 30), hd: [0, 4, 0], br: .8 }), fr(560, { D: hp([100, 44], 'point', 30), mo: 'wide' })], 1),
  yordam: SGN('Yordam', 'yordam yordamchi помощь помоги help', [fr(420, { N: MH([116, 196], 'flat', 4), D: hp([112, 212], 'thumb', 0), br: .3, mo: 'smile' }), fr(300, { N: MH([116, 196], 'flat', 4), D: hp([112, 202], 'thumb', 0) }), fr(520, { N: MH([116, 168], 'flat', 4), D: hp([112, 176], 'thumb', 0), br: .6 })], 1),
  bosish: SGN('Bosish', 'bosish bos bosing bosib нажать press tap', [fr(380, { D: hp([100, 150], 'point', 0), mo: 'smile' }), ...[0, 1, 2].flatMap(() => [fr(200, { D: hp([100, 166], 'point', 0) }), fr(200, { D: hp([100, 150], 'point', 0) })])], 1),
  ochish: SGN('Ochish', "ochish och ochmoq oching ochiladi открыть open", [fr(420, { D: hp([100, 170], 'flat', 80), N: MH([100, 170], 'flat', -80), mo: 'o', br: .4 }), fr(520, { D: hp([72, 168], 'flat', 80), N: MH([72, 168], 'flat', -80), mo: 'o' })], 1),
  ikki: SGN('Ikki (2)', '2 ikki два two', [fr(420, { D: hp([98, 146], 'v', 0), mo: 'smile', br: .4 }), fr(700, { D: hp([98, 140], 'v', 0) })], 1),
  tugma: SGN('Tugma', 'tugma knopka кнопка button', [fr(420, { N: MH([112, 190], 'flat', 0), mo: 'smile' }), ...[0, 1].flatMap(() => [fr(200, { D: hp([112, 176], 'pinch', 0), N: MH([112, 190], 'flat', 0) }), fr(200, { D: hp([112, 190], 'pinch', 0), N: MH([112, 190], 'flat', 0) })])], 1),

  /* ---------- OYLIK / YILLIK (cheklovsiz) ---------- */
  kechirasiz: SGN('Kechirasiz', 'kechirasiz kechiring uzr извините простите sorry', [fr(420, { D: hp(LM.CS, 'fist', 0), mo: 'sad', br: -.3, bt: -.8, hd: [0, 4, 0] }), ...circ(LM.CS, 'fist', 11, 190)]),
  yomon: SGN('Yomon', 'yomon плохо bad', [fr(420, { D: hp([92, 160], 'thumb', 180), mo: 'sad', br: -.4, bt: -.8 }), fr(260, { D: hp([92, 172], 'thumb', 180), hd: [4, 4, 2] }), fr(500, { D: hp([92, 160], 'thumb', 180), hd: [-4, 4, -2] })]),
  tushunmadim: SGN('Tushunmadim', 'tushunmadim tushunmayman не понял непонятно', [fr(420, { D: hp(LM.TP, 'point', 8), br: -.2, bt: -.4, mo: 'flat' }), ...[0, 1, 2, 3].map(k => fr(200, { D: hp([88, 66], 'open', k % 2 ? 40 : 10), hd: [k % 2 ? 6 : -6, 0, k % 2 ? 3 : -3], br: -.3, bt: -.6, mo: 'flat' }))]),
  ism: SGN('Ism', 'ism ismim ismi имя name', [fr(420, { D: hp([112, 176], 'v', 90), N: MH([140, 176], 'v', -90), mo: 'smile', br: .3 }), ...[0, 1].flatMap(() => [fr(180, { D: hp([112, 186], 'v', 90), N: MH([140, 176], 'v', -90) }), fr(180, { D: hp([112, 172], 'v', 90), N: MH([140, 176], 'v', -90) })])]),
  oila: SGN('Oila', 'oila oilam семья family', [fr(400, { D: hp([104, 190], 'o', 0), N: MH([104, 190], 'o', 0), mo: 'smile' }), fr(520, { D: hp([72, 200], 'o', 20), N: MH([72, 200], 'o', -20) }), fr(520, { D: hp([104, 214], 'o', 0), N: MH([104, 214], 'o', 0) })]),
  ona: SGN('Ona', 'ona oyi mama мама мать mother', [fr(420, { D: hp(LM.CH, 'open', 0), mo: 'smile', br: .3 }), ...tap(LM.CH, 'open', 2, 170)]),
  ota: SGN('Ota', 'ota dada papa папа отец father', [fr(420, { D: hp(LM.FH, 'open', 0), mo: 'smile', br: .3 }), ...tap(LM.FH, 'open', 2, 170)]),
  dost: SGN("Do'st", "do'st dost friend друг подруга", [fr(420, { D: hp([112, 182], 'hook', 0), N: MH([112, 182], 'hook', 0), mo: 'smile' }), fr(420, { D: hp([108, 184], 'hook', 180), N: MH([108, 184], 'hook', 180), br: .3 })]),
  uy: SGN('Uy', 'uy uyim дом house home', [fr(420, { D: hp([92, 84], 'flat', 38), N: MH([92, 84], 'flat', -38), mo: 'smile' }), fr(500, { D: hp([92, 122], 'flat', 0), N: MH([92, 122], 'flat', 0) })]),
  maktab: SGN('Maktab', 'maktab школа school', [fr(420, { N: MH([116, 184], 'flat', 0), mo: 'smile' }), ...[0, 1].flatMap(() => [fr(230, { D: hp([116, 160], 'flat', 0), N: MH([116, 184], 'flat', 0) }), fr(230, { D: hp([116, 178], 'flat', 0), N: MH([116, 184], 'flat', 0) })])]),
  kitob: SGN('Kitob', 'kitob kitoblar kutubxona книга book', [fr(420, { D: hp([112, 190], 'flat', 90), N: MH([112, 190], 'flat', -90), mo: 'smile' }), fr(520, { D: hp([100, 190], 'flat', 40), N: MH([100, 190], 'flat', -40), br: .3 })]),
  dars: SGN('Dars', 'dars darslar урок lesson', [fr(420, { N: MH([110, 190], 'flat', -10), mo: 'smile' }), fr(260, { D: hp([112, 168], 'pinch', 0), N: MH([110, 190], 'flat', -10) }), fr(480, { D: hp([104, 120], 'pinch', 0), N: MH([110, 190], 'flat', -10), br: .4 })]),
  oqituvchi: SGN("O'qituvchi", "o'qituvchi ustoz учитель teacher", [fr(420, { D: hp([104, 62], 'pinch', 0), N: MH([104, 62], 'pinch', 0), mo: 'smile' }), fr(520, { D: hp([78, 70], 'pinch', 0), N: MH([78, 70], 'pinch', 0) }), fr(420, { D: hp([112, 176], 'flat', 0), N: MH([112, 176], 'flat', 0) })]),
  oquvchi: SGN("O'quvchi", "o'quvchi talaba ученик студент student", [fr(420, { N: MH([112, 190], 'flat', -8), mo: 'smile' }), fr(520, { D: hp([104, 90], 'pinch', 0), N: MH([112, 190], 'flat', -8) }), fr(520, { D: hp([112, 186], 'pinch', 0), N: MH([112, 190], 'flat', -8) })]),
  ish: SGN('Ish', 'ish ishlash работа работать work job', [fr(420, { D: hp([110, 184], 'fist', 0), N: MH([112, 190], 'fist', 0), mo: 'smile' }), ...[0, 1, 2].flatMap(() => [fr(170, { D: hp([110, 170], 'fist', 0) }), fr(170, { D: hp([110, 186], 'fist', 0) })])]),
  suv: SGN('Suv', 'suv вода water', [fr(420, { D: hp([116, 112], 'three', 0), mo: 'o', br: .3 }), ...[0, 1].flatMap(() => [fr(180, { D: hp([116, 112], 'three', 0) }), fr(180, { D: hp([116, 120], 'three', 8) })])]),
  ovqat: SGN('Ovqat', 'ovqat yemoq yeyman еда есть eat food', [fr(420, { D: hp([116, 124], 'bunch', 0), mo: 'smile', br: .3 }), ...[0, 1, 2].flatMap(() => [fr(200, { D: hp([118, 108], 'bunch', 0), mo: 'o', hd: [0, 2, 0] }), fr(200, { D: hp([116, 128], 'bunch', 0), mo: 'mm', hd: [0, 0, 0] })])]),
  ichmoq: SGN('Ichmoq', 'ichmoq ichish пить drink', [fr(420, { D: hp([108, 150], 'c', 0), mo: 'smile' }), fr(360, { D: hp([112, 112], 'c', -45), hd: [-6, -2, 0], mo: 'o' }), fr(420, { D: hp([108, 150], 'c', 0), hd: [0, 0, 0] })]),
  uxlash: SGN('Uxlash', 'uxlash uxlamoq uyqu спать сон sleep', [fr(420, { D: hp([110, 94], 'open', 20), mo: 'mm', br: -.3 }), fr(520, { D: hp([112, 116], 'bunch', 20), hd: [10, 6, 3], mo: 'flat', br: -.8 }), fr(420, { hd: [12, 7, 3] })]),
  sevmoq: SGN('Sevmoq', 'sevmoq sevaman sevgi любить любовь love', [fr(420, { D: hp([120, 200], 'fist', 0), N: MH([120, 200], 'fist', 0), mo: 'smile', br: .4 }), fr(480, { D: hp([114, 190], 'fist', -20), N: MH([114, 190], 'fist', 20), hd: [0, 3, 0], mo: 'wide', br: .6 })]),
  xursand: SGN('Xursand', 'xursand baxtli quvonch радостный счастлив happy', [fr(400, { D: hp([112, 190], 'flat', 0), mo: 'wide', br: .7 }), ...[0, 1, 2, 3].map(k => fr(190, { D: hp([112, 190 - (k % 2) * 22], 'flat', 0), N: MH([112, 190 - ((k + 1) % 2) * 22], 'flat', 0), mo: 'wide', br: .7 }))]),
  xafa: SGN('Xafa', 'xafa g\'amgin грустный печально sad', [fr(420, { D: hp([112, 112], 'open', 0), mo: 'sad', br: -.6, bt: -.9 }), fr(560, { D: hp([112, 160], 'open', 0), hd: [0, 7, 0], mo: 'sad', br: -.6, bt: -.9 })]),
  katta: SGN('Katta', 'katta большой big', [fr(420, { D: hp([92, 160], 'c', 80), N: MH([92, 160], 'c', -80), mo: 'o' }), fr(500, { D: hp([52, 160], 'c', 80), N: MH([52, 160], 'c', -80), mo: 'o', br: .5 })]),
  kichik: SGN('Kichik', 'kichik маленький small', [fr(420, { D: hp([62, 160], 'c', 80), N: MH([62, 160], 'c', -80) }), fr(500, { D: hp([104, 160], 'c', 80), N: MH([104, 160], 'c', -80), mo: 'flat' })]),
  kop: SGN("Ko'p", "ko'p много many much", [fr(420, { D: hp([104, 190], 'bunch', 0), N: MH([104, 190], 'bunch', 0), mo: 'smile' }), fr(520, { D: hp([56, 172], 'open', 0), N: MH([56, 172], 'open', 0), mo: 'o', br: .5 })]),
  bugun: SGN('Bugun', 'bugun bugungi сегодня today', [fr(420, { D: hp([110, 180], 'y', 0), N: MH([110, 180], 'y', 0), mo: 'smile' }), fr(240, { D: hp([110, 196], 'y', 0), N: MH([110, 196], 'y', 0) }), fr(400, { D: hp([110, 180], 'y', 0), N: MH([110, 180], 'y', 0) })]),
  ertaga: SGN('Ertaga', 'ertaga завтра tomorrow', [fr(420, { D: hp([112, 100], 'thumb', 20), mo: 'smile' }), fr(520, { D: hp([84, 80], 'thumb', 50), br: .3 })]),
  kecha: SGN('Kecha', 'kecha вчера yesterday', [fr(420, { D: hp([112, 100], 'thumb', 20), mo: 'smile' }), fr(520, { D: hp([138, 104], 'thumb', -30), hd: [0, 0, 0] })]),
  vaqt: SGN('Vaqt', 'vaqt soat время часы time', [fr(420, { N: MH([84, 200], 'fist', 0), mo: 'smile' }), fr(260, { D: hp([84, 196], 'point', 0), N: MH([84, 200], 'fist', 0) }), fr(500, { D: hp([84, 192], 'point', 0), N: MH([84, 200], 'fist', 0), br: .3 })]),
  qayer: SGN('Qayer', 'qayer qayerda где where', [fr(420, { D: hp([92, 150], 'point', 0), br: .8, mo: 'flat' }), ...[0, 1, 2, 3].map(k => fr(200, { D: hp([92, 150], 'point', k % 2 ? 22 : -22), br: .8, mo: 'flat' }))]),
  nima: SGN('Nima', 'nima что what', [fr(420, { D: hp([96, 190], 'open', 0), N: MH([96, 190], 'open', 0), br: .9, mo: 'flat' }), ...[0, 1].map(k => fr(260, { D: hp([k ? 70 : 100, 190], 'open', 12), N: MH([k ? 70 : 100, 190], 'open', -12), br: .9, mo: 'flat' }))]),
  kim: SGN('Kim', 'kim кто who', [fr(420, { D: hp([112, 112], 'pointf', 0), br: .9, mo: 'o' }), ...circ([112, 112], 'pointf', 7, 170)]),
  qachon: SGN('Qachon', 'qachon когда when', [fr(420, { N: MH([108, 188], 'point', 0), br: .8, mo: 'flat' }), ...circ([108, 188], 'point', 12, 170)]),
  nega: SGN('Nega', 'nega почему why', [fr(420, { D: hp(LM.FH, 'pinch', 0), br: .9, mo: 'flat' }), fr(420, { D: hp([92, 100], 'y', 0), br: .9, mo: 'flat' })]),
  kelmoq: SGN('Kelmoq', 'kelmoq kel keling kelaman приходить come', [fr(420, { D: hp([60, 150], 'point', 0), mo: 'smile' }), fr(520, { D: hp([112, 176], 'point', 0), br: .3 })]),
  bormoq: SGN('Bormoq', 'bormoq boraman ketmoq идти уйти go', [fr(420, { D: hp([112, 176], 'point', 0), mo: 'smile' }), fr(520, { D: hp([56, 140], 'point', 20), br: .3 })]),
  yopish: SGN('Yopish', 'yopish yop yoping yopmoq закрыть close', [fr(420, { D: hp([72, 170], 'flat', 80), N: MH([72, 170], 'flat', -80), mo: 'flat' }), fr(520, { D: hp([112, 170], 'flat', 80), N: MH([112, 170], 'flat', -80) })]),
  boshlash: SGN('Boshlash', 'boshlash boshlamoq начать start begin', [fr(420, { D: hp([112, 176], 'v', 20), N: MH([116, 176], 'flat', -10), mo: 'smile' }), fr(520, { D: hp([112, 176], 'v', 90), N: MH([116, 176], 'flat', -10), br: .4 })]),
  tohtash: SGN("To'xtash", "to'xtash to'xta stop стоп остановить", [fr(420, { D: hp([92, 130], 'flat', 0), N: MH([112, 190], 'flat', 0), mo: 'flat', br: .3 }), fr(280, { D: hp([112, 186], 'flat', 90), N: MH([112, 190], 'flat', 0), br: .2 })]),
  kutmoq: SGN('Kutmoq', 'kutmoq kuting ждать wait', [fr(420, { D: hp([104, 170], 'claw', 0), N: MH([104, 170], 'claw', 0), mo: 'flat' }), ...[0, 1, 2, 3].map(k => fr(240, { D: hp([104, 170], k % 2 ? 'claw' : 'open', 0), N: MH([104, 170], k % 2 ? 'open' : 'claw', 0), mo: 'mm' }))]),
  savol: SGN('Savol', 'savol вопрос question', [fr(420, { D: hp([96, 150], 'point', 0), br: .9, mo: 'flat' }), ...[0, 1, 2].map(k => fr(200, { D: hp([96, 150], 'hook', k % 2 ? 6 : -6), br: .9, mo: 'flat' }))]),
  javob: SGN('Javob', 'javob ответ answer', [fr(420, { D: hp([112, 118], 'point', 0), N: MH([112, 118], 'point', 0), mo: 'smile' }), fr(520, { D: hp([84, 160], 'point', 0), N: MH([84, 160], 'point', 0) })]),
  yozmoq: SGN('Yozmoq', 'yozmoq yozish писать write', [fr(420, { N: MH([104, 190], 'flat', 0), mo: 'smile' }), ...[0, 1, 2, 3].map(k => fr(200, { D: hp([112 + (k % 2) * 10, 184 + (k % 2) * 4], 'pinch', 12), N: MH([104, 190], 'flat', 0), hd: [0, 3, 0] }))]),
  oqimoq: SGN("O'qimoq", "o'qimoq o'qish читать read", [fr(420, { N: MH([110, 190], 'flat', 0), mo: 'smile' }), ...[0, 1, 2].map(k => fr(260, { D: hp([112, 120 + k * 22], 'v', 0), N: MH([110, 190], 'flat', 0), gz: [0, 1] }))]),
  korish: SGN("Ko'rmoq", "ko'rmoq ko'rish смотреть видеть see look", [fr(420, { D: hp([118, 84], 'v', 0), mo: 'smile' }), fr(520, { D: hp([92, 120], 'v', 0), br: .4, gz: [0, 0] })]),
  eshitmoq: SGN('Eshitmoq', 'eshitmoq eshit eshiting eshitaman eshitish слушать слышать hear listen', [fr(420, { D: hp([94, 88], 'c', 0), mo: 'smile' }), fr(520, { D: hp([92, 88], 'c', 0), hd: [-6, 0, -3], br: .5 })]),
  gapirmoq: SGN('Gapirmoq', 'gapirmoq gapirish говорить speak talk', [fr(420, { D: hp([112, 112], 'pointf', 0), mo: 'talk' }), ...[0, 1, 2].map(k => fr(200, { D: hp([k % 2 ? 100 : 114, 118], 'pointf', 0), mo: k % 2 ? 'o' : 'talk' }))]),
  kompyuter: SGN('Kompyuter', 'kompyuter компьютер computer pc', [fr(420, { N: MH([112, 190], 'flat', 0), mo: 'smile' }), ...[0, 1, 2, 3].map(k => fr(180, { D: hp([112 + (k % 2) * 8, 184], 'claw', 0), N: MH([112, 190], 'flat', 0) }))]),
  telefon: SGN('Telefon', 'telefon телефон phone', [fr(420, { D: hp([98, 96], 'y', 30), mo: 'smile' }), fr(500, { D: hp([98, 96], 'y', 30), hd: [-4, 0, -2], br: .3 })]),
  internet: SGN('Internet', 'internet интернет web', [fr(420, { D: hp([112, 180], 'claw', 0), N: MH([112, 180], 'claw', 0), mo: 'smile' }), ...circ([112, 180], 'claw', 10, 190)]),
  oyin: SGN("O'yin", "o'yin o'yinlar mashq игра игры game", [fr(420, { D: hp([92, 176], 'y', 20), N: MH([92, 176], 'y', -20), mo: 'wide', br: .5 }), ...[0, 1, 2].map(k => fr(170, { D: hp([92, 176], 'y', k % 2 ? 4 : 28), N: MH([92, 176], 'y', k % 2 ? -4 : -28), mo: 'wide' }))]),
  film: SGN('Film', 'film kino filmlar фильм кино movie', [fr(420, { D: hp([112, 180], 'flat', 90), N: MH([112, 180], 'flat', -90), mo: 'smile' }), ...[0, 1, 2].map(k => fr(200, { D: hp([112, 180], 'flat', k % 2 ? 90 : 70), N: MH([112, 180], 'flat', -90), br: .3 }))]),
  bir: SGN('Bir (1)', '1 bir один one', [fr(420, { D: hp([98, 146], 'point', 0), mo: 'smile' }), fr(700, { D: hp([98, 140], 'point', 0) })]),
  uch: SGN('Uch (3)', '3 uch три three', [fr(420, { D: hp([98, 146], 'three', 0), mo: 'smile' }), fr(700, { D: hp([98, 140], 'three', 0) })]),
  tort: SGN("To'rt (4)", "4 to'rt четыре four", [fr(420, { D: hp([98, 146], 'four', 0), mo: 'smile' }), fr(700, { D: hp([98, 140], 'four', 0) })]),
  besh: SGN('Besh (5)', '5 besh пять five', [fr(420, { D: hp([98, 146], 'open', 0), mo: 'smile' }), fr(700, { D: hp([98, 140], 'open', 0) })])
};
/* ---- v9: kitoblar asosida (Gallaudet ASL lug'ati, SASL, Simplified Signs, Juicy English, PRO-Sign CEFR) ---- */
// Dactil alifbo va raqamlar: Gallaudet (p. xviii), Juicy English (1-bet), SASL (15-17-betlar)
Object.assign(SHAPE, {
  fs_a: [[.25, 1, 1, 1, 1], 0], fs_b: [[.85, 0, 0, 0, 0], 0], fs_d: [[.6, 0, .85, .85, .85], 0], fs_e: [[.85, .92, .92, .92, .92], 0], fs_f: [[.65, .65, 0, 0, 0], .45],
  fs_g: [[.3, 0, 1, 1, 1], 0], fs_h: [[.5, 0, 0, 1, 1], 0], fs_i: [[.9, 1, 1, 1, 0], 0], fs_k: [[.2, 0, 0, 1, 1], .45], fs_m: [[1, .9, .9, .9, 1], 0], fs_n: [[1, .9, .9, 1, 1], 0],
  fs_r: [[.8, 0, 0, 1, 1], -.35], fs_s: [[.55, 1, 1, 1, 1], 0], fs_t: [[.5, 1, 1, 1, 1], 0], fs_u: [[.8, 0, 0, 1, 1], 0], fs_w: [[.8, 0, 0, 0, 1], .7],
  fs_6: [[.75, 0, 0, 0, .6], .5], fs_7: [[.75, 0, 0, .6, 0], .5], fs_8: [[.75, 0, .6, 0, 0], .5], fs_9: [[.75, .6, 0, 0, 0], .5]
});
const FSL = { a: ['fs_a', 0], b: ['fs_b', 0], c: ['c', 0], d: ['fs_d', 0], e: ['fs_e', 0], f: ['fs_f', 0], g: ['fs_g', 78], h: ['fs_h', 78], i: ['fs_i', 0], j: ['fs_i', 0], k: ['fs_k', 0], l: ['l', 0], m: ['fs_m', 0], n: ['fs_n', 0], o: ['o', 0], p: ['fs_k', 160], q: ['fs_g', 168], r: ['fs_r', 0], s: ['fs_s', 0], t: ['fs_t', 0], u: ['fs_u', 0], v: ['v', 0], w: ['fs_w', 0], x: ['hook', 0], y: ['y', 0], z: ['point', 0],
  0: ['o', 0], 1: ['point', 0], 2: ['v', 0], 3: ['three', 0], 4: ['four', 0], 5: ['open', 0], 6: ['fs_6', 0], 7: ['fs_7', 0], 8: ['fs_8', 0], 9: ['fs_9', 0] };
const FSP = [66, 132];
function fsSign(word) {
  const ch = [...String(word).toLowerCase().replace(/'/g, '')].filter(c => FSL[c]), f = [];
  ch.forEach((c, i) => {
    const [sh, rot] = FSL[c], x = FSP[0] + Math.min(i, 10) * 2.8, same = i && ch[i - 1] === c, y = FSP[1] + (same ? 5 : 0);
    if (c === 'z') [[0, -8], [16, -8], [0, 8], [16, 8]].forEach(o => f.push(fr(105, { D: hp([x - 6 + o[0], FSP[1] + o[1]], 'point', 0, 1.05, 1) })));
    else if (c === 'j') { f.push(fr(140, { D: hp([x, y], sh, -8, 1.05, 1) })); f.push(fr(150, { D: hp([x + 5, y + 10], sh, 34, 1.05, 1) })); }
    else f.push(fr(same ? 190 : 320, { D: hp([x, y], sh, rot, 1.05, 1) }));
  });
  if (f.length) f[0].mo = 'mm';
  return { n: word, fs: 1, f: [fr(260, { N: REST.N, hd: [0, 0, 0] }), ...f, END] };
}
const NUMS = (n, a, sh) => SGN(n, a, [fr(420, { D: hp([98, 146], sh, 0), mo: 'smile' }), fr(700, { D: hp([98, 140], sh, 0) })]);
const NS = {
  kar: SGN('Kar', "kar karlar eshitmaydigan deaf глухой", [fr(380, { D: hp([100, 92], 'point', -20), mo: 'mm' }), fr(380, { D: hp([118, 114], 'point', -20) })]),
  eshituvchi: SGN('Eshituvchi', 'eshituvchi eshituvchilar hearing слышащий', [fr(380, { D: hp([124, 128], 'point', 10), mo: 'talk' }), ...circ([124, 132], 'point', 9, 170)]),
  ishora: SGN('Ishora', 'ishora ishoralar imo sign знак жест', [fr(380, { D: hp([108, 168], 'point', 0), N: MH([108, 168], 'point', 0), mo: 'smile' }), ...[[0, -9], [9, 0], [0, 9], [-9, 0], [0, -9]].map(o => fr(150, { D: hp([108 + o[0], 168 + o[1]], 'point', 0), N: MH([108 - o[0], 168 - o[1]], 'point', 0) }))]),
  mayli: SGN('Mayli', 'mayli okay ok ладно', [fr(380, { D: hp([100, 150], 'pinch', 0), mo: 'smile', hd: [0, 2, 0] }), fr(300, { D: hp([100, 150], 'pinch', 0), hd: [0, -1, 0] })]),
  ehtimol: SGN('Ehtimol', 'ehtimol balki maybe возможно', [0, 1, 2, 3].map(k => fr(260, { D: hp([100, k % 2 ? 196 : 164], 'flat', 90), N: MH([100, k % 2 ? 164 : 196], 'flat', -90), br: .5, hd: [k % 2 ? 4 : -4, 0, 0], mo: 'mm' }))),
  biz: SGN('Biz', 'biz bizning bizga bizni we our us мы наш', [fr(380, { D: hp([104, 178], 'point', 78), mo: 'smile' }), fr(520, { D: hp([152, 178], 'point', 78) })]),
  ular: SGN('Ular', 'ular ularning ularga they their them они', [fr(380, { D: hp([92, 150], 'point', -35), mo: 'smile', gz: [-1, 0] }), fr(480, { D: hp([60, 162], 'point', -50), gz: [-1, 0] })]),
  u: SGN('U', 'u uni unga uning he she him her он она', [fr(380, { D: hp([76, 168], 'point', -55), gz: [-1, 0], mo: 'smile' }), fr(500, { D: hp([70, 170], 'point', -55), gz: [-1, 0] })]),
  tanishmoq: SGN('Tanishmoq', 'tanishmoq tanishdik tanishuv uchrashmoq meet познакомиться', [fr(400, { D: hp([86, 172], 'point', 0), N: MH([86, 172], 'point', 0), mo: 'smile' }), fr(520, { D: hp([122, 172], 'point', 0), N: MH([122, 172], 'point', 0), br: .5 })]),
  yana: SGN('Yana', 'yana qayta takror again снова ещё', [fr(380, { N: MH([150, 188], 'flat', -90), D: hp([104, 130], 'bunch', 0), mo: 'smile' }), fr(480, { D: hp([128, 162], 'bunch', 30) }), fr(300, { D: hp([150, 186], 'flat', 60) })]),
  sekin: SGN('Sekin', 'sekin asta sekinroq slow медленно', [fr(380, { N: MH([150, 192], 'flat', -90), D: hp([118, 192], 'flat', 0), mo: 'smile' }), fr(900, { D: hp([160, 172], 'flat', 10) })]),
  tez: SGN('Tez', 'tez tezda tezroq fast quick быстро', [fr(300, { D: hp([96, 150], 'l', -20), mo: 'wide', br: .4 }), fr(110, { D: hp([92, 150], 'point', -20) }), fr(110, { D: hp([96, 150], 'l', -20) }), fr(110, { D: hp([92, 150], 'point', -20) })]),
  organmoq: SGN("O'rganmoq", "o'rganmoq o'rganish o'rgan o'rganaman learn study учить учиться изучать", [fr(380, { N: MH([150, 188], 'flat', -90), D: hp([150, 186], 'flat', 90), mo: 'smile' }), fr(500, { D: hp([124, 62], 'bunch', 0), hd: [0, 2, 0], br: .4 })]),
  xohlamoq: SGN('Xohlamoq', 'xohlamoq xohlayman istayman istamoq want хотеть', [fr(380, { D: hp([92, 176], 'claw', 0), N: MH([92, 176], 'claw', 0), br: .3 }), fr(480, { D: hp([104, 206], 'claw', 0), N: MH([104, 206], 'claw', 0), mo: 'mm' })]),
  yoqtirmoq: SGN('Yoqtirmoq', 'yoqtirmoq yoqadi yoqtiraman like нравиться', [fr(380, { D: hp([118, 188], 'pinch', 0), mo: 'smile', br: .3 }), fr(480, { D: hp([96, 172], 'pinch', -10) })]),
  dost: SGN("Do'st", "do'st do'stim do'stlar friend друг", [fr(380, { D: hp([112, 170], 'hook', 0), N: MH([112, 170], 'hook', 0), mo: 'smile' }), fr(300, { D: hp([126, 172], 'hook', 20), N: MH([126, 172], 'hook', -20) }), fr(300, { D: hp([118, 168], 'hook', -20), N: MH([118, 168], 'hook', 20) }), fr(300, { D: hp([126, 172], 'hook', 20), N: MH([126, 172], 'hook', -20) })]),
  bola: SGN('Bola', 'bola bolalar farzand child kid ребёнок дети', [fr(380, { D: hp([78, 216], 'flat', 90), mo: 'smile' }), ...[0, 1, 2].map(k => fr(180, { D: hp([78, k % 2 ? 210 : 218], 'flat', 90) }))]),
  kasal: SGN('Kasal', 'kasal betob sick ill больной', [fr(420, { D: hp([124, 58], 'point', 0), N: MH([126, 232], 'point', 0), mo: 'sad', br: -.3, hd: [0, 3, 0] }), fr(600, { D: hp([124, 60], 'point', 0), N: MH([126, 236], 'point', 0), mo: 'sad' })]),
  uy: SGN('Uy', 'uy uyim дом house home', [fr(420, { D: hp([124, 100], 'flat', 35), N: MH([124, 100], 'flat', -35), mo: 'smile' }), fr(380, { D: hp([100, 122], 'flat', 35), N: MH([100, 122], 'flat', -35) }), fr(420, { D: hp([94, 164], 'flat', 0), N: MH([94, 164], 'flat', 0) })]),
  mashina: SGN('Mashina', 'mashina avtomobil haydamoq haydash car drive машина водить', [fr(380, { D: hp([110, 172], 'fist', -10), N: MH([110, 172], 'fist', 10), mo: 'o' }), ...[0, 1, 2, 3].map(k => fr(200, { D: hp([110, 172], 'fist', k % 2 ? 14 : -14), N: MH([110, 172], 'fist', k % 2 ? 14 : -14) }))]),
  sovuq: SGN('Sovuq', 'sovuq sovuqqotmoq cold холодно', [fr(300, { D: hp([108, 176], 'fist', 0), N: MH([108, 176], 'fist', 0), mo: 'ee', br: -.2 }), ...[0, 1, 2, 3, 4, 5, 6, 7].map(k => fr(70, { D: hp([108 + (k % 2 ? 3 : -3), 176], 'fist', 0), N: MH([108 + (k % 2 ? 3 : -3), 176], 'fist', 0), hd: [k % 2 ? 1 : -1, 0, 0] }))]),
  mushuk: SGN('Mushuk', 'mushuk mushuklar cat кошка кот', [fr(380, { D: hp([112, 102], 'pinch', 0), N: MH([112, 102], 'pinch', 0), mo: 'smile' }), ...[0, 1].flatMap(() => [fr(170, { D: hp([88, 106], 'pinch', -8), N: MH([88, 106], 'pinch', 8) }), fr(170, { D: hp([112, 102], 'pinch', 0), N: MH([112, 102], 'pinch', 0) })])]),
  daraxt: SGN('Daraxt', 'daraxt daraxtlar tree дерево', [fr(380, { N: MH([130, 178], 'fist', 0), D: hp([130, 112], 'open', 0), mo: 'smile' }), ...[0, 1, 2, 3].map(k => fr(160, { D: hp([130, 112], 'open', k % 2 ? 14 : -14) }))]),
  otirmoq: SGN("O'tirmoq", "o'tirmoq o'tiring o'tir sit сидеть садиться", [fr(380, { N: MH([128, 186], 'v', 90), D: hp([128, 150], 'v', 180), mo: 'smile' }), fr(420, { D: hp([128, 180], 'v', 180) })]),
  bilmoq: SGN('Bilmoq', 'bilmoq bilaman bilasiz know знать', [fr(380, { D: hp([120, 58], 'flat', 0), mo: 'smile', br: .3 }), ...tap([120, 58], 'flat', 2, 130)]),
  nol: NUMS('Nol (0)', '0 nol ноль zero', 'o'), olti: NUMS('Olti (6)', '6 olti шесть six', 'fs_6'), yetti: NUMS('Yetti (7)', '7 yetti семь seven', 'fs_7'),
  sakkiz: NUMS('Sakkiz (8)', '8 sakkiz восемь eight', 'fs_8'), toqqiz: NUMS("To'qqiz (9)", "9 to'qqiz девять nine", 'fs_9')
};
Object.assign(SIGNS, NS);
const SRC_NAME = { G: 'Gallaudet ASL', J: 'Juicy English', S: 'SASL', SS: 'Simplified Signs' };
const MODBR = { q: .9, wh: -.55, imp: -.35 }, MODBT = { q: 0, wh: -.6, imp: -.4 }, MODTXT = { q: 'ha/yo\'q savoli: qosh ko\'tarilgan', wh: 'so\'roq so\'zi: qosh chimirilgan, oxirida', imp: 'buyruq: qattiq yuz' };
const srcTxt = id => { const a = (window.SIGN_SRC || {})[id]; return a && a.length ? '📖 ' + a.map(k => SRC_NAME[k]).join(' · ') : '⚠ kitoblarda topilmadi'; };
const SG_TIME = new Set(['bugun', 'ertaga', 'kecha']), SG_WH = new Set(['nima', 'kim', 'qayer', 'qachon', 'nega']);

const SIGN_ORDER = Object.keys(SIGNS);
const SIGN_FREE = SIGN_ORDER.filter(k => SIGNS[k].free);
// ruxsat: Free — SIGN_FREE; Pro/Premium — hammasi (PLAN_LIMITS.signs)
const SIGN_RANK = SIGN_FREE.concat(SIGN_ORDER.filter(k => !SIGNS[k].free));
const SW = {}; SIGN_ORDER.forEach(id => SIGNS[id].a.split(' ').forEach(w => { SW[VN(w)] = id; }));
const SIGN_STOP = new Set('uchun va bilan ham ga da dan bu shu u ular lar ni ning ta marta degan deb yoki yana ilovasi sahifasi oyna ochildi bo\'limi'.split(' '));
const sgOk = id => SIGN_RANK.indexOf(id) < LIM('signs');
const SG = { trail: { D: [], N: [] }, mouth: null, open: false, q: [], busy: false, speed: .85, raf: 0, cur: toPose(REST), tw: null, cut: false, blink: 0, nextBlink: 1500, live: null, talk: 0, lbl: '' };
function signLookup(w) {
  if (SW[w]) return SW[w]; if (SIGN_STOP.has(w)) return null;
  for (const suf of ['lar', 'ni', 'ga', 'da', 'dan', 'ning', 'im', 'ingiz', 'ing', 'si', 'mi', 'chi', 'lari', 'ishi', 'ish']) if (w.length > suf.length + 2 && w.endsWith(suf) && SW[w.slice(0, -suf.length)]) return SW[w.slice(0, -suf.length)];
  if (w.length >= 5) for (const k in SW) if (k.length >= 4 && (w.startsWith(k) || k.startsWith(w) && w.length >= 5)) return SW[k];
  return null;
}

/* ---- SVG chizish ---- */
function handSVG(id) {
  return `<g id="${id}"><path class="pl" d="M-12 0v-20q0-8 8-8h16q8 0 8 8v20q0 6-6 6h-20q-6 0-6-6z" fill="${SKIN}" stroke="${SKIN2}" stroke-width="1.6"/>
    <g class="fo"></g><g class="ff"></g><path class="th0" d="" fill="none" stroke="${SKIN2}" stroke-width="8.2" stroke-linecap="round" stroke-linejoin="round"/><path class="th1" d="" fill="none" stroke="${SKIN}" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}
function signSVG() {
  return `<svg class="sg-svg" id="sgSvg" viewBox="0 -14 260 286" role="img" aria-label="Imo-ishora avatari">
    <defs><linearGradient id="sgg" gradientUnits="userSpaceOnUse" x1="20" y1="170" x2="240" y2="320"><stop offset="0" stop-color="var(--a)"/><stop offset="1" stop-color="var(--b)"/></linearGradient>
     <linearGradient id="sgg2" gradientUnits="userSpaceOnUse" x1="240" y1="170" x2="20" y2="320"><stop offset="0" stop-color="var(--b)"/><stop offset="1" stop-color="var(--a)"/></linearGradient>
    <radialGradient id="sgs" gradientUnits="userSpaceOnUse" cx="122" cy="76" r="60"><stop offset="0" stop-color="#f8d8bb"/><stop offset=".7" stop-color="${SKIN}"/><stop offset="1" stop-color="#dba87e"/></radialGradient></defs>
    <g id="sgBody"><rect x="115" y="120" width="30" height="46" rx="12" fill="${SKIN2}"/>
      <path d="M26 320v-64c0-46 40-86 104-86s104 40 104 86v64z" fill="url(#sgg)"/><path d="M100 170l30 28 30-28" fill="${SKIN2}" stroke="#ffffff66" stroke-width="3" stroke-linejoin="round"/>
      <path d="M26 320v-64c0-46 40-86 104-86" fill="none" stroke="#00000022" stroke-width="3"/></g>
    <g id="sgTr"></g><g id="sgArmN"><path id="sgNu" fill="none" stroke="url(#sgg2)" stroke-width="24" stroke-linecap="round"/><path id="sgNf" fill="none" stroke="url(#sgg2)" stroke-width="21" stroke-linecap="round"/><path id="sgNw" fill="none" stroke="${SKIN2}" stroke-width="13" stroke-linecap="round"/>${handSVG('sgHN')}</g>
    <g id="sgArmD"><path id="sgDu" fill="none" stroke="url(#sgg2)" stroke-width="24" stroke-linecap="round"/><path id="sgDf" fill="none" stroke="url(#sgg2)" stroke-width="21" stroke-linecap="round"/><path id="sgDw" fill="none" stroke="${SKIN2}" stroke-width="13" stroke-linecap="round"/>${handSVG('sgHD')}</g>
    <g id="sgHead"><ellipse cx="92" cy="90" rx="7" ry="10" fill="${SKIN2}"/><ellipse cx="168" cy="90" rx="7" ry="10" fill="${SKIN2}"/>
      <path d="M130 40c-26 0-42 18-42 44 0 30 16 50 42 50s42-20 42-50c0-26-16-44-42-44z" fill="url(#sgs)" stroke="${SKIN2}" stroke-width="1.4"/>
      <g id="sgFace"><ellipse id="sgCkL" cx="108" cy="102" rx="9" ry="5.5" fill="#f08a7a" opacity=".25"/><ellipse id="sgCkR" cx="152" cy="102" rx="9" ry="5.5" fill="#f08a7a" opacity=".25"/>
        <path d="M128 90q-4 10 0 14q4 2 6 0" fill="none" stroke="${SKIN2}" stroke-width="2.2" stroke-linecap="round"/>
        <g id="sgEL"><ellipse class="ew" cx="114" cy="84" rx="9.5" ry="6.6" fill="#fff" stroke="#9a7a66" stroke-width="1"/><circle class="ir" cx="114" cy="84" r="4.6" fill="#4a3426"/><circle class="pu" cx="114" cy="84" r="2.2" fill="#120d0a"/><circle class="hl" cx="112.4" cy="82.2" r="1.3" fill="#fff"/><path class="lid" d="M104 84q10-10 20 0" fill="none" stroke="#2a2233" stroke-width="2.2" stroke-linecap="round"/></g>
        <g id="sgER"><ellipse class="ew" cx="146" cy="84" rx="9.5" ry="6.6" fill="#fff" stroke="#9a7a66" stroke-width="1"/><circle class="ir" cx="146" cy="84" r="4.6" fill="#4a3426"/><circle class="pu" cx="146" cy="84" r="2.2" fill="#120d0a"/><circle class="hl" cx="144.4" cy="82.2" r="1.3" fill="#fff"/><path class="lid" d="M136 84q10-10 20 0" fill="none" stroke="#2a2233" stroke-width="2.2" stroke-linecap="round"/></g>
        <path id="sgBrL" d="" fill="none" stroke="#2a2233" stroke-width="3.4" stroke-linecap="round"/><path id="sgBrR" d="" fill="none" stroke="#2a2233" stroke-width="3.4" stroke-linecap="round"/>
        <path id="sgMo" d="" fill="#7a2e2e" stroke="${LIP}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path id="sgTg" d="" fill="#d9776f"/></g>
      <path d="M86 84c-6-34 14-54 44-54 30 0 50 20 44 54-4-18-14-30-30-34-12 4-28 4-40 0-8 6-14 18-18 34z" fill="${HAIR}"/><path d="M104 40q24-10 46 0" fill="none" stroke="#ffffff22" stroke-width="3" stroke-linecap="round"/></g></svg>`;
}
const MS_SKIN = SKIN;
function armPath(sx, sy, tx, ty, side) {
  // tirsak: qo'l yaqin bo'lsa pastga va tashqariga buklanadi (oldidan ko'rinish — kalta bo'g'inlar)
  const MAXR = 134; let dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy); if (d > MAXR) { dx *= MAXR / d; dy *= MAXR / d; tx = sx + dx; ty = sy + dy; d = MAXR; }
  const out = side === 'N' ? 1 : -1, fold = Math.max(0, 128 - d), mx = (sx + tx) / 2, my = (sy + ty) / 2;
  const ex = mx + out * (6 + .14 * fold), ey = Math.min(270, my + 16 + .88 * fold * (dy < 40 ? 1 : .75));
  const ux = tx - ex, uy = ty - ey, ul = Math.hypot(ux, uy) || 1, wx = tx - ux / ul * 15, wy = ty - uy / ul * 15;
  return { u: `M${sx} ${sy}L${ex.toFixed(1)} ${ey.toFixed(1)}`, f: `M${ex.toFixed(1)} ${ey.toFixed(1)}L${wx.toFixed(1)} ${wy.toFixed(1)}`, w: `M${wx.toFixed(1)} ${wy.toFixed(1)}L${tx.toFixed(1)} ${ty.toFixed(1)}`, tx, ty, ang: Math.atan2(ty - ey, tx - ex) * 180 / Math.PI };
}
const FL = [[-7.6, 18, 'i'], [-2.6, 20.5, 'm'], [2.6, 18.5, 'r'], [7.6, 14.5, 'p']];
function drawHand(g, H, mirror) {
  const cl = v => Math.max(0, Math.min(1, v)), [x, y, rot, z, o] = H, c0 = cl(H[5]), cs = [H[6], H[7], H[8], H[9]].map(cl), sp = H[10]; let outl = '', fill = '', nails = '';
  FL.forEach((f, i) => {
    const ang = (i - 1.5) * sp * .26 + 0, dx = Math.sin(ang), dy = -Math.cos(ang), c = cs[i], L1 = f[1] * .56, L2 = f[1] * .44;
    const s1 = L1 * Math.cos(c * 1.25), s2 = L2 * Math.cos(c * 2.6), bx = f[0], by = -26;
    const p1 = [bx + dx * s1, by + dy * s1], p2 = [p1[0] + dx * s2, p1[1] + dy * s2];
    const d = `M${bx} ${by}L${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    const d2 = `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    outl += `<path d="${d}" stroke="${SKIN2}" stroke-width="8.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; fill += `<path d="${d}" stroke="${SKIN}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d2}" stroke="${SKIN}" stroke-width="6.2" fill="none" stroke-linecap="round"/>`;
    if (c < .55) nails += `<ellipse cx="${p2[0].toFixed(1)}" cy="${(p2[1] + dy * -.5).toFixed(1)}" rx="2.1" ry="2.6" fill="#f7dccb" opacity=".85" transform="rotate(${(ang * 57.3).toFixed(0)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)})"/>`;
  });
  g.querySelector('.fo').innerHTML = outl; g.querySelector('.ff').innerHTML = fill + nails;
  const ta = (-64 + c0 * 104) * Math.PI / 180, ta2 = ta + c0 * .7, b = [-10.5, -9], t1 = [b[0] + Math.sin(ta) * 12, b[1] - Math.cos(ta) * 12], t2 = [t1[0] + Math.sin(ta2) * 9.5, t1[1] - Math.cos(ta2) * 9.5];
  const td = `M${b[0]} ${b[1]}L${t1[0].toFixed(1)} ${t1[1].toFixed(1)}L${t2[0].toFixed(1)} ${t2[1].toFixed(1)}`; g.querySelector('.th0').setAttribute('d', td); g.querySelector('.th1').setAttribute('d', td);
  return o;
}
function signRender(p, now) {
  const br = Math.sin(now / 780) * 1.1, lift = k => Math.max(0, Math.min(1, (150 - p[k][1]) / 70)) * 6, S = { D: [88, 188 + br - lift('D')], N: [172, 188 + br - lift('N')] }, lean = ((p.D[0] + p.N[0]) / 2 - 130) * .045 + (p.D[0] - 130) * .02;
  if (SG.talk > 0 || SG.tw) { const tr = SG.trail; ['D', 'N'].forEach(k => { const a = tr[k], q = [p[k][0], p[k][1]]; if (!a.length || Math.hypot(a[a.length - 1][0] - q[0], a[a.length - 1][1] - q[1]) > 3) { a.push(q); if (a.length > 12) a.shift(); } }); } else { SG.trail.D.length = 0; SG.trail.N.length = 0; }
  $('#sgTr').innerHTML = ['D', 'N'].map(k => SG.trail[k].map((q, i, a) => `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${(1.4 + i * .5).toFixed(1)}" fill="#fff" opacity="${(i / a.length * .42).toFixed(2)}"/>`).join('')).join('');
  ['D', 'N'].forEach(k => {
    const H = p[k], ar = armPath(S[k][0], S[k][1], H[0], H[1], k);
    $('#sg' + k + 'u').setAttribute('d', ar.u); $('#sg' + k + 'f').setAttribute('d', ar.f); $('#sg' + k + 'w').setAttribute('d', ar.w);
    const g = $('#sgH' + k); drawHand(g, H); const m = k === 'N' ? -1 : 1, rot = H[2] * m + (ar.ang + 90) * .35 * m;
    g.setAttribute('transform', `translate(${ar.tx.toFixed(1)} ${ar.ty.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${(m * H[4] * H[3] * 1.42).toFixed(3)} ${(H[3] * 1.42).toFixed(3)})`);
  });
  const look = Math.max(-1, Math.min(1, (p.D[0] - 130) / 60)) * (p.D[1] < 170 ? 1 : .25), [hr0, hy, hx] = p.hd, hr = hr0 + look * 2.2; $('#sgBody').setAttribute('transform', `translate(0 ${br.toFixed(2)}) rotate(${lean.toFixed(2)} 130 300)`);
  $('#sgHead').setAttribute('transform', `translate(${hx} ${(hy + br * .6).toFixed(2)}) rotate(${hr} 130 134)`);
  $('#sgFace').setAttribute('transform', `translate(${(hx * .9 + p.gz[0] * .5 + look * 1.2).toFixed(2)} 0)`);
  // ko'z: pirpirash + qarash
  const bl = SG.blink > 0 ? Math.abs(Math.sin(Math.min(1, SG.blink / 140) * Math.PI)) : 0, op = Math.max(.06, 1 - bl * .95);
  ['L', 'R'].forEach((s, i) => { const g = $('#sgE' + s), cx = i ? 146 : 114; g.querySelector('.ew').setAttribute('ry', (6.6 * op).toFixed(2)); ['ir', 'pu', 'hl'].forEach(c => { const e = g.querySelector('.' + c); e.style.opacity = op < .3 ? 0 : 1; });
    const gx = p.gz[0] * 1.1 + look * 1.1, gy = p.gz[1] * 1.4; g.querySelector('.ir').setAttribute('cx', cx + gx); g.querySelector('.ir').setAttribute('cy', 84 + gy); g.querySelector('.pu').setAttribute('cx', cx + gx * 1.15); g.querySelector('.pu').setAttribute('cy', 84 + gy * 1.15); g.querySelector('.hl').setAttribute('cx', cx - 1.6 + gx); g.querySelector('.hl').setAttribute('cy', 82.2 + gy);
    g.querySelector('.lid').setAttribute('d', `M${cx - 10} 84q10 ${(-10 * op + 1).toFixed(1)} 20 0`); });
  // qosh
  const b = p.br, t = p.bt, ry = -b * 7;
  const bi = (67 + ry - t * 4).toFixed(1), bo = (68 + ry + t * 3).toFixed(1), bm = (63 + ry - Math.abs(t) * 1).toFixed(1);
  $('#sgBrL').setAttribute('d', `M103 ${bo} Q113 ${bm} 124 ${bi}`); $('#sgBrR').setAttribute('d', `M136 ${bi} Q147 ${bm} 157 ${bo}`);
  // og'iz
  let [w, o, s] = p.mo; const mq = SG.mouth; if (mq && mq.seq.length) { const k = Math.floor((now - mq.t0) / mq.step) % mq.seq.length, m = MOUTHS[mq.seq[Math.max(0, k)]]; if (now >= mq.t0) { w = lerp(w, m[0], .7); o = lerp(o, m[1], .85); s = lerp(s, m[2], .35); } }
  else if (SG.talk > 0) o = Math.max(o, .15 + .3 * Math.abs(Math.sin(now / 95)));
  const hw = 6 + 12 * w, cy = 112, yc = cy - s * 3.5, uc = cy - 1 + s * 5.5, lc = uc + 1.4 + o * 15, x1 = 130 - hw, x2 = 130 + hw;
  $('#sgMo').setAttribute('d', `M${x1.toFixed(1)} ${yc.toFixed(1)}Q130 ${uc.toFixed(1)} ${x2.toFixed(1)} ${yc.toFixed(1)}Q130 ${lc.toFixed(1)} ${x1.toFixed(1)} ${yc.toFixed(1)}Z`);
  $('#sgTg').setAttribute('d', o > .35 ? `M${(130 - hw * .45).toFixed(1)} ${(yc + o * 6).toFixed(1)}Q130 ${(yc + o * 11).toFixed(1)} ${(130 + hw * .45).toFixed(1)} ${(yc + o * 6).toFixed(1)}Q130 ${(lc - 1).toFixed(1)} ${(130 - hw * .45).toFixed(1)} ${(yc + o * 6).toFixed(1)}Z` : '');
  const ck = Math.max(0, s) * .38 + .12; $('#sgCkL').style.opacity = ck; $('#sgCkR').style.opacity = ck;
}
const ease = t => { const c1 = .8, c3 = c1 + 1, u = t - 1; return 1 + c3 * u * u * u + c1 * u * u; };   // tez boshlanadi, oxirida salgina oshib joyiga tushadi
const lerp = (a, b, t) => a + (b - a) * t;
const mixA = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const mixP = (a, b, t) => ({ D: mixA(a.D, b.D, t), N: mixA(a.N, b.N, t), hd: mixA(a.hd, b.hd, t), br: lerp(a.br, b.br, t), bt: lerp(a.bt, b.bt, t), mo: mixA(a.mo, b.mo, t), gz: mixA(a.gz, b.gz, t) });
function signLoop(now) {
  if (!SG.open) return; const dt = SG.last ? now - SG.last : 16; SG.last = now;
  if (SG.blink > 0) SG.blink -= dt; else { SG.nextBlink -= dt; if (SG.nextBlink <= 0) { SG.blink = 150; SG.nextBlink = 2200 + Math.random() * 2600; } }
  const tw = SG.tw; if (tw) { if (SG.cut) { SG.tw = null; SG.cur = tw.to; tw.res(); } else { const t = Math.min(1, (now - tw.t0) / tw.ms); SG.cur = mixP(tw.from, tw.to, ease(t)); if (t >= 1) { SG.tw = null; SG.cur = tw.to; tw.res(); } } }
  if ($('#sgSvg')) signRender(SG.cur, now); SG.raf = requestAnimationFrame(signLoop);
}
const animTo = (to, ms) => new Promise(res => { SG.tw = { from: SG.cur, to, t0: performance.now(), ms: Math.max(60, ms / SG.speed), res }; });
const SIGN_VERIFIED = new Set();   // surdotarjimon tasdiqlagan ishoralar id si shu yerga qo'shiladi
async function signPlayOne(it, last) {
  const mod = it.mod || null, id = it.id, s = it.fs ? fsSign(it.fs) : SIGNS[id]; if (!s) return; const clip = id && (window.SIGN_CLIPS || {})[id];
  const cap = $('#sgCap'); cap && (cap.innerHTML = it.fs ? `<b>${esc(String(it.fs).toUpperCase().split('').join('-'))}</b><small>🔤 dactil alifbo (ASL)</small>` : `<b>${esc(s.n)}</b><small>${SIGN_VERIFIED.has(id) ? '✓ tasdiqlangan' : esc(srcTxt(id))}${mod ? ' · ' + esc(MODTXT[mod]) : ''}</small>`);
  $$('.sg-chips button').forEach(b => b.classList.toggle('on', id && b.dataset.s === id));
  if (clip) { await signClip(clip); return; }
  SG.talk = 1; let cur = clone(SG.cur); const VMAP = { a: 'open', o: 'o', u: 'o', e: 'ee', i: 'ee', m: 'mm', b: 'mm', p: 'mm' }, fl = last ? s.f : s.f.slice(0, -1), tot = fl.reduce((a, f) => a + f.d, 0) / SG.speed, seq = [...VN(s.n).replace(/[^a-z]/g, '')].map(ch => VMAP[ch] || 'talk');
  SG.mouth = seq.length ? { seq, t0: performance.now() + 250, step: Math.max(90, (tot - 500) / seq.length) } : null;
  for (const f of fl) { if (!SG.open || SG.cut) break; const rel = last && f === s.f[s.f.length - 1], m = mod && !rel ? mod : null;
    cur = merge(cur, { D: f.D ? hv(f.D) : undefined, N: f.N ? hv(f.N) : undefined, hd: f.hd || (m === 'q' ? [0, 2, 0] : m === 'wh' ? [3, 0, 0] : undefined), br: m ? MODBR[m] : f.br, bt: m ? MODBT[m] : f.bt, mo: f.mo ? MOUTHS[f.mo].slice() : (m === 'imp' ? MOUTHS.flat.slice() : undefined), gz: f.gz }); await animTo(clone(cur), f.d); await new Promise(r => setTimeout(r, 50 / SG.speed)); }
  SG.talk = 0; SG.mouth = null;
}
function signClip(url) {
  return new Promise(res => { const st = $('.sg-stage'); if (!st) return res(); const v = document.createElement('video'); v.src = url; v.className = 'sg-clip'; v.muted = true; v.playsInline = true; v.autoplay = true; st.appendChild(v);
    const done = () => { v.remove(); res(); }; v.onended = done; v.onerror = done; setTimeout(done, 12000); });
}
async function signPump() {
  if (SG.busy) return; SG.busy = true;
  while (SG.q.length && SG.open) { SG.cut = false; const it = SG.q.shift(); await signPlayOne(it, !!it.last || !SG.q.length); if (SG.cut) { SG.cut = false; continue; } await new Promise(r => setTimeout(r, 90)); }
  SG.busy = false; SG.talk = 0; if (SG.open) { const c = $('#sgCap'); if (c && !SG.q.length) setTimeout(() => { if (!SG.busy && c) c.innerHTML = '<span>Tayyor</span>'; $$('.sg-chips button').forEach(b => b.classList.remove('on')); }, 500); }
}
function signQueue(ids) { SG.q.push(...ids.map(x => typeof x === 'string' ? { id: x, last: true } : x)); signPump(); }
function signTokens(text, maxFs) {
  const sents = String(text).split(/(?<=[.!?…])\s+|\n+/).filter(x => x.trim()), items = [], lock = new Set(), miss = [], fsw = []; let n = 0, fsLeft = maxFs === undefined ? 99 : maxFs;
  sents.forEach(sn => {
    let mod = /\?\s*$/.test(sn) ? 'q' : /!\s*$/.test(sn) ? 'imp' : null, seq = []; const toks = VN(sn).split(' ').filter(Boolean); n += toks.length;
    toks.forEach(w => { const id = signLookup(w);
      if (id) { if (!sgOk(id)) { lock.add(id); return; } if (!(seq.length && seq[seq.length - 1].id === id)) seq.push({ id }); return; }
      if (SIGN_STOP.has(w)) return;
      if (/^(\d{1,6}|[a-z']{2,14})$/.test(w) && fsLeft > 0) { fsLeft--; seq.push({ fs: w }); fsw.push(w); } else miss.push(w); });
    // gap tuzilishi (Gallaudet / Juicy English): vaqt so'zi boshda, so'roq so'zi oxirda
    const tm = seq.filter(e => SG_TIME.has(e.id)), wh = seq.filter(e => SG_WH.has(e.id)); if (tm.length || wh.length) seq = [...tm, ...seq.filter(e => !SG_TIME.has(e.id) && !SG_WH.has(e.id)), ...wh];
    if (wh.length && mod !== 'imp') mod = 'wh';
    seq.forEach((e, i) => { e.mod = mod; e.last = i === seq.length - 1; items.push(e); });
  });
  return { ids: items.filter(e => e.id).map(e => e.id), items, lock: [...lock], miss, fs: fsw, n };
}
function signText(text, silent, interrupt) {
  const r = signTokens(text, silent ? 2 : 99), rep = $('#sgRep');
  if (rep) rep.innerHTML = r.n ? `<span class="ok">✓ ${r.ids.length} ta ishora${r.fs.length ? ` + ${r.fs.length} ta so'z harflab` : ''}</span>${r.lock.length ? `<span class="lk">🔒 ${r.lock.map(i => SIGNS[i].n).join(', ')}</span>` : ''}${r.miss.length ? `<span class="ms">o'tkazib yuborildi: ${esc(r.miss.slice(0, 6).join(', '))}${r.miss.length > 6 ? '…' : ''}</span>` : ''}` : '';
  if (interrupt) { SG.q = []; SG.cut = true; }
  if (r.items.length) signQueue(r.items); else if (!silent) toast("Bu matnda lug'atdagi so'z topilmadi.", true);
  if (r.lock.length && !silent) toast(`🔒 «${SIGNS[r.lock[0]].n}» ishorasi ${PLAN_NAME[needPlan('signs', SIGN_RANK.indexOf(r.lock[0]))]} tarifda ochiladi.`, true);
}
function signFeed(text) {
  if (!SG.open || a11y.signMute || SG.gm) return; const t = String(text).slice(0, 220), lb = $('#sgLbl'); if (lb) lb.textContent = a11y.talkback ? '🔊 ' + t : '';
  signText(t, true, !!a11y.talkback);
}
function signChips(filter) {
  const sg = limOf(plan(), 'signs'), q = VN(filter || '');
  return SIGN_RANK.filter(id => !q || VN(SIGNS[id].n).includes(q) || SIGNS[id].a.includes(q)).map(id => { const k = SIGN_RANK.indexOf(id), lk = k >= sg; return `<button data-s="${id}" class="${lk ? 'lk' : ''}">${esc(SIGNS[id].n)}${lk ? `<small>🔒 ${PLAN_NAME[needPlan('signs', k)]}</small>` : ''}</button>`; }).join('');
}
function signOpen() {
  if (SG.open || !me()) return; SG.open = true; SG.last = 0; let w = $('#signw');
  if (!w) { w = document.createElement('aside'); w.id = 'signw'; w.className = 'signw'; w.setAttribute('aria-label', 'Imo-ishora avatari'); document.body.appendChild(w); }
  w.hidden = false; w.classList.remove('min'); w.classList.toggle('tbmode', !!a11y.talkback);
  const sg = limOf(plan(), 'signs'), tot = SIGN_ORDER.length, openN = Math.min(sg, tot);
  w.innerHTML = `<div class="sg-h"><div class="sg-t"><b>🤟 Imo-ishora avatari</b><span class="chip soon">Beta</span></div><div><button data-sg="min" aria-label="Kichraytirish">–</button><button data-sg="x" aria-label="Yopish">✕</button></div></div>
    <div class="sg-body"><div class="sg-stage">${signSVG()}<div class="sg-cap" id="sgCap"><span>Ishorani tanlang yoki matn yozing</span></div></div><div class="sg-lbl" id="sgLbl" aria-live="off"></div>
    <form class="sg-form" id="sgForm"><input id="sgIn" placeholder="Matn yozing: salom, rahmat…" autocomplete="off" aria-label="Imo-ishoraga o'tkaziladigan matn"><button type="submit" aria-label="Ko'rsatish">▶</button><button type="button" id="sgMic" aria-label="Jonli tarjima (mikrofon)" title="Jonli tarjima">🎙</button></form>
    <div class="sg-rep" id="sgRep"></div>
    <div class="sg-row"><label>Tezlik <select id="sgSp"><option value=".7">Juda sekin</option><option value=".85" selected>Boshlang'ich (A1)</option><option value="1">Oddiy</option><option value="1.4">Tez</option></select></label><label class="sg-auto"><input type="checkbox" id="sgAuto" ${!a11y.signMute ? 'checked' : ''}> Ilova/TalkBack aytganini ham ishorada ko'rsat</label></div>
    <details class="sg-words" ${a11y.talkback ? '' : 'open'}><summary>So'zlar: <b>${openN} / ${tot}</b> ochiq (${PLAN_NAME[plan()]})</summary><input id="sgFind" class="sg-find" placeholder="So'z qidirish…" aria-label="Ishora qidirish" autocomplete="off"><div class="sg-chips" id="sgChips" role="group" aria-label="Ishoralar">${signChips()}</div></details>
    <details class="sg-words"><summary>🔤 Dactil alifbo va raqamlar (A–Z, 0–9)</summary><div class="sg-chips" id="sgAbc" role="group" aria-label="Dactil alifbo">${[...'abcdefghijklmnopqrstuvwxyz0123456789'].map(c => `<button data-fs="${c}" aria-label="${c.toUpperCase()} harfi">${c.toUpperCase()}</button>`).join('')}</div><p class="sg-note">Lug'atda yo'q so'z (ism, yangi atama) shu alifbo bilan harflab ko'rsatiladi — kitoblardagi qoida bo'yicha.</p></details>
    <details class="sg-words"><summary>📖 Manbalar va tuzilish qoidalari</summary><ul class="sg-src"><li><b>Gallaudet Dictionary of ASL</b> (Valli, 2005) — lug'at, dactil alifbo, yuz ifodasi: ha/yo'q savolida qosh ko'tariladi, buyruqda yuz qattiq.</li><li><b>Simplified Signs</b> (Bonvillian va b., 2020, CC BY 4.0) — ikonik ishoralar (UY, MASHINA, SOVUQ, SEVMOQ), vaqt: kecha orqaga, ertaga oldinga.</li><li><b>SASL</b> (Wits Centre for Deaf Studies) — mavzuli so'zlar va alifbo.</li><li><b>Juicy English — ASL printables</b> — boshlang'ich so'zlar va gap tartibi (vaqt so'zi boshda).</li><li><b>PRO-Sign CEFR</b> (Leeson va b., 2016) — A1–C2 darajalari: A1 uchun sekin, aniq ishora.</li></ul></details>
    <p class="sg-note">ℹ️ Ishoralar yuqoridagi <b>ASL/SASL kitoblari</b> asosida; <b>O'zbek imo-ishora tili (UzSL) bilan farq qilishi mumkin</b> va surdotarjimon tomonidan hali tasdiqlanmagan. UzSL videolarini js/signclips.js ga ulash mumkin.</p></div>`;
  SG.cur = toPose(REST); signRender(SG.cur, 0); SG.raf = requestAnimationFrame(signLoop);
  w.onclick = e => { const b = e.target.closest('[data-s],[data-sg],[data-fs]'); if (!b) return;
    if (b.dataset.fs) { SG.q = []; SG.cut = true; signQueue([{ fs: b.dataset.fs, last: true }]); return; }
    if (b.dataset.sg === 'x') { a11y.sign = false; applyA11y(); } else if (b.dataset.sg === 'min') w.classList.toggle('min');
    else if (b.dataset.s) { const id = b.dataset.s, k = SIGN_RANK.indexOf(id); if (k >= LIM('signs')) return paywall(`«${SIGNS[id].n}» ishorasi ${lockTag('signs', k)} tarifda ochiladi`, 'signs', k); SG.q = []; SG.cut = true; signQueue([id]); } };
  $('#sgForm').onsubmit = e => { e.preventDefault(); signText($('#sgIn').value, false, true); };
  $('#sgFind').oninput = e => { $('#sgChips').innerHTML = signChips(e.target.value); };
  $('#sgSp').onchange = e => SG.speed = +e.target.value; $('#sgAuto').onchange = e => { a11y.signMute = !e.target.checked; LS.set('ilb_a11y', a11y); };
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition, mic = $('#sgMic');
  if (!SR) mic.style.display = 'none'; else mic.onclick = () => {
    if (SG.live) { SG.live.abort(); SG.live = null; mic.classList.remove('live'); return; }
    const r = new SR(); SG.live = r; r.lang = VS.lang; r.continuous = true; r.interimResults = false; mic.classList.add('live');
    r.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) { const t = e.results[i][0].transcript; $('#sgIn').value = t; signText(t, true); } };
    r.onend = () => { if (SG.live === r) { try { r.start(); } catch { SG.live = null; mic.classList.remove('live'); } } }; r.onerror = () => { }; try { r.start(); } catch { }
  };
}
function signClose() { if (!SG.open) return; SG.open = false; SG.q = []; SG.busy = false; SG.tw = null; cancelAnimationFrame(SG.raf); if (SG.live) { try { SG.live.abort(); } catch { } SG.live = null; } const w = $('#signw'); if (w) w.hidden = true; }
function signSync() { if (a11y.sign && me()) { signOpen(); const w = $('#signw'); w && w.classList.toggle('tbmode', !!a11y.talkback); } else signClose(); }
function signToggle(on) { a11y.sign = on; applyA11y(); }


/* =====================================================================
   v12: IMO-ISHORA MASHQI — avatar ishora qiladi, so'zni toping, so'ng kamerada takrorlang.
   Tarifga moslik: so'zlar = ochiq ishoralar (Free 15 / Pro, Premium — hammasi). O'yinlar limitiga (3/8/14) kirmaydi.
   Kamera: MediaPipe Hands QURILMANING O'ZIDA ishlaydi — video hech qayerga yuborilmaydi va saqlanmaydi.
   Faqat barmoqlar bukilishi (qo'l shakli) solishtiriladi; harakat va joylashuv tekshirilmaydi.
   ===================================================================== */
GLY.sign = '<text x="32" y="44" text-anchor="middle" font-size="38">🤟</text>';
const SIGN_GAME = { id: 'sign', n: "Imo-ishora mashqi", sk: "Ishorani toping va takrorlang", d: "Avatar ishora qiladi — so'zni toping, so'ng o'zingiz takrorlang (kamera ixtiyoriy).", gl: 'sign', c: ['#7c3aed', '#0ea5e9'], xp: 60, run: () => gSignPractice(SIGN_GAME) };
function signGameCard() {
  const n = SIGN_RANK.filter(sgOk).length, best = (me().flags.best ||= {}).sign;
  return `<button class="gcard sgcard" style="--g1:#7c3aed;--g2:#0ea5e9" data-act="game-sign" aria-label="Imo-ishora mashqi"><span class="gtile">${gGlyph(SIGN_GAME)}<i></i></span><span class="gtx"><b>${SIGN_GAME.n}</b><small>${SIGN_GAME.sk}</small><em>${SIGN_GAME.d} Sizga ochiq ishoralar: ${n} ta.</em></span><span class="gplay">▶ O'ynash${best ? ` · 🏅 ${best}%` : ''}</span></button>`;
}
const CAM = { on: false, stream: null, hands: null, vid: null, tm: 0, busy: false, lm: [], loading: null, hit: 0 };
const clamp01 = x => Math.max(0, Math.min(1, x));
const dst3 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, (a.z || 0) - (b.z || 0));
function handCurls(lm) {   // [bosh, ko'rsatkich, o'rta, nomsiz, jimjiloq] — 0 = to'g'ri, 1 = bukilgan
  const w = lm[0], palm = dst3(lm[5], lm[17]) || 1;
  const fg = [[8, 5], [12, 9], [16, 13], [20, 17]].map(([t, m]) => clamp01((1.75 - dst3(lm[t], w) / (dst3(lm[m], w) || 1)) / .75));
  return [clamp01((1.05 - dst3(lm[4], lm[5]) / palm) / .75), ...fg];
}
const shapeScore = (c, sh) => 1 - c.reduce((a, v, i) => a + Math.abs(v - SHAPE[sh][0][i]), 0) / 5;
function keyShapes(id) { const out = new Set(); ((SIGNS[id] || {}).f || []).forEach(f => { if (f.D && f.D[2] && SHAPE[f.D[2]]) out.add(f.D[2]); }); out.delete('relax'); return [...out]; }
function camBest(shapes) { let b = 0; for (const lm of CAM.lm) { const c = handCurls(lm); for (const sh of shapes) b = Math.max(b, shapeScore(c, sh)); } return b; }
const loadHands = () => CAM.loading || (CAM.loading = new Promise((ok, no) => { if (window.Hands) return ok(); const sc = document.createElement('script'); sc.src = 'vendor/mediapipe/hands/hands.js'; sc.onload = ok; sc.onerror = () => { CAM.loading = null; no(new Error('hands')); }; document.head.appendChild(sc); }));
async function camStart() {
  if (CAM.on) return true;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { toast('Bu brauzerda kamera ishlamaydi.', true); return false; }
  try {
    CAM.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 480, height: 360 }, audio: false });
    await loadHands();
    const v = CAM.vid = document.createElement('video'); v.srcObject = CAM.stream; v.muted = true; v.playsInline = true; await v.play();
    const h = CAM.hands = new window.Hands({ locateFile: f => 'vendor/mediapipe/hands/' + f });
    h.setOptions({ maxNumHands: 2, modelComplexity: 0, minDetectionConfidence: .6, minTrackingConfidence: .5 });
    h.onResults(r => {
      CAM.lm = r.multiHandLandmarks || []; const cv = $('#gCam'); if (!cv) return; const x = cv.getContext('2d'), W = cv.width, H = cv.height;
      x.save(); x.translate(W, 0); x.scale(-1, 1); x.drawImage(r.image, 0, 0, W, H);
      x.fillStyle = '#18d1b0'; CAM.lm.forEach(l => l.forEach(p => { x.beginPath(); x.arc(p.x * W, p.y * H, 3, 0, 7); x.fill(); })); x.restore();
    });
    CAM.on = true; CAM.busy = false;
    const tick = async () => { if (!CAM.on) return; if (!CAM.busy && v.readyState >= 2) { CAM.busy = true; try { await h.send({ image: v }); } catch { } CAM.busy = false; } CAM.tm = setTimeout(tick, 90); };
    tick(); return true;
  } catch (e) { camStop(); toast('Kamera ishga tushmadi (ruxsat berilmagan yoki qurilma yo‘q). «Takrorladim» tugmasi bilan davom eting.', true); return false; }
}
function camStop() {
  CAM.on = false; clearTimeout(CAM.tm); CAM.lm = [];
  if (CAM.stream) { CAM.stream.getTracks().forEach(t => t.stop()); CAM.stream = null; }
  if (CAM.hands) { try { CAM.hands.close(); } catch { } CAM.hands = null; } CAM.vid = null;
}
function signGameMode(on) {
  const w = $('#signw');
  if (on) {
    SG.gm = true; SG.gmWas = SG.open; if (!SG.open) signOpen();
    const w2 = $('#signw'); if (w2) { w2.classList.add('gm'); w2.classList.remove('min', 'rev'); const h = $('#gAv'); h && h.appendChild(w2); }
  } else if (SG.gm) {
    SG.gm = false; SG.q = []; SG.cut = true;
    if (w) { w.classList.remove('gm', 'rev'); document.body.appendChild(w); }
    if (!SG.gmWas) signClose();
  }
}
function gSignPractice(g) {
  const B = $('#gB'), all = SIGN_RANK.filter(sgOk), items = shuf(all).slice(0, Math.min(8, all.length)), N = items.length;
  let i = 0, pts = 0, max = 0, camUsed = false, selfOnly = 0;
  B.innerHTML = '<div class="g-top"><span id="gSN"></span><span class="note" style="margin:0">Ishora asosan ASL/SASL kitoblariga ko‘ra — UzSL bilan farq qilishi mumkin</span></div><div id="gAv" class="sg-avwrap"></div><div id="gRound"></div>';
  signGameMode(true);
  const play = id => { SG.q = []; SG.cut = true; signQueue([id]); };
  const round = () => {
    const id = items[i], R = $('#gRound'); $('#gSN').textContent = `${i + 1} / ${N}`;
    const w = $('#signw'); w && w.classList.remove('rev');
    const wrong = shuf(all.filter(x => x !== id)).slice(0, 3), opts = shuf([id, ...wrong]);
    R.innerHTML = `<div class="g-q"><p>Bu qaysi so'z? 🤟</p></div><div style="text-align:center;margin-bottom:8px"><button class="btn ghost sm" id="gRe">🔁 Qayta ko'rsat</button></div>
      <div class="g-opts">${opts.map((x, k) => `<button class="g-o" data-id="${x}"><kbd>${k + 1}</kbd><span>${esc(SIGNS[x].n)}</span></button>`).join('')}</div><div class="g-fb" id="gF" aria-live="polite"></div>`;
    $('#gRe').onclick = () => play(id);
    $$('.g-o', R).forEach(b => b.onclick = () => {
      $$('.g-o', R).forEach(x => { x.disabled = true; if (x.dataset.id === id) x.classList.add('ok'); }); max++;
      const ok = b.dataset.id === id; if (ok) { pts++; gScore(pts); } else b.classList.add('no');
      const w2 = $('#signw'); w2 && w2.classList.add('rev'); gFb(ok, `Bu ishora: «${SIGNS[id].n}».`); setTimeout(repeat, 1100);
    });
    gT(() => play(id), 450);
  };
  const repeat = () => {
    const id = items[i], R = $('#gRound'), shapes = keyShapes(id); let left = 8, fin = false;
    const nextBtn = () => { fin = true; $('#gGo') && ($('#gGo').hidden = false); $('#gSelf') && ($('#gSelf').hidden = true); };
    R.innerHTML = `<div class="g-q"><p>Endi o'zingiz takrorlang: <b>${esc(SIGNS[id].n)}</b></p></div>
      <div class="sg-cambox" id="gCamBox" ${CAM.on ? '' : 'hidden'}><canvas id="gCam" width="320" height="240" aria-label="Kamera ko'rinishi"></canvas><div class="g-bar"><i id="gCT"></i></div></div>
      <p class="note" id="gCamNote" style="text-align:center">${CAM.on ? 'Qo\'lingizni kameraga ko\'rsating — qo\'l shakli tekshiriladi.' : 'Kamera ixtiyoriy: video qurilmada qoladi, hech qayerga yuborilmaydi va saqlanmaydi.'}</p>
      <div class="stack" style="justify-content:center">${CAM.on ? '' : '<button class="btn" id="gCamOn">📷 Kamerani yoqish</button>'}<button class="btn ghost" id="gRe2">🔁 Ishorani qayta ko'rish</button><button class="btn ghost" id="gSelf">✋ Takrorladim</button><button class="btn" id="gGo" hidden>${i + 1 >= N ? 'Natijani ko\'rish →' : 'Keyingisi →'}</button></div><div class="g-fb" id="gF" aria-live="polite"></div>`;
    $('#gRe2').onclick = () => play(id);
    $('#gSelf').onclick = () => { selfOnly++; gFb(true, 'Yaxshi! Davom eting.'); nextBtn(); };
    $('#gGo').onclick = () => { i++; i >= N ? finish() : round(); };
    const watch = () => {
      if (!CAM.on) return; max++; camUsed = true; CAM.hit = 0; $('#gCamBox').hidden = false; $('#gSelf').hidden = false;
      const mine = i; gT(() => { if (fin || mine !== i) return; left -= .15; const b = $('#gCT'); b && (b.style.width = Math.max(0, left / 8 * 100) + '%');
        if (camBest(shapes) >= .8) CAM.hit++; else CAM.hit = 0;
        if (CAM.hit >= 3) { fin = true; pts++; gScore(pts); gFb(true, 'Qo‘l shakli mos keldi! 👏'); nextBtn(); $('#gGo').hidden = false; }
        else if (left <= 0) { fin = true; gFb(false, 'Qo‘l shakli mos kelmadi. Ishorani qayta ko‘rib, yana urinib ko‘rishingiz mumkin.'); nextBtn(); } }, 150, true);
    };
    const on = $('#gCamOn'); if (on) on.onclick = async () => { on.disabled = true; if (await camStart()) { max++; camUsed = true; on.remove(); $('#gCamBox').hidden = false; $('#gCamNote').textContent = 'Qo\'lingizni kameraga ko\'rsating.'; const mine = i; CAM.hit = 0; left = 8; gT(() => { if (fin || mine !== i) return; left -= .15; const b = $('#gCT'); b && (b.style.width = Math.max(0, left / 8 * 100) + '%'); if (camBest(shapes) >= .8) CAM.hit++; else CAM.hit = 0; if (CAM.hit >= 3) { fin = true; pts++; gScore(pts); gFb(true, 'Qo‘l shakli mos keldi! 👏'); nextBtn(); } else if (left <= 0) { fin = true; gFb(false, 'Qo‘l shakli mos kelmadi.'); nextBtn(); } }, 150, true); } else on.disabled = false; };
    if (CAM.on) watch();
    gT(() => play(id), 300);
  };
  const finish = () => gEnd(g, pts, Math.max(max, 1), camUsed ? 'Kamera faqat qo‘l shaklini tekshiradi (harakat va joylashuvni emas).' : 'Kamera ishlatilmadi — ball faqat so‘zni topganingiz uchun berildi. Kamerani yoqsangiz, takrorlash ham tekshiriladi.');
  if (!N) { B.innerHTML = '<p>Ochiq ishoralar topilmadi.</p>'; return; }
  round();
}
if (localStorage.getItem('ilb_debug')) window.__ILB = { handCurls, shapeScore, keyShapes, SHAPE, SIGNS, camBest, CAM, SG };


/* =====================================================================
   v13: JONLI DARSLAR (Telegram). Jadval — js/config.js → ILB_LIVE. Toshkent vaqti (UTC+5).
   Pro: haftasiga 1 marta; Premium: har 2 kunda 1 marta; daraja bo'yicha guruhlar; har yo'nalishga alohida kanal.
   ===================================================================== */
const LV = () => window.ILB_LIVE;
const DOWN = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
let liveTr = null;
const hmin = x => { const [h, m] = String(x).split(':').map(Number); return h * 60 + m; };
function liveGroupOf(u, tr) {
  const pl = myPlan(u, tr), d = pl[Math.max(0, Math.min(curDay(u, tr), pl.length) - 1)], lv = d ? d.level : (tr === 'it' ? 'M1' : 'A1'), G = LV().groups[tr];
  return G.find(g => g.levels.includes(lv)) || G[0];
}
function liveSched(g, pk) { const L = LV(); return Object.assign({ days: L.plans[pk].days, start: L.slots[g.slot][0], end: L.slots[g.slot][1] }, (g.sched || {})[pk] || {}); }
function liveNext(sc, now = Date.now()) {
  const off = LV().utc * 36e5, t = new Date(now + off);
  for (let d = 0; d < 9; d++) {
    const x = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate() + d));
    if (!sc.days.includes(x.getUTCDay())) continue;
    const st = x.getTime() + hmin(sc.start) * 6e4 - off, en = x.getTime() + hmin(sc.end) * 6e4 - off;
    if (en > now) return { st, en, live: now >= st && now < en };
  }
  return null;
}
let liveCloud = null, liveFetching = false;
const liveLink = (tr, g, pk) => { const l = (((liveCloud || LV().links || {})[tr] || {})[g.id]) || {}, v = String(l[pk] || l.all || '').trim(); return /^https:\/\/(t|telegram)\.me\/\S+$/i.test(v) ? v : ''; };
const liveDays = days => days.slice().sort((a, b) => (a || 7) - (b || 7)).map(d => ['Yak', 'Du', 'Se', 'Cho', 'Pay', 'Ju', 'Sha'][d]).join(' · ');
function liveWhen(n) {
  const off = LV().utc * 36e5, d = new Date(n.st + off), tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  let loc = ''; if (tz && tz !== 'Asia/Tashkent') loc = ` <small>(sizning vaqtingiz: ${esc(new Date(n.st).toLocaleString([], { weekday: 'short', hour: '2-digit', minute: '2-digit' }))})</small>`;
  return `${DOWN[d.getUTCDay()]}, ${String(d.getUTCDate()).padStart(2, '0')}.${String(d.getUTCMonth() + 1).padStart(2, '0')}${loc}`;
}
const liveCd = ms => { const s = Math.max(0, Math.floor(ms / 1000)), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60); return (d ? d + ' kun ' : '') + (h || d ? h + ' soat ' : '') + m + ' daq ' + String(s % 60).padStart(2, '0') + ' son'; };
function liveDyn(el) {
  const { tr, g: gid, p: pk, join } = el.dataset, g = LV().groups[tr].find(x => x.id === gid), sc = liveSched(g, pk), n = liveNext(sc), now = Date.now();
  if (!n) return { state: '', when: 'Jadval belgilanmagan', clock: null, join: '' };
  const early = LV().joinEarlyMin * 6e4, left = n.live ? n.en - now : n.st - now, S = Math.max(0, Math.floor(left / 1000));
  const clock = [[Math.floor(S / 86400), 'kun'], [Math.floor(S % 86400 / 3600), 'soat'], [Math.floor(S % 3600 / 60), 'daq'], [S % 60, 'son']];
  let j = '';
  if (join === 'guest') j = '<button class="btn" data-act="auth-login">Qatnashish uchun kiring</button>';
  else if (join === 'free') j = '<a class="btn" href="#/plans">Pro yoki Premium tarifni tanlang</a>';
  else if (join === 'other') j = '<span class="lv-hint">Yo\'nalishni almashtiring</span>';
  else if (join === '1') {
    const link = liveLink(tr, g, pk);
    if (now >= n.st - early) j = link ? `<a class="btn" href="${esc(link)}" target="_blank" rel="noopener noreferrer">Telegram kanaliga o'tish</a>` : '<span class="lv-hint">Kanal havolasi tez orada</span>';
    else j = `<span class="lv-hint">Havola ${LV().joinEarlyMin} daqiqa oldin ochiladi</span>`;
  }
  return { state: n.live ? 'live' : '', when: `${liveWhen(n)} · ${sc.start}–${sc.end}`, clock, label: n.live ? 'Tugashiga' : 'Boshlanishiga', join: j };
}
function liveTick() {
  $$('.lv-hero').forEach(h => {
    const d = liveDyn(h), st = $('.lv-state', h), w = $('.lv-when', h), c = $('.lv-clock', h), b = $('.lv-join', h), l = $('.lv-lbl', h);
    const sh = d.state === 'live' ? '<i></i>Hozir jonli' : ''; if (st.innerHTML !== sh) st.innerHTML = sh;
    if (w.innerHTML !== d.when) w.innerHTML = d.when; if (b.innerHTML !== d.join) b.innerHTML = d.join; if (l && d.label) l.textContent = d.label;
    if (d.clock) $$('b', c).forEach((x, i) => { const v = String(d.clock[i][0]).padStart(2, '0'); if (x.textContent !== v) x.textContent = v; });
  });
}
function liveIcs(tr, gid, pk) {
  const g = LV().groups[tr].find(x => x.id === gid), sc = liveSched(g, pk), n = liveNext(sc); if (!g || !n) return;
  const f = t => new Date(t).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''), BY = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ILB//Jonli darslar//UZ', 'BEGIN:VEVENT', 'UID:' + tr + g.id + pk + '@ilb', 'DTSTAMP:' + f(Date.now()), 'DTSTART:' + f(n.st), 'DTEND:' + f(n.en),
    'RRULE:FREQ=WEEKLY;BYDAY=' + sc.days.map(d => BY[d]).join(','), 'SUMMARY:ILB jonli dars — ' + TRACKS[tr].name + ' · ' + g.name, 'DESCRIPTION:Telegram kanalida. Toshkent vaqti.', 'BEGIN:VALARM', 'TRIGGER:-PT15M', 'ACTION:DISPLAY', 'DESCRIPTION:Jonli dars 15 daqiqadan keyin', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'ILB-jonli-dars.ics'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
let livePl = null;
VIEWS.live = () => {
  const u = me(), p0 = plan();
  if (cloud() && !u.guest && p0 !== 'free' && !liveCloud && !liveFetching) { liveFetching = true; ILB_CLOUD.links().then(m => { liveCloud = m; }).catch(() => { liveCloud = {}; setTimeout(() => { liveCloud = null; }, 30000); }).finally(() => { liveFetching = false; if (location.hash === '#/live') route(); }); }
  const L = LV(), tr = liveTr && L.groups[liveTr] ? liveTr : (liveTr = u.track), p = plan(), elig = !u.guest && p !== 'free', own = !u.guest && tr === u.track;
  const mine = u.guest ? null : liveGroupOf(u, u.track), pk = elig ? p : (livePl || 'monthly'), G = L.groups[tr];
  const joinMode = u.guest ? 'guest' : !elig ? 'free' : !own ? 'other' : '1';
  const heroG = (elig && own && mine) ? mine : G.map(g => ({ g, n: liveNext(liveSched(g, pk)) })).sort((a, b) => (a.n ? a.n.st : 9e15) - (b.n ? b.n.st : 9e15))[0].g;
  const seg = (items, attr, cur) => `<div class="lv-seg" role="group">${items.map(([k, n]) => `<button data-act="${attr}" data-t="${k}" aria-pressed="${k === cur}" class="${k === cur ? 'on' : ''}">${n}</button>`).join('')}</div>`;
  const tabs = seg(Object.keys(L.groups).map(k => [k, TRACKS[k].name]), 'live-tab', tr);
  const plsw = elig ? `<span class="lv-chip">${PLAN_NAME[p]}</span>` : seg([['monthly', 'Pro'], ['yearly', 'Premium']], 'live-pl', pk);
  const order = [1, 2, 3, 4, 5, 6, 0], today = new Date(Date.now() + L.utc * 36e5).getUTCDay();
  const rows = G.map(g => { const sc = liveSched(g, pk), isMine = elig && own && mine && mine.id === g.id;
    return `<tr class="${isMine ? 'me' : ''}"><th scope="row"><b>${esc(g.name)}</b>${isMine ? '<em>Siz</em>' : ''}</th>${order.map(d => `<td class="${d === today ? 'td' : ''}">${sc.days.includes(d) ? `<span class="lv-s"><b>${sc.start}</b><small>${sc.end}</small></span>` : ''}</td>`).join('')}</tr>`; }).join('');
  const hg = heroG, hsc = liveSched(hg, pk);
  return `<div class="lv-page"><header class="lv-head"><div><span class="eyebrow">Telegram · 20:00–22:00</span><h1 class="h2">Jonli <span class="grad-t">darslar</span></h1></div>${tabs}</header>
  <section class="lv-hero" data-tr="${tr}" data-g="${hg.id}" data-p="${pk}" data-join="${joinMode}" aria-label="Keyingi jonli dars">
    <div class="lv-top"><span class="lv-tag">${esc(TRACKS[tr].name)} · ${esc(hg.name)}${tr === 'it' ? '' : ''}</span><span class="lv-state" role="status"></span></div>
    <div class="lv-when"></div>
    <div class="lv-lbl-w"><span class="lv-lbl">Boshlanishiga</span></div>
    <div class="lv-clock" aria-hidden="true"><div><b>00</b><small>kun</small></div><div><b>00</b><small>soat</small></div><div><b>00</b><small>daq</small></div><div><b>00</b><small>son</small></div></div>
    <div class="lv-bot"><div class="lv-join" aria-live="polite"></div>${elig && own ? `<button class="lv-ics" data-act="live-ics" data-t="${tr}" data-g="${hg.id}" data-p="${pk}">Kalendarga qo'shish</button>` : ''}</div>
  </section>
  <section class="lv-tbl"><div class="lv-tbl-h"><h2>Haftalik jadval</h2>${plsw}</div>
    <div class="lv-scroll"><table><thead><tr><th></th>${order.map(d => `<th class="${d === today ? 'td' : ''}">${['Yak', 'Du', 'Se', 'Cho', 'Pay', 'Ju', 'Sha'][d]}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div></section></div>`;
};

/* ---- Sertifikat ---- */
function openCert() {
  if (needLogin('Sertifikat olish')) return;
  const u = me(), p = plan(), tr = track();
  if (p === 'free') return paywall('Sertifikat Pro va Premium tarifda beriladi.');
  const n = doneCount(u, tr), ok = n >= 30;
  modal(`<div class="dlg-h"><span class="eyebrow">Sertifikat</span><button class="x" data-act="close" aria-label="Yopish">✕</button></div>
    <div class="cert ${p}">${ok ? '' : '<div class="wm">NAMUNA</div>'}<div style="font-size:3rem">${p === 'yearly' ? '👑' : '🎓'}</div><div style="letter-spacing:.3em;font-size:.8rem">INCLUSIVE LEARNING BOOK</div><h2>Sertifikat</h2><p>Ushbu sertifikat</p><div class="nm">${esc(u.name)}</div>
    <p>${T().name} bo'yicha 30 kunlik dasturni muvaffaqiyatli yakunlagani uchun beriladi.</p><p style="font-size:.85rem">Sana: ${new Date().toLocaleDateString('uz-UZ')} · Daraja: ${esc((u.tests[tr] || {}).level || '—')} · ${PLAN_NAME[p]} a'zo</p></div>
    <p class="note" style="margin-top:12px">${ok ? 'Tabriklaymiz!' : `Hozircha ${n}/30 kun bajarildi — sertifikat namunasi ko'rsatilmoqda.`}</p><button class="btn" data-act="print" style="margin-top:12px">🖨 Chop etish / PDF saqlash</button>`);
}

/* ---- Tarif dizayni namunasi (12 soniya) ---- */
let prevT = 0;
function previewTheme(p) {
  clearTimeout(prevT); rootEl.dataset.plan = p; wipe(); fxRestart();
  const o = $('.prevbar'); if (o) o.remove();
  const b = document.createElement('div'); b.className = 'prevbar';
  b.innerHTML = `👁 «${PLAN_NAME[p]}» dizayni namunasi <button class="btn sm gold" style="margin-left:10px" data-act="end-preview">Yopish</button>`;
  document.body.appendChild(b); prevT = setTimeout(endPreview, 12000);
}
function endPreview() { clearTimeout(prevT); const b = $('.prevbar'); if (b) b.remove(); applyTheme(); }

/* ---- Bosh sahifa yozuv animatsiyasi ---- */
let timers = [];
const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
function typewriter() {
  const el = $('#rw'); if (!el) return;
  const W = ["ko'zi ojizlar", 'karlar va zaif eshituvchilar', 'harakat imkoniyati cheklanganlar', "o'rganishni istagan har bir inson"];
  if (motionOff()) { el.textContent = W[0]; return; }
  let wi = 0, ci = 0, del = false;
  const tick = () => { const w = W[wi]; ci += del ? -1 : 1; el.textContent = w.slice(0, ci); let d = del ? 30 : 65;
    if (!del && ci === w.length) { del = true; d = 1500; } else if (del && ci === 0) { del = false; wi = (wi + 1) % W.length; d = 350; }
    timers.push(setTimeout(tick, d)); };
  tick();
}


/* ---- Sahifa ichidagi forma/hodisalar ---- */
function bindView(key) {
  if (isGuest() && (key === 'today' || key === 'practice')) { googleButton($('#gbtnv')); return; }
  if (key === 'home') { typewriter(); stageLoop(); bindFaq(); $$('.feat').forEach(c => c.onmousemove = e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); }); const h = $('#stageHost'); if (h && !motionOff()) h.parentElement.addEventListener('mousemove', e => { const r = h.getBoundingClientRect(); h.style.setProperty('--rx', ((e.clientX - r.left) / r.width - .5).toFixed(2)); h.style.setProperty('--ry', ((e.clientY - r.top) / r.height - .5).toFixed(2)); }); }
  if (key === 'practice') { fcInit(); pomoDraw(); }
  if (key === 'live') { liveTick(); timers.push(setInterval(liveTick, 1000)); return; }
  if (key !== 'today') return;
  const u = me(), tr = u.track, n = selDay, f = $('#fHw');
  const hw = progOf(u, tr).hw[n]; if (hw && hw.status === 'checking') resolveHw(u, tr, n);
  if (!f) return;
  const inp = $('#hwf'); inp.onchange = () => { $('#dropl').firstChild.textContent = inp.files[0] ? '📎 ' + inp.files[0].name + ' ' : '📎 Fayl yuklash '; };
  f.onsubmit = e => {
    e.preventDefault();
    const text = $('#hwt').value, file = inp.files[0] ? inp.files[0].name : '';
    if (!text.trim() && !file) return toast('Avval javob yozing yoki fayl yuklang.', true);
    progOf(u, tr).hw[n] = { text, file, status: 'checking', at: Date.now() }; saveUsers(); route();
  };
}

/* ---- Global click delegatsiya ---- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const act = el.dataset.act, u = me(), tr = u && u.track;
  const GL = { 'watched': 'Darsni belgilash', 'film-seen': 'Filmni belgilash', 'task': 'Vazifa bajarish', 'next-day': 'Darslar', 'hw-redo': 'Uy vazifasi', 'fav': 'Saralash', 'fav-card': 'Saralash', 'retest': 'Daraja testi', 'fc-know': 'Mashq', 'mem': 'Mashq', 'mem-new': 'Mashq', 'pomo-go': 'Mashq', 'game': "O'yin o'ynash", 'game-sign': "Imo-ishora mashqi", 'open-lesson': 'Darsni boshlash', 'open-book': 'Kitobni ochish', 'pay': 'Obuna olish', 'cert': 'Sertifikat' };
  if (cloud() && (act === 'demo-expire' || act === 'demo-reset')) { toast('Tarifni faqat server boshqaradi.', true); return; }
  if (isGuest() && GL[act]) { e.preventDefault(); needLogin(GL[act]); return; }
  const A = {
    'close': closeModal, 'close-panel': closePanel, 'a11y': openA11y, 'paywall': () => paywall(null, el.dataset.k, el.dataset.i === undefined ? undefined : +el.dataset.i),
    'g-guest': exitGate, 'live-tab': () => { liveTr = el.dataset.t; route(); }, 'live-pl': () => { livePl = el.dataset.t; route(); }, 'live-ics': () => liveIcs(el.dataset.t, el.dataset.g, el.dataset.p), 'g-google-cloud': () => ILB_CLOUD.signInGoogle().then(r => r.error && toast(cloudErr(r.error), true)).catch(() => toast('Serverga ulanib bo‘lmadi.', true)), 'g-reset': cloudReset, 'auth-new': () => { closeModal(); gTrack(); }, 'auth-login': () => { closeModal(); gLogin(); }, 'g-google-demo': googleDemo,
    'g-login': () => gLogin(), 'g-new': gTrack, 'g-welcome': gWelcome, 'g-pick': () => el.dataset.t === 'it' ? gItInfo() : gTest(el.dataset.t), 'g-reg': () => gReg(),
    'open-lesson': () => { const i = +el.dataset.i; if (lockedFree(i, 'lessons')) return paywall(null, 'lessons', i); if (i + 1 > curDay(u, tr)) return toast('Bu dars hali ochilmagan. Har kuni yangi dars ochiladi.', true); openLesson(i); },
    'goto-day': () => { selDay = +el.dataset.n; selBlock = null; closeModal(); if (location.hash === '#/today') route(); else location.hash = '#/today'; }, 'open-book': () => openBook(+el.dataset.i),
    'speak': () => speak(el.dataset.s, el.dataset.l), 'read-page': () => speak(($('#view') || document.body).innerText), 'stop-read': () => speechSynthesis.cancel(),
    'a11y-reset': () => { a11y = Object.assign({}, A11Y0); applyA11y(); openA11y(); },
    'watched': () => { const w = (u.watched[tr] ||= []); w[+el.dataset.i] = !w[+el.dataset.i]; saveUsers(); if (w[+el.dataset.i]) award(15); dirty = false; closeModal(); route(); },
    'vf': () => { vfSet(el.dataset.key, el.dataset.v); const y = scrollY; route(); scrollTo(0, y); }, 'fav-card': () => favToggleCard(el), 'sign-open': () => signToggle(true),
    'film-seen': () => { const f = (u.films[tr] ||= []); f[+el.dataset.i] = !f[+el.dataset.i]; saveUsers(); const y = scrollY; route(); scrollTo(0, y); },
    'switch-track': () => switchTrack(el.dataset.t), 'game': () => gameOpen(+el.dataset.i), 'game-sign': () => gameOpen('sign'),
    'pay': () => payFlow(el.dataset.p),
    'goto-plans': () => { closeModal(); location.hash = '#/plans'; },
    'pick-day': () => { selDay = +el.dataset.n; selBlock = null; route(); },
    'blk': () => { const bl = CURR.blocks(tr, CURR.startLevel(u, tr)); const cur = selBlock !== null ? selBlock : Math.max(0, bl.findIndex(b => selDay >= b.from && selDay <= b.to)); selBlock = Math.max(0, Math.min(bl.length - 1, cur + (+el.dataset.d))); route(); },
    'noday': () => toast('Bu kun hali ochilmagan. Har kuni yangi dars ochiladi.', true),
    'next-day': () => { progOf(u, tr).offset++; saveUsers(); selDay = null; selBlock = null; route(); toast('Keyingi kun ochildi (demo).'); },
    'task': () => { const d = (progOf(u, tr).done[selDay] ||= [false, false, false]); d[+el.dataset.i] = el.checked; saveUsers(); if (el.checked) award(10); const y = scrollY; route(); scrollTo(0, y); },
    'hw-redo': () => { delete progOf(u, tr).hw[selDay]; saveUsers(); route(); },
    'demo-expire': () => { u.sub.end = Date.now() + 8000; saveUsers(); closePanel(); toast('Obuna 8 soniyadan keyin tugaydi…', true); },
    'demo-reset': () => { u.sub = null; saveUsers(); closePanel(); applyTheme(true); renderMe(); route(); toast('Free tarifga qaytildi.'); },
    'logout': logout,
    'q-contrast': () => { a11y.contrast = !a11y.contrast; applyA11y(); },
    'q-font': () => { a11y.scale = a11y.scale >= 1.5 ? 1 : +(a11y.scale + .1).toFixed(2); applyA11y(); },
    'voice': voice, 'search': openSearch, 'bot': openBot, 'team': openTeam, 'cert': () => { closePanel(); openCert(); }, 'print': () => window.print(),
    'flip': () => el.classList.toggle('on'),
    'fav': () => { const on = toggleFav(el.dataset.k, +el.dataset.i); el.textContent = on ? '❤️ Saralangan' : '🤍 Saralash'; dirty = true; },
    'preview': () => previewTheme(el.dataset.p), 'end-preview': endPreview,
    'fc-flip': () => { fc.flip = !fc.flip; el.classList.toggle('on', fc.flip); },
    'fc-next': () => { fc.i = (fc.i + 1) % fc.order.length; fc.flip = false; drawFc(); },
    'fc-prev': () => { fc.i = (fc.i - 1 + fc.order.length) % fc.order.length; fc.flip = false; drawFc(); },
    'fc-say': () => speak(fcCur()[0], speakLang()),
    'fc-shuf': () => { fc.order.sort(() => Math.random() - .5); fc.i = 0; fc.flip = false; drawFc(); },
    'fc-know': () => { award(3); fc.i = (fc.i + 1) % fc.order.length; fc.flip = false; drawFc(); },
    'mem': () => memPick(+el.dataset.i), 'mem-new': startMem, 'pomo-go': pomoGo,
    'pomo-reset': () => { clearInterval(pomo.id); pomo.run = false; pomo.left = 1500; pomoDraw(); },
    'retest': () => { const t = track(), d = modal('<div id="tb3"></div>'); testUI($('#tb3', d), t, (score, tot) => { const lv = setTest(u, t, score); saveUsers(); closeModal(); award(25); toast(`Yangi daraja: ${lv} (${score}/${tot}). Reja shu darajadan qayta boshlandi.`); route(); }); }
  };
  if (A[act]) { if (el.tagName !== 'INPUT') { if (el.tagName === 'A' && act === 'close-panel') { A[act](); return; } e.preventDefault && el.tagName !== 'A' && e.preventDefault(); } A[act](); }
});
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button][data-act]')) { e.preventDefault(); e.target.click(); }
});
$('#btnSearch').onclick = openSearch; $('#btnXp').onclick = openProfile; $('#botfab').onclick = openBot; $('#btnA11y').onclick = openA11y; $('#btnMic').onclick = voice; $('#btnMe').onclick = openProfile;
$('#btnBurger').onclick = () => { const o = $('#nav').classList.toggle('open'); $('#btnBurger').setAttribute('aria-expanded', o); };

/* ---------- Boshlash ---------- */
window.ILBAPI = { me, plan, PLAN_NAME, curDay, myPlan, progOf, lvlOf, VS, VCMD, voiceExec, voiceUI, voiceStop, speak, toast, LS, $, nrm, botBrain, botS, a11y: () => a11y };
{ const fs = document.createElement('script'); fs.src = 'js/friday.js'; document.body.appendChild(fs); }
applyA11y();
if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
initHeader(); a11yInit(); tbInit();
['today', 'practice'].forEach(k => { const f = VIEWS[k]; VIEWS[k] = () => isGuest() ? lockedView(k) : f(); });
if (cloud()) {
  const stored = ILB_CLOUD.hasStoredSession(); let done = false;
  const fallback = () => { if (!done) { done = true; if (!gate.hidden) { if (session && users[session]) enter(session); else enterGuest(); } else if (!me()) enterGuest(); } };
  if (stored) { gateShell('<p class="lead" style="text-align:center">⏳ Yuklanmoqda…</p>'); setTimeout(fallback, 8000); setTimeout(() => { if (!gate.hidden && /Yuklanmoqda/.test(gate.textContent)) { try { ILB_CLOUD.signOut(); } catch { } done = true; session = null; enterGuest(); toast('Server javob bermadi. Mehmon rejimi ochildi.', true); } }, 12000); } else enterGuest();
  ILB_CLOUD.onRecovery = cloudNewPass;
  ILB_CLOUD.init().then(s => {
    if (s && !isGuestOrNone()) return fallback();
    if (s) { done = true; return Promise.resolve(cloudEnter(s.email, s.name)).catch(() => { toast('Kirishda xatolik. Mehmon rejimi ochildi.', true); if (!me() || !gate.hidden) enterGuest(); }); }
    session = null; fallback();
  }).catch(() => { fallback(); toast('Serverga ulanib bo‘lmadi. Sayt ma‘lumotsiz (mehmon) rejimida.', true); });
} else if (session && users[session]) { enter(session); } else { session = null; enterGuest(); }
})();
