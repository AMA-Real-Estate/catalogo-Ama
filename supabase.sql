-- Ejecutar en Supabase > SQL Editor.
create table if not exists public.properties (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 unit text,
 zone text not null,
 city text not null default 'Tulum',
 kind text not null default 'Departamento',
 price numeric not null default 0,
 description text,
 amenities text[] not null default '{}',
 services text,
 photos_url text,
 cover_url text,
 maps_url text,
 whatsapp text,
 category text not null default 'largo' check (category in ('largo','vacacional')),
 status text not null default 'available' check (status in ('available','rented')),
 badge text,
 created_at timestamptz not null default now()
);
alter table public.properties enable row level security;
drop policy if exists "Public can read properties" on public.properties;
create policy "Public can read properties" on public.properties for select using (true);
drop policy if exists "Authenticated admins can insert" on public.properties;
create policy "Authenticated admins can insert" on public.properties for insert to authenticated with check (true);
drop policy if exists "Authenticated admins can update" on public.properties;
create policy "Authenticated admins can update" on public.properties for update to authenticated using (true) with check (true);
drop policy if exists "Authenticated admins can delete" on public.properties;
create policy "Authenticated admins can delete" on public.properties for delete to authenticated using (true);
-- IMPORTANTE: desactivar los registros públicos (Sign ups) en Authentication > Settings.
-- Crear manualmente el usuario administrador desde Authentication > Users.
-- No compartas la clave del usuario administrador.
