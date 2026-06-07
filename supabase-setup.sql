-- Run this in your Supabase SQL Editor to set up the leads table

create table leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  business_type text,
  revenue_range text,
  biggest_challenge text,
  goals text,
  booked_slot text,
  created_at timestamptz default now()
);

alter table leads enable row level security;

-- Allow anyone to insert a lead (they come from the public funnel)
create policy "Anyone can submit a lead" on leads
  for insert with check (true);

-- Only allow reading your own lead by id (optional — useful for confirmation pages)
create policy "Service role reads all" on leads
  for select using (false);
