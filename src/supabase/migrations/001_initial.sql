-- ==========================================================================
-- COSMORA — Initial Supabase Migration
-- ==========================================================================
-- Tables: profiles, birth_charts, chat_sessions, chat_messages, saved_reports
-- RLS policies, indexes, triggers
-- ==========================================================================

-- ── Extensions ────────────────────────────────────────────────────────────
create extension if not exists "uuid-ossp";

-- ── Profiles ──────────────────────────────────────────────────────────────
create table public.profiles (
  id          uuid primary key references auth.users on delete cascade,
  full_name   text,
  language    text not null default 'en' check (language in ('en', 'hi', 'mr')),
  chart_style text not null default 'north-indian' check (chart_style in ('north-indian', 'south-indian')),
  is_premium  boolean not null default false,
  free_messages_used  integer not null default 0,
  free_messages_limit integer not null default 10,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- ── Birth Charts ──────────────────────────────────────────────────────────
create table public.birth_charts (
  id              uuid primary key default uuid_generate_v4(),
  user_id         uuid not null references public.profiles(id) on delete cascade,
  name            text not null default 'My Kundli',
  date_of_birth   date not null,
  time_of_birth   time not null,
  birth_place     text not null,
  birth_country   text not null default 'India',
  latitude        double precision not null,
  longitude       double precision not null,
  timezone        text not null default 'Asia/Kolkata',
  timezone_offset double precision not null default 5.5,
  time_accuracy   text not null default 'exact' check (time_accuracy in ('exact', 'approximate', 'unknown')),
  chart_data      jsonb,
  created_at      timestamptz not null default now()
);

alter table public.birth_charts enable row level security;

create policy "Users can view their own birth charts"
  on public.birth_charts for select
  using (auth.uid() = user_id);

create policy "Users can insert their own birth charts"
  on public.birth_charts for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own birth charts"
  on public.birth_charts for update
  using (auth.uid() = user_id);

create policy "Users can delete their own birth charts"
  on public.birth_charts for delete
  using (auth.uid() = user_id);

create index idx_birth_charts_user_id on public.birth_charts(user_id);
create index idx_birth_charts_created_at on public.birth_charts(created_at);

-- ── Chat Sessions ─────────────────────────────────────────────────────────
create table public.chat_sessions (
  id              uuid primary key default uuid_generate_v4(),
  user_id         uuid not null references public.profiles(id) on delete cascade,
  title           text not null default 'New Consultation',
  birth_chart_id  uuid references public.birth_charts(id) on delete set null,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

alter table public.chat_sessions enable row level security;

create policy "Users can view their own chat sessions"
  on public.chat_sessions for select
  using (auth.uid() = user_id);

create policy "Users can insert their own chat sessions"
  on public.chat_sessions for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own chat sessions"
  on public.chat_sessions for update
  using (auth.uid() = user_id);

create policy "Users can delete their own chat sessions"
  on public.chat_sessions for delete
  using (auth.uid() = user_id);

create index idx_chat_sessions_user_id on public.chat_sessions(user_id);
create index idx_chat_sessions_created_at on public.chat_sessions(created_at);

-- ── Chat Messages ─────────────────────────────────────────────────────────
create table public.chat_messages (
  id          uuid primary key default uuid_generate_v4(),
  session_id  uuid not null references public.chat_sessions(id) on delete cascade,
  role        text not null check (role in ('user', 'assistant', 'system')),
  content     text not null,
  metadata    jsonb,
  created_at  timestamptz not null default now()
);

alter table public.chat_messages enable row level security;

-- Users can view messages from their own sessions
create policy "Users can view their own chat messages"
  on public.chat_messages for select
  using (
    exists (
      select 1 from public.chat_sessions
      where chat_sessions.id = chat_messages.session_id
        and chat_sessions.user_id = auth.uid()
    )
  );

create policy "Users can insert messages to their own sessions"
  on public.chat_messages for insert
  with check (
    exists (
      select 1 from public.chat_sessions
      where chat_sessions.id = chat_messages.session_id
        and chat_sessions.user_id = auth.uid()
    )
  );

create policy "Users can delete their own chat messages"
  on public.chat_messages for delete
  using (
    exists (
      select 1 from public.chat_sessions
      where chat_sessions.id = chat_messages.session_id
        and chat_sessions.user_id = auth.uid()
    )
  );

create index idx_chat_messages_session_id on public.chat_messages(session_id);
create index idx_chat_messages_created_at on public.chat_messages(created_at);

-- ── Saved Reports ─────────────────────────────────────────────────────────
create table public.saved_reports (
  id              uuid primary key default uuid_generate_v4(),
  user_id         uuid not null references public.profiles(id) on delete cascade,
  type            text not null check (type in ('kundli', 'career', 'wealth', 'marriage', 'compatibility', 'yearly', 'life')),
  title           text not null,
  data            jsonb not null default '{}',
  birth_chart_id  uuid references public.birth_charts(id) on delete set null,
  created_at      timestamptz not null default now()
);

alter table public.saved_reports enable row level security;

create policy "Users can view their own reports"
  on public.saved_reports for select
  using (auth.uid() = user_id);

create policy "Users can insert their own reports"
  on public.saved_reports for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own reports"
  on public.saved_reports for update
  using (auth.uid() = user_id);

create policy "Users can delete their own reports"
  on public.saved_reports for delete
  using (auth.uid() = user_id);

create index idx_saved_reports_user_id on public.saved_reports(user_id);
create index idx_saved_reports_created_at on public.saved_reports(created_at);
create index idx_saved_reports_type on public.saved_reports(type);

-- ── Trigger: Auto-create profile on auth.users insert ─────────────────────
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', '')
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ── Trigger: Auto-update updated_at ───────────────────────────────────────
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

create trigger set_chat_sessions_updated_at
  before update on public.chat_sessions
  for each row execute function public.handle_updated_at();
