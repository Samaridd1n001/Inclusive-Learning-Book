-- ILB: tarifni qo'lda berish. Supabase -> SQL Editor.
-- 1) BIR MARTA ishga tushiring (funksiyalarni yaratadi):

create or replace function public.tarif_ber(p_email text, p_plan text, p_kun int default null)
returns text language plpgsql as $$
declare uid uuid; kun int;
begin
  if p_plan not in ('monthly','yearly') then return 'Xato: tarif monthly (Pro) yoki yearly (Premium) bo''lsin'; end if;
  select id into uid from auth.users where lower(email) = lower(p_email);
  if uid is null then return 'Xato: bunday email ro''yxatdan o''tmagan'; end if;
  kun := coalesce(p_kun, case when p_plan = 'monthly' then 30 else 365 end);
  update public.subscriptions set ends_at = now() where user_id = uid and ends_at > now();
  insert into public.subscriptions (user_id, plan, starts_at, ends_at, note)
  values (uid, p_plan, now(), now() + make_interval(days => kun), 'qo''lda berildi');
  return 'OK: ' || p_email || ' -> ' || p_plan || ', ' || kun || ' kun';
end $$;

create or replace function public.tarif_ol(p_email text)
returns text language plpgsql as $$
declare uid uuid;
begin
  select id into uid from auth.users where lower(email) = lower(p_email);
  if uid is null then return 'Xato: bunday email yo''q'; end if;
  update public.subscriptions set ends_at = now() where user_id = uid and ends_at > now();
  return 'OK: tarif bekor qilindi (Free)';
end $$;

-- 2) HAR SAFAR (bittasini tanlab, emailni almashtiring):
--    Pro, 30 kun:        select public.tarif_ber('talaba@gmail.com', 'monthly');
--    Premium, 365 kun:   select public.tarif_ber('talaba@gmail.com', 'yearly');
--    Boshqa muddat:      select public.tarif_ber('talaba@gmail.com', 'monthly', 60);
--    Bekor qilish:       select public.tarif_ol('talaba@gmail.com');

-- 3) Faol tariflar ro'yxati:
--    select u.email, s.plan, s.ends_at from public.subscriptions s join auth.users u on u.id = s.user_id
--    where s.ends_at > now() order by s.ends_at;
