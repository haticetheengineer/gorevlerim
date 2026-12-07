-- Görevlerim: Supabase tablo kurulumu
-- Supabase > SQL Editor > New query içine yapıştır ve Run'a bas.

create table if not exists public.todos (
  id bigint generated always as identity primary key,
  title text not null check (char_length(title) between 1 and 100),
  is_done boolean not null default false,
  created_at timestamptz not null default now()
);

-- Satır düzeyinde güvenlik (RLS) açık olmalı
alter table public.todos enable row level security;

-- DERS İÇİN AÇIK KURALLAR: Giriş yapmadan herkes okuyup yazabilir.
-- Gerçek bir uygulamada kullanıcı girişi ve auth.uid() ile sınırlandırılır.
create policy "todos herkes okur" on public.todos
  for select to anon using (true);
create policy "todos herkes ekler" on public.todos
  for insert to anon with check (true);
create policy "todos herkes gunceller" on public.todos
  for update to anon using (true) with check (true);
create policy "todos herkes siler" on public.todos
  for delete to anon using (true);

grant select, insert, update, delete on public.todos to anon;

-- Deneme verisi
insert into public.todos (title, is_done) values
  ('Git dersini tamamla', false),
  ('Electron penceresini aç', false),
  ('İlk testi yeşile çevir', false);
