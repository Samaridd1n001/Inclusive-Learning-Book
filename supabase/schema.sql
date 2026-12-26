-- ILB uchun Supabase jadvallari. Supabase → SQL Editor → New query → shu faylni to'liq qo'yib "Run" bosing.

-- 1) Foydalanuvchi profili (yo'nalish, daraja, progress, XP, saralanganlar). Parol bu yerda EMAS (Supabase Auth saqlaydi).
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2) Obunalar. Faqat server (siz, SQL orqali yoki kelajakda to'lov webhooki) yozadi. Foydalanuvchi o'zi tarif bera OLMAYDI.
create table if not exists public.subscriptions (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null check (plan in ('monthly','yearly')),   -- monthly = Pro, yearly = Premium
  starts_at timestamptz not null default now(),
  ends_at timestamptz not null,
  note text
);
create index if not exists subscriptions_user_idx on public.subscriptions(user_id, ends_at desc);

alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;

drop policy if exists "profil: o'zini o'qish" on public.profiles;
drop policy if exists "profil: o'zini yaratish" on public.profiles;
drop policy if exists "profil: o'zini yangilash" on public.profiles;
create policy "profil: o'zini o'qish"    on public.profiles for select using (auth.uid() = id);
create policy "profil: o'zini yaratish"  on public.profiles for insert with check (auth.uid() = id);
create policy "profil: o'zini yangilash" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- obuna: faqat o'qish (yozish siyosati YO'Q)
drop policy if exists "obuna: o'zinikini o'qish" on public.subscriptions;
create policy "obuna: o'zinikini o'qish" on public.subscriptions for select using (auth.uid() = user_id);

-- Jadvallarga kirish huquqi (yangi Supabase loyihalarida avtomatik berilmaydi; RLS baribir har bir foydalanuvchini o'z qatori bilan cheklaydi)
grant usage on schema public to anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select on public.subscriptions to authenticated;

-- Yangi foydalanuvchi uchun bo'sh profil
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email) on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- TARIF BERISH (to'lov qabul qilgandan keyin, SQL Editor'da qo'lda). Email o'rniga foydalanuvchi emailini yozing:
--   insert into public.subscriptions (user_id, plan, ends_at, note)
--   select id, 'monthly', now() + interval '30 days', 'Payme chek #123' from auth.users where email = 'foydalanuvchi@gmail.com';
--   -- Premium uchun: 'yearly' va interval '365 days'
