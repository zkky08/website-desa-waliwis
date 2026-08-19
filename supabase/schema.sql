-- Skema database untuk CMS Desa Waliwis.
-- Cara pakai: buka Supabase Dashboard -> SQL Editor -> paste seluruh isi file ini -> Run.
-- Aman dijalankan berkali-kali (pakai IF NOT EXISTS / ON CONFLICT).

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- 1) site_settings: key-value JSONB untuk konten "singleton" (bukan daftar).
--    Setiap key di bawah ini punya satu halaman form di panel admin.
-- ---------------------------------------------------------------------------
create table if not exists site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table site_settings enable row level security;

-- ---------------------------------------------------------------------------
-- 2) Tabel berulang (CRUD baris) — Pemerintahan
-- ---------------------------------------------------------------------------
create table if not exists kepala_desa (
  id uuid primary key default gen_random_uuid(),
  urutan int not null default 0,
  no int not null,
  periode text not null,
  nama text not null,
  jabatan text not null,
  keterangan text not null default '',
  foto_url text,
  sedang_menjabat boolean not null default false,
  created_at timestamptz not null default now()
);

alter table kepala_desa add column if not exists foto_url text;
alter table kepala_desa add column if not exists sedang_menjabat boolean not null default false;

alter table kepala_desa enable row level security;

-- ---------------------------------------------------------------------------
-- 3) Tabel berulang — Data Desa (demografi)
-- ---------------------------------------------------------------------------
create table if not exists demografi_rw (
  id uuid primary key default gen_random_uuid(),
  urutan int not null default 0,
  rw text not null,
  laki_laki int not null default 0,
  perempuan int not null default 0
);
alter table demografi_rw enable row level security;

create table if not exists demografi_rt (
  id uuid primary key default gen_random_uuid(),
  urutan int not null default 0,
  rt text not null,
  laki_laki int not null default 0,
  perempuan int not null default 0,
  kk int not null default 0
);
alter table demografi_rt enable row level security;

create table if not exists demografi_usia (
  id uuid primary key default gen_random_uuid(),
  urutan int not null default 0,
  kelompok text not null,
  jumlah int not null default 0
);
alter table demografi_usia enable row level security;

create table if not exists demografi_pendidikan (
  id uuid primary key default gen_random_uuid(),
  urutan int not null default 0,
  kategori text not null,
  jumlah int not null default 0
);
alter table demografi_pendidikan enable row level security;

create table if not exists demografi_pekerjaan (
  id uuid primary key default gen_random_uuid(),
  urutan int not null default 0,
  jenis text not null,
  jumlah int not null default 0
);
alter table demografi_pekerjaan enable row level security;

-- ---------------------------------------------------------------------------
-- 4) Tabel berulang — Berita, Agenda, Galeri
-- ---------------------------------------------------------------------------
create table if not exists berita (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  judul text not null,
  tanggal date not null,
  kategori text not null,
  ringkasan text not null,
  konten jsonb not null default '[]'::jsonb, -- array of paragraph strings
  gambar_url text,
  gambar_warna text not null default 'from-emerald-600 to-teal-700',
  created_at timestamptz not null default now()
);
alter table berita enable row level security;

create table if not exists agenda (
  id uuid primary key default gen_random_uuid(),
  urutan int not null default 0,
  judul text not null,
  tanggal date not null,
  waktu text not null,
  lokasi text not null,
  kategori text not null,
  deskripsi text not null,
  gambar_warna text not null default 'from-emerald-600 to-teal-700'
);
alter table agenda enable row level security;

create table if not exists galeri (
  id uuid primary key default gen_random_uuid(),
  urutan int not null default 0,
  judul text not null,
  kategori text not null,
  gambar_url text,
  gambar_warna text not null default 'from-emerald-600 to-green-800'
);
alter table galeri enable row level security;

-- ---------------------------------------------------------------------------
-- RLS: default deny untuk semua role publik/anon/authenticated.
-- Seluruh baca-tulis dari aplikasi dilakukan lewat service-role key di server
-- (Server Actions / fetcher), yang selalu bypass RLS. Tidak ada policy berarti
-- tidak ada akses langsung dari browser sama sekali — ini yang kita inginkan.
-- ---------------------------------------------------------------------------

-- ---------------------------------------------------------------------------
-- 5) Storage bucket untuk foto (galeri & berita)
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('public-images', 'public-images', true)
on conflict (id) do nothing;

drop policy if exists "Public read public-images" on storage.objects;
create policy "Public read public-images"
  on storage.objects for select
  using (bucket_id = 'public-images');

drop policy if exists "Authenticated write public-images" on storage.objects;
create policy "Authenticated write public-images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'public-images');

drop policy if exists "Authenticated update public-images" on storage.objects;
create policy "Authenticated update public-images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'public-images');

drop policy if exists "Authenticated delete public-images" on storage.objects;
create policy "Authenticated delete public-images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'public-images');
