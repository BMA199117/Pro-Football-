-- Kutubxona (library): books for coaches.
--   books              one row per book (title, author, language, cover, sample pages, where the full file is)
--   bucket book-pages  PUBLIC: covers and the sample pages everyone may read (pictures)
--   bucket book-full   PRIVATE: every page of the full book as a picture; only Premium coaches (and admins)
--                      get short-lived links to them, page by page, inside the app's reader
--   bucket books       PRIVATE: the original PDF; only admins (to make the pages again). Coaches never get it.
-- The admin adds books in the admin panel (#admin → Kutubxona). Safe to run again.
-- Needs admin.sql (is_admin) and paywall.sql / payments.sql (has_premium) to have been run first.

create table if not exists public.books (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  author text not null default '',
  lang text not null check (lang in ('uz', 'ru')),
  description text not null default '',
  cover_url text,
  sample_pages text[] not null default '{}',
  file_path text,
  full_version text,
  pages int,
  published boolean not null default false,
  rights_confirmed boolean not null default false,
  sort int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.books add column if not exists full_version text;
alter table public.books enable row level security;

drop policy if exists "books: everyone reads published" on public.books;
create policy "books: everyone reads published" on public.books for select to anon, authenticated
  using (published or public.is_admin());
drop policy if exists "books: admin inserts" on public.books;
create policy "books: admin inserts" on public.books for insert to authenticated with check (public.is_admin());
drop policy if exists "books: admin updates" on public.books;
create policy "books: admin updates" on public.books for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "books: admin deletes" on public.books;
create policy "books: admin deletes" on public.books for delete to authenticated using (public.is_admin());

-- a book cannot be shown to coaches before the admin confirms the right to sell it
create or replace function public.books_stamp() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  if new.published and not new.rights_confirmed then
    raise exception 'rights_not_confirmed';
  end if;
  return new;
end $$;
drop trigger if exists books_stamp on public.books;
create trigger books_stamp before insert or update on public.books
  for each row execute function public.books_stamp();

-- Storage: public pictures (cover + sample pages), max 10 MB each
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('book-pages', 'book-pages', true, 10485760, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- Storage: private full books (PDF), max 50 MB (the Supabase free plan limit)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('books', 'books', false, 52428800, array['application/pdf'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "book-pages: admin uploads" on storage.objects;
drop policy if exists "book-pages: admin updates" on storage.objects;
drop policy if exists "book-pages: admin deletes" on storage.objects;
create policy "book-pages: admin uploads" on storage.objects for insert to authenticated with check (bucket_id = 'book-pages' and public.is_admin());
create policy "book-pages: admin updates" on storage.objects for update to authenticated using (bucket_id = 'book-pages' and public.is_admin());
create policy "book-pages: admin deletes" on storage.objects for delete to authenticated using (bucket_id = 'book-pages' and public.is_admin());

-- original PDFs: admins only
drop policy if exists "books: premium reads" on storage.objects;
drop policy if exists "books: admin reads" on storage.objects;
drop policy if exists "books: admin uploads" on storage.objects;
drop policy if exists "books: admin updates" on storage.objects;
drop policy if exists "books: admin deletes" on storage.objects;
create policy "books: admin reads" on storage.objects for select to authenticated using (bucket_id = 'books' and public.is_admin());
create policy "books: admin uploads" on storage.objects for insert to authenticated with check (bucket_id = 'books' and public.is_admin());
create policy "books: admin updates" on storage.objects for update to authenticated using (bucket_id = 'books' and public.is_admin());
create policy "books: admin deletes" on storage.objects for delete to authenticated using (bucket_id = 'books' and public.is_admin());

-- pages of the full book: Premium (has_premium() also covers admins and academy coaches) may read; only admins write
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('book-full', 'book-full', false, 10485760, array['image/jpeg', 'image/webp'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists "book-full: premium reads" on storage.objects;
drop policy if exists "book-full: admin uploads" on storage.objects;
drop policy if exists "book-full: admin updates" on storage.objects;
drop policy if exists "book-full: admin deletes" on storage.objects;
create policy "book-full: premium reads" on storage.objects for select to authenticated using (bucket_id = 'book-full' and public.has_premium());
create policy "book-full: admin uploads" on storage.objects for insert to authenticated with check (bucket_id = 'book-full' and public.is_admin());
create policy "book-full: admin updates" on storage.objects for update to authenticated using (bucket_id = 'book-full' and public.is_admin());
create policy "book-full: admin deletes" on storage.objects for delete to authenticated using (bucket_id = 'book-full' and public.is_admin());

-- the app shows new books without reloading
do $$ begin
  alter publication supabase_realtime add table public.books;
exception when duplicate_object or undefined_object then null; end $$;

select 'Kutubxona tayyor' as natija, (select count(*) from public.books) as kitoblar;
