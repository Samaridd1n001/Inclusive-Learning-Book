-- ILB: protects Telegram lesson links. Supabase -> SQL Editor -> Run once.
-- A link is readable only by a signed-in user with an ACTIVE Pro/Premium subscription.
-- The real invite links are NOT stored in this repository: replace the placeholders below.

create table if not exists public.live_links (
  track text not null,
  gid   text not null,
  url   text not null,
  primary key (track, gid)
);

alter table public.live_links enable row level security;

drop policy if exists "havola: faol obunachi o'qiydi" on public.live_links;
create policy "havola: faol obunachi o'qiydi" on public.live_links
  for select to authenticated
  using (exists (select 1 from public.subscriptions s
                 where s.user_id = auth.uid() and s.ends_at > now() and s.plan in ('monthly','yearly')));

revoke all on public.live_links from anon;
grant select on public.live_links to authenticated;

-- Example rows (track: en | ru | it, gid: group id such as a1, b2, m3)
insert into public.live_links (track, gid, url) values
  ('en','a1','https://t.me/+REPLACE_WITH_YOUR_INVITE_LINK'),
  ('ru','a1','https://t.me/+REPLACE_WITH_YOUR_INVITE_LINK'),
  ('it','m1','https://t.me/+REPLACE_WITH_YOUR_INVITE_LINK')
on conflict (track, gid) do update set url = excluded.url;
