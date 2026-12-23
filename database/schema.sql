-- ============================================================================
-- HánNgữGo — Supabase PostgreSQL Schema & Row Level Security (RLS)
-- ============================================================================

-- 1. CURRICULUM TABLES (Public Read)
-- ----------------------------------------------------------------------------
create table if not exists public.stages (
  id integer primary key,
  title text not null,
  subtitle text not null,
  badge_color text not null,
  accent_bg text not null,
  description text not null,
  sort_order integer not null default 0
);

create table if not exists public.vocab_items (
  id text primary key,
  hanzi text not null,
  pinyin text not null,
  han_viet text not null,
  meaning text not null,
  tone_pattern integer[] not null default '{}',
  radicals jsonb not null default '[]'::jsonb,
  memory_tip text not null,
  example_sentence jsonb not null,
  audio_url text
);

create table if not exists public.lessons (
  id text primary key,
  stage_id integer not null references public.stages(id) on delete cascade,
  sort_order integer not null,
  title text not null,
  subtitle text not null,
  duration_minutes integer not null default 4,
  xp_reward integer not null default 30,
  icon text not null default '📖',
  situation_title text not null,
  situation_context text not null,
  dialogue jsonb not null default '[]'::jsonb,
  vocab_ids text[] not null default '{}',
  write_target_hanzi text[] not null default '{}',
  quizzes jsonb not null default '[]'::jsonb
);

-- 2. USER PROGRESS TABLES (Private per user via RLS)
-- ----------------------------------------------------------------------------
create table if not exists public.user_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  avatar_url text,
  onboarded boolean not null default true,
  target_hsk_level integer not null default 1,
  learning_goal text not null default 'daily',
  daily_goal_minutes integer not null default 10,
  show_pinyin boolean not null default true,
  xp integer not null default 0,
  spent_xp integer not null default 0,
  streak_freezes integer not null default 0,
  streak_days integer not null default 0,
  last_active_date text not null default '',
  today_minutes integer not null default 0,
  updated_at timestamptz not null default now()
);

-- Ensure columns exist if schema was already created earlier
alter table public.user_profiles add column if not exists email text;
alter table public.user_profiles add column if not exists display_name text;
alter table public.user_profiles add column if not exists avatar_url text;
alter table public.user_profiles add column if not exists target_hsk_level integer not null default 1;
alter table public.user_profiles add column if not exists learning_goal text not null default 'daily';
alter table public.user_profiles add column if not exists spent_xp integer not null default 0;
alter table public.user_profiles add column if not exists streak_freezes integer not null default 0;

create table if not exists public.user_lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null references public.lessons(id) on delete cascade,
  completed_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

create table if not exists public.user_srs_cards (
  user_id uuid not null references auth.users(id) on delete cascade,
  vocab_id text not null references public.vocab_items(id) on delete cascade,
  box integer not null default 1,
  next_review_at bigint not null,
  last_reviewed_at bigint not null,
  correct_count integer not null default 0,
  primary key (user_id, vocab_id)
);

-- 3. ROW LEVEL SECURITY (RLS)
-- ----------------------------------------------------------------------------
alter table public.stages enable row level security;
alter table public.vocab_items enable row level security;
alter table public.lessons enable row level security;
alter table public.user_profiles enable row level security;
alter table public.user_lesson_progress enable row level security;
alter table public.user_srs_cards enable row level security;

-- Curriculum: anyone can read
drop policy if exists "Public read stages" on public.stages;
create policy "Public read stages"
  on public.stages for select using (true);

drop policy if exists "Public read vocab_items" on public.vocab_items;
create policy "Public read vocab_items"
  on public.vocab_items for select using (true);

drop policy if exists "Public read lessons" on public.lessons;
create policy "Public read lessons"
  on public.lessons for select using (true);

-- User data: strictly authenticated users, only owner can read/write
drop policy if exists "Users manage own profile" on public.user_profiles;
create policy "Users manage own profile"
  on public.user_profiles for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users manage own lesson progress" on public.user_lesson_progress;
create policy "Users manage own lesson progress"
  on public.user_lesson_progress for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users manage own srs cards" on public.user_srs_cards;
create policy "Users manage own srs cards"
  on public.user_srs_cards for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Defense-in-depth: revoke anonymous access to user tables
revoke all on public.user_profiles, public.user_lesson_progress, public.user_srs_cards from anon;

-- 4. SAFE PUBLIC LEADERBOARD RPC (never exposes email)
-- ----------------------------------------------------------------------------
create or replace function public.get_leaderboard(limit_count integer default 10)
returns table (
  user_id uuid,
  display_name text,
  avatar_url text,
  xp integer,
  streak_days integer,
  target_hsk_level integer
)
language sql
security definer
set search_path = public
as $$
  select
    p.user_id,
    coalesce(nullif(p.display_name, ''), 'Người học HánNgữGo') as display_name,
    p.avatar_url,
    p.xp,
    p.streak_days,
    p.target_hsk_level
  from public.user_profiles p
  where p.xp > 0
  order by p.xp desc, p.streak_days desc
  limit greatest(1, least(limit_count, 50));
$$;

grant execute on function public.get_leaderboard(integer) to authenticated;
