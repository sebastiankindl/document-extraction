-- Create documents table
create extension if not exists vector;

create table if not exists public.documents (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references auth.users(id),
    file_name text not null,
    file_url text not null,
    status text not null default 'pending',
    extracted_json jsonb,
    error_message text,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

-- Note: In a production environment, you should enable RLS.
-- For this MVP, we keep it simple or allow public access if desired.
alter table public.documents enable row level security;
create policy "Public access" on public.documents for all using (true);

-- Create storage bucket for documents
-- Note: Manual step or Supabase CLI if possible. 
-- For now, ensure a bucket named 'documents' exists with public access.
