-- Run this in your Supabase SQL editor (Dashboard → SQL Editor → New query)

-- Applications table
create table if not exists applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  company text not null,
  role text not null,
  status text not null default 'saved'
    check (status in ('saved', 'applied', 'interview', 'rejected', 'offer')),
  location text,
  link text,
  notes text,
  applied_date date,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Profiles table
create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null unique,
  name text,
  email text,
  phone text,
  linkedin text,
  github text,
  portfolio text,
  cgpa text,
  skills text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Row Level Security
alter table applications enable row level security;
alter table profiles enable row level security;

-- Applications policies
create policy "Users can view own applications"
  on applications for select using (auth.uid() = user_id);

create policy "Users can insert own applications"
  on applications for insert with check (auth.uid() = user_id);

create policy "Users can update own applications"
  on applications for update using (auth.uid() = user_id);

create policy "Users can delete own applications"
  on applications for delete using (auth.uid() = user_id);

-- Profiles policies
create policy "Users can view own profile"
  on profiles for select using (auth.uid() = user_id);

create policy "Users can insert own profile"
  on profiles for insert with check (auth.uid() = user_id);

create policy "Users can update own profile"
  on profiles for update using (auth.uid() = user_id);
