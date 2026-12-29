-- Scheduled posts to the Telegram channel (admin panel → Telegram bot → "Kanalga rejali postlar").
-- Run once in Supabase → SQL Editor, after telegram.sql and admin.sql. Running it again is safe.
--
-- How it works:
--   tg_posts     one row per post: text, optional photo/video (public URL in the "media" bucket), when to send.
--                media_extra (jsonb, optional): more photo URLs; the post goes out as an album.
--   tg_config    server-only settings: the channel ('channel'), the scheduler's secret and last run ('cron').
--   Every 5 minutes pg_cron calls the site's /api/tg/cron (pg_net), which sends the posts that are due.
--   Review: a post with approved = false is not sent. A day before its time the bot shows it to the
--   reviewer (tg_config 'reviewer', linked from the admin panel) with "Chiqarish" / "Bekor qilish" buttons.
--   Posts written in the admin panel are saved as approved; posts added by SQL wait for the review.
--
-- If the site moves to another domain, change the URL once:
--   update public.tg_config set value = jsonb_set(value, '{url}', '"https://new-domain.uz"') where key = 'cron';

create table if not exists public.tg_posts (
  id          bigint generated always as identity primary key,
  text        text not null default '',
  media_url   text,
  media_type  text check (media_type in ('photo', 'video')),
  button      boolean not null default true,
  send_at     timestamptz not null,
  status      text not null default 'scheduled' check (status in ('scheduled', 'sending', 'sent', 'failed')),
  sent_at     timestamptz,
  message_id  bigint,
  error       text,
  approved    boolean not null default false,
  review_sent_at timestamptz,
  created_by  uuid default auth.uid() references auth.users(id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  constraint tg_posts_not_empty check (length(text) > 0 or media_url is not null),
  constraint tg_posts_text_len check (length(text) <= 4096)
);
-- added later: safe on a table made by an older version of this file
alter table public.tg_posts add column if not exists approved boolean not null default false;
alter table public.tg_posts add column if not exists media_extra jsonb;
alter table public.tg_posts add column if not exists review_sent_at timestamptz;
create index if not exists tg_posts_due on public.tg_posts(send_at) where status = 'scheduled';

alter table public.tg_posts enable row level security;
drop policy if exists "tg_posts: admin all" on public.tg_posts;
create policy "tg_posts: admin all" on public.tg_posts for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Server-only settings: no policies, so only the service key (Cloudflare functions) can read or write.
create table if not exists public.tg_config (
  key        text primary key,
  value      jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.tg_config enable row level security;

insert into public.tg_config (key, value)
values ('cron', jsonb_build_object('secret', replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', ''),
                                   'url', 'https://pro-football.pages.dev'))
on conflict (key) do nothing;

-- Take the posts that are due, so two runs never send the same post twice.
-- A post left in 'sending' for 10 minutes (the run broke off) is marked failed rather than resent:
-- it may already be in the channel, and the admin can press "Qayta yuborish".
create or replace function public.tg_claim_due_posts(n int default 5) returns setof public.tg_posts
language plpgsql security definer set search_path = public as $$
begin
  update public.tg_posts set status = 'failed', error = 'interrupted', updated_at = now()
  where status = 'sending' and updated_at < now() - interval '10 minutes';
  return query
  update public.tg_posts p set status = 'sending', updated_at = now()
  where p.id in (
    select id from public.tg_posts
    where status = 'scheduled' and approved and send_at <= now()
    order by send_at, id
    limit greatest(1, least(n, 20))
    for update skip locked
  )
  returning p.*;
end $$;
revoke execute on function public.tg_claim_due_posts(int) from public, anon, authenticated;
grant execute on function public.tg_claim_due_posts(int) to service_role;

-- The scheduler: every 5 minutes ask the site to send what is due.
create extension if not exists pg_net with schema extensions;
create extension if not exists pg_cron with schema pg_catalog;

select cron.schedule('pf-tg-posts', '*/5 * * * *', $job$
  select net.http_post(
    url := (select value->>'url' from public.tg_config where key = 'cron') || '/api/tg/cron',
    headers := jsonb_build_object('Content-Type', 'application/json',
                                  'X-Cron-Secret', (select value->>'secret' from public.tg_config where key = 'cron')),
    body := '{}'::jsonb,
    timeout_milliseconds := 25000
  );
$job$);

select 'telegram posts: ok' as result,
       (select count(*) from public.tg_posts) as posts,
       (select count(*) from public.tg_posts where status = 'scheduled' and not approved) as waiting_review,
       (select count(*) from cron.job where jobname = 'pf-tg-posts') as scheduler;
