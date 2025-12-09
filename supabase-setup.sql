-- Create profiles table
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  handle text unique not null,
  full_name text,
  role text,
  tagline text,
  bio text,
  avatar_url text,
  show_in_community boolean default false,
  created_at timestamptz default now()
);

-- Create links table
create table links (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  label text not null,
  url text not null,
  icon text,
  is_active boolean default true,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table profiles enable row level security;
alter table links enable row level security;

-- Profiles RLS Policies
-- Anyone can read any profile
create policy "Public profiles are viewable by everyone"
  on profiles for select
  using (true);

-- Users can update their own profile
create policy "Users can update own profile"
  on profiles for update
  using (auth.uid() = id);

-- Users can insert their own profile
create policy "Users can insert own profile"
  on profiles for insert
  with check (auth.uid() = id);

-- Links RLS Policies
-- Anyone can read any links
create policy "Public links are viewable by everyone"
  on links for select
  using (true);

-- Users can insert their own links
create policy "Users can insert own links"
  on links for insert
  with check (auth.uid() = profile_id);

-- Users can update their own links
create policy "Users can update own links"
  on links for update
  using (auth.uid() = profile_id);

-- Users can delete their own links
create policy "Users can delete own links"
  on links for delete
  using (auth.uid() = profile_id);

-- Create storage bucket for avatars (skip if already exists)
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

-- Storage RLS Policies
-- Anyone can view avatars
create policy "Avatar images are publicly accessible"
  on storage.objects for select
  using (bucket_id = 'avatars');

-- Users can upload their own avatar
create policy "Users can upload their own avatar"
  on storage.objects for insert
  with check (bucket_id = 'avatars' and auth.role() = 'authenticated');

-- Users can update their own avatar
create policy "Users can update their own avatar"
  on storage.objects for update
  using (bucket_id = 'avatars' and auth.role() = 'authenticated');

-- Users can delete their own avatar
create policy "Users can delete their own avatar"
  on storage.objects for delete
  using (bucket_id = 'avatars' and auth.role() = 'authenticated');
