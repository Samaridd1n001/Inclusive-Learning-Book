# ILB — ma'lumotlar bazasi (Supabase) sozlash, ~10 daqiqa

Nega Supabase: bepul tarifi bor (kichik loyiha uchun yetadi), tayyor kirish tizimi (email + Google), Postgres bazasi, sayt esa oddiy statik fayl bo'lib qoladi.

1. https://supabase.com → **New project** (nom: `ilb`, region: sizga yaqin — masalan Frankfurt). Database parolini saqlab qo'ying.
2. **SQL Editor → New query** → `schema.sql` ni to'liq qo'yib **Run**.
3. **Project Settings → API**: `Project URL` va `anon public` kalitni `ilb/js/config.js` dagi `ILB_CLOUD_CFG` ga yozing.
   ⚠️ `service_role` kalitni HECH QACHON sayt fayllariga yozmang.
4. **Authentication → URL Configuration**: *Site URL* — sayt manzilingiz (https://...). *Redirect URLs* ga ham shu manzilni qo'shing.
5. **Google orqali kirish**: Authentication → Providers → Google → yoqing. Google Cloud Console'da *OAuth client ID (Web)* yarating, *Authorized redirect URI* ga Supabase ko'rsatgan `https://<loyiha>.supabase.co/auth/v1/callback` ni yozing; Client ID va Secret ni Supabase'ga kiriting.
6. (Ixtiyoriy) Authentication → Providers → Email: "Confirm email" ni xohlasangiz yoqing/o'chiring. Yoqilsa, ro'yxatdan o'tgach foydalanuvchiga tasdiqlash xati boradi.

Sayt `file://` dan emas, **http(s)** manzildan ochilishi kerak (Netlify / Vercel / GitHub Pages / Cloudflare Pages — hammasi bepul).

## Tarif berish
Foydalanuvchi to'lov qilgach (Payme/Click cheki), SQL Editor'da `schema.sql` oxiridagi `insert` namunasini ishga tushiring. Foydalanuvchi keyingi kirishida (yoki sahifani yangilaganda) Pro/Premium dizaynni ko'radi. Muddat tugasa — avtomatik Free.

## Nimalar saqlanadi
Ism, email, yo'nalish, test natijasi, dars/vazifa progressi, XP, saralanganlar, yozuvlar. **Parol** Supabase Auth'da (hash). **Kamera videosi hech qayerga yuborilmaydi** — qo'l shakli faqat qurilmaning o'zida tekshiriladi.

## Zaxira va narx
Bepul tarifda 500 MB baza, oylik 50 000 faol foydalanuvchi. Loyiha 1 hafta faolsiz qolsa pauza qilinishi mumkin (qayta yoqiladi). Jiddiy ishga tushirishda Pro tarif (~$25/oy) va avtomatik zaxira (backup) tavsiya etiladi.

## Qonuniy eslatma
O'zbekiston shaxsiy ma'lumotlar qonuniga ko'ra, fuqarolar ma'lumotlarini saqlash/uzatish shartlari (ayniqsa biometrik ma'lumot — bu loyihada saqlanmaydi) o'zgarib turadi. Ommaviy ishga tushirishdan oldin yurist bilan maxfiylik siyosati va ma'lumotlar joylashuvini tekshiring. Men yurist emasman.

## Tarifni qo‘lda berish
`tarif.sql` ni SQL Editor’da bir marta ishga tushiring, keyin `select public.tarif_ber('email', 'monthly');` (Pro) yoki `'yearly'` (Premium).
