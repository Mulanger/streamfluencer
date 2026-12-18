-- Streamfluencer: initial schema
-- Streamers and articles are public content (read-only for everyone).
-- Bookmarks and follows belong to a signed-in user (ready for when auth is added).

create table if not exists public.streamers (
  id          text primary key,
  username    text not null unique,
  tag         text not null default '',
  avatar_url  text not null,
  banner_url  text not null,
  bio         text not null default '',
  created_at  timestamptz not null default now()
);

create table if not exists public.articles (
  id              text primary key,
  streamer_id     text not null references public.streamers (id) on delete cascade,
  category        text not null,
  image_url       text not null,
  image_position  text not null default 'center',
  title           text not null,
  lead            text not null,
  highlight       text not null default '',
  body            text[] not null default '{}',
  read_minutes    int not null default 3 check (read_minutes > 0),
  is_breaking     boolean not null default false,
  published_at    timestamptz not null default now(),
  created_at      timestamptz not null default now()
);

create index if not exists articles_published_at_idx on public.articles (published_at desc);
create index if not exists articles_streamer_id_idx on public.articles (streamer_id);

create table if not exists public.bookmarks (
  user_id     uuid not null references auth.users (id) on delete cascade,
  article_id  text not null references public.articles (id) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (user_id, article_id)
);

create table if not exists public.follows (
  user_id      uuid not null references auth.users (id) on delete cascade,
  streamer_id  text not null references public.streamers (id) on delete cascade,
  created_at   timestamptz not null default now(),
  primary key (user_id, streamer_id)
);

-- Row Level Security
alter table public.streamers enable row level security;
alter table public.articles  enable row level security;
alter table public.bookmarks enable row level security;
alter table public.follows   enable row level security;

create policy "Streamers are public" on public.streamers
  for select to anon, authenticated using (true);

create policy "Articles are public" on public.articles
  for select to anon, authenticated using (true);

create policy "Users read own bookmarks" on public.bookmarks
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users add own bookmarks" on public.bookmarks
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users remove own bookmarks" on public.bookmarks
  for delete to authenticated using ((select auth.uid()) = user_id);

create policy "Users read own follows" on public.follows
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users add own follows" on public.follows
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users remove own follows" on public.follows
  for delete to authenticated using ((select auth.uid()) = user_id);
