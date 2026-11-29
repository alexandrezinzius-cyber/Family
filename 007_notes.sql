-- Blocs-notes manuscrits : à exécuter une fois dans Supabase > SQL Editor
create table if not exists public.family_notebooks(
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null default public.my_family() references public.families(id) on delete cascade,
  title text not null, cover text, ruled text default 'lines', created_at timestamptz default now());
create table if not exists public.family_pages(
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null default public.my_family() references public.families(id) on delete cascade,
  notebook_id uuid not null references public.family_notebooks(id) on delete cascade,
  position int default 0, strokes jsonb default '[]'::jsonb, bg_url text, updated_at timestamptz default now(), created_at timestamptz default now());
do $$ declare t text; begin
  foreach t in array array['family_notebooks','family_pages'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "family access" on public.%I', t);
    execute format('create policy "family access" on public.%I for all to authenticated using (family_id = public.my_family()) with check (family_id = public.my_family())', t);
    begin execute format('alter publication supabase_realtime add table public.%I', t); exception when duplicate_object then null; end;
  end loop;
end $$;
notify pgrst, 'reload schema';
