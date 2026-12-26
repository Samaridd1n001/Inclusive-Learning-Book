/* ILB — bulut (Supabase) qatlami. Sozlama bo'sh bo'lsa (js/config.js → ILB_CLOUD_CFG) hech narsa qilmaydi:
   sayt avvalgidek brauzer xotirasida (demo) ishlaydi. Parol, to'lov va obuna bu fayldan HECH QACHON yuborilmaydi. */
(function () {
  'use strict';
  const cfg = () => window.ILB_CLOUD_CFG || {};
  let sb = null, lib = null, timer = 0, q = null, uid = null;
  const strip = u => { const c = JSON.parse(JSON.stringify(u)); delete c.pass; delete c.sub; delete c.payments; delete c.guest; return c; };
  const C = window.ILB_CLOUD = {
    enabled: () => !!(cfg().url && cfg().anonKey),
    hasStoredSession() { try { return Object.keys(localStorage).some(k => /^sb-.*-auth-token/.test(k)) || /[?&]code=/.test(location.search); } catch { return false; } },
    load() { return lib || (lib = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'vendor/supabase.js'; s.onload = ok; s.onerror = () => { lib = null; no(new Error('Bulut kutubxonasi yuklanmadi')); }; document.head.appendChild(s); })); },
    async client() {
      if (sb) return sb; await C.load();
      sb = window.supabase.createClient(cfg().url, cfg().anonKey, { auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
      sb.auth.onAuthStateChange(ev => { if (ev === 'PASSWORD_RECOVERY' && C.onRecovery) C.onRecovery(); });
      return sb;
    },
    /** Joriy sessiya: {email, name} yoki null */
    async init() {
      const c = await C.client(); const { data } = await c.auth.getSession(); const s = data && data.session;
      if (!s) { uid = null; return null; }
      uid = s.user.id; const m = s.user.user_metadata || {};
      return { email: String(s.user.email || '').toLowerCase(), name: m.full_name || m.name || '', picture: m.avatar_url || m.picture || '' };
    },
    async signUp(email, password) { const c = await C.client(); const r = await c.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } }); if (r.error) return { error: r.error.message }; if (r.data.session) uid = r.data.session.user.id; return { session: !!r.data.session }; },
    async signIn(email, password) { const c = await C.client(); const r = await c.auth.signInWithPassword({ email, password }); if (r.error) return { error: r.error.message }; uid = r.data.user.id; return { ok: true }; },
    async signInGoogle() { const c = await C.client(); const r = await c.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } }); return r.error ? { error: r.error.message } : { ok: true }; },
    async resetEmail(email) { const c = await C.client(); const r = await c.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname }); return r.error ? { error: r.error.message } : { ok: true }; },
    async updatePassword(password) { const c = await C.client(); const r = await c.auth.updateUser({ password }); return r.error ? { error: r.error.message } : { ok: true }; },
    async signOut() { try { const c = await C.client(); await c.auth.signOut(); } catch { } uid = null; },
    /** Serverdan: {data, updated, sub:{plan,start,end}|null} yoki null */
    async pull() {
      const c = await C.client(); if (!uid) { const { data } = await c.auth.getSession(); uid = data.session && data.session.user.id; } if (!uid) return null;
      const [p, s] = await Promise.all([
        c.from('profiles').select('data,updated_at').eq('id', uid).maybeSingle(),
        c.from('subscriptions').select('plan,starts_at,ends_at').eq('user_id', uid).gt('ends_at', new Date().toISOString()).order('ends_at', { ascending: false }).limit(1)
      ]);
      if (p.error) throw new Error(p.error.message);
      const row = s.data && s.data[0], sub = row ? { plan: row.plan, start: Date.parse(row.starts_at), end: Date.parse(row.ends_at) } : null;
      const d = p.data && p.data.data && typeof p.data.data === 'object' ? p.data.data : null;
      if (d) { delete d.sub; delete d.pass; delete d.payments; }
      return { data: d, updated: p.data ? Date.parse(p.data.updated_at) : 0, sub };
    },
    /** Telegram havolalari (faqat faol Pro/Premium uchun server beradi): {track:{gid:{all:url}}} */
    async links() {
      const c = await C.client(); const r = await c.from('live_links').select('track,gid,url'); if (r.error) throw new Error(r.error.message);
      const m = {}; (r.data || []).forEach(x => { (m[x.track] = m[x.track] || {})[x.gid] = { all: x.url }; }); return m;
    },
    push(email, u) { q = { email, data: strip(u) }; clearTimeout(timer); timer = setTimeout(C.flush, 1500); },
    async flush() {
      clearTimeout(timer); const job = q; if (!job) return true; q = null;
      try { const c = await C.client(); if (!uid) { const { data } = await c.auth.getSession(); uid = data.session && data.session.user.id; } if (!uid) return false;
        const r = await c.from('profiles').upsert({ id: uid, email: job.email, data: job.data, updated_at: new Date().toISOString() }); if (r.error) throw new Error(r.error.message); return true;
      } catch (e) { q = q || job; return false; }
    }
  };
  addEventListener('online', () => { if (q) C.flush(); });
  addEventListener('pagehide', () => { if (q) C.flush(); });
})();
