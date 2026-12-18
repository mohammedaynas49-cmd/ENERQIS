-- =============================================================
--  ENERQIS — schéma Supabase (à exécuter une fois)
--  Console Supabase → SQL Editor → New query → coller → Run
-- =============================================================

-- 1) Table unique de contenu éditable par l'administration
--    (textes, articles, messages, pages : une ligne par clé)
create table if not exists site_data (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- RLS activé : aucune politique publiques ⇒ seules les clés
-- service_role (utilisées par le site) peuvent lire/écrire.
alter table site_data enable row level security;

-- 2) Bucket public pour les images téléversées depuis /admin
insert into storage.buckets (id, name, public)
values ('site-images', 'site-images', true)
on conflict (id) do nothing;

-- Lecture publique des images (affichage sur le site)
create policy "site-images lecture publique"
  on storage.objects for select
  using (bucket_id = 'site-images');

-- Écriture via service_role uniquement (bypass RLS) : rien à
-- déclarer ici, le site utilise la clé service_role.
