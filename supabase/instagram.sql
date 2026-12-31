-- Instagram: a post that goes out to the Telegram channel can also go to Instagram (functions/api/ig).
-- Run once in Supabase → SQL Editor, after telegram-posts.sql. Running it again is safe.
--
--   ig            send this post to Instagram too (after it reaches the channel)
--   ig_media      optional list of image URLs for Instagram (a carousel, up to 10, made in 4:5).
--                 Without it the Telegram photo is used. Instagram takes images from 4:5 (portrait) to 1.91:1.
--   ig_caption    optional own caption (up to 2200 characters); without it the Telegram text is used
--   ig_status     null (not yet) → pending → creating → processing → publishing → sent | failed | skipped
alter table public.tg_posts add column if not exists ig            boolean not null default false;
alter table public.tg_posts add column if not exists ig_media      jsonb;
alter table public.tg_posts add column if not exists ig_caption    text;
alter table public.tg_posts add column if not exists ig_status     text;
alter table public.tg_posts add column if not exists ig_container  text;
alter table public.tg_posts add column if not exists ig_media_id   text;
alter table public.tg_posts add column if not exists ig_permalink  text;
alter table public.tg_posts add column if not exists ig_error      text;
alter table public.tg_posts add column if not exists ig_started_at timestamptz;

alter table public.tg_posts drop constraint if exists tg_posts_ig_status;
alter table public.tg_posts add constraint tg_posts_ig_status
  check (ig_status is null or ig_status in ('pending', 'creating', 'processing', 'publishing', 'sent', 'failed', 'skipped'));
alter table public.tg_posts drop constraint if exists tg_posts_ig_caption_len;
alter table public.tg_posts add constraint tg_posts_ig_caption_len check (ig_caption is null or length(ig_caption) <= 2200);
alter table public.tg_posts drop constraint if exists tg_posts_ig_media_list;
alter table public.tg_posts add constraint tg_posts_ig_media_list
  check (ig_media is null or (jsonb_typeof(ig_media) = 'array' and jsonb_array_length(ig_media) between 1 and 10));
create index if not exists tg_posts_ig_todo on public.tg_posts(send_at) where ig_status in ('pending', 'creating', 'processing');

select 'instagram: ok' as result,
       (select count(*) from public.tg_posts where ig) as instagram_posts;
