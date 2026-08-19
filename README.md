# Website Desa Waliwis

Situs resmi Desa Waliwis, Kecamatan Mekar Baru, Kabupaten Tangerang, Provinsi Banten. Dibangun dengan **Next.js**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, dan **Supabase** untuk tampilan yang cepat, elegan, dan mudah dirawat — lengkap dengan **panel admin** sehingga staf desa bisa memperbarui semua konten sendiri tanpa menyentuh kode.

## Menjalankan di Komputer Sendiri

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser. Setiap perubahan file akan otomatis ter-refresh.

Untuk build versi produksi:

```bash
npm run build
npm start
```

> Situs publik bisa tampil tanpa Supabase terhubung (akan tampil kosong/placeholder), tapi panel admin (`/admin`) baru berfungsi setelah setup di bawah selesai.

## Setup Awal: Menghubungkan Supabase (Wajib untuk Panel Admin)

Semua konten situs (profil, pemerintahan, data desa, potensi, berita, agenda, galeri, kontak) disimpan di database [Supabase](https://supabase.com) — gratis untuk pemakaian skala situs desa.

1. **Buat project Supabase.** Daftar di [supabase.com](https://supabase.com) (bisa pakai akun GitHub), lalu buat satu project baru. Tunggu ~2 menit sampai selesai di-provisioning.
2. **Ambil kredensial API.** Buka **Project Settings → API**, salin 3 nilai: `Project URL`, `anon public key`, dan `service_role key`.
3. **Isi file environment.** Salin `.env.local.example` menjadi `.env.local`, lalu isi 3 nilai di atas:
   ```
   SUPABASE_URL=...
   SUPABASE_ANON_KEY=...
   SUPABASE_SERVICE_ROLE_KEY=...
   ```
   `SUPABASE_SERVICE_ROLE_KEY` bersifat rahasia — jangan pernah dibagikan atau dikirim ke browser.
4. **Buat skema database.** Buka **SQL Editor** di dashboard Supabase, tempel seluruh isi [`supabase/schema.sql`](supabase/schema.sql), lalu klik **Run**.
5. **Isi data awal.** Tempel seluruh isi [`supabase/seed.sql`](supabase/seed.sql) di SQL Editor yang sama, klik **Run**. Ini mengisi situs dengan data asli dari dokumen Profil Desa Waliwis 2025 sebagai titik awal — semuanya bisa diedit lagi lewat panel admin.
6. **Buat akun admin.** Buka **Authentication → Users → Add user**, buat satu akun dengan email dan kata sandi pilihan sendiri. Itulah akun untuk login ke `/admin`.

Setelah keenam langkah ini selesai, jalankan ulang `npm run dev` dan login di `/admin/login`.

## Cara Mengedit Konten: Panel Admin

Buka **`/admin`** dan login dengan akun yang dibuat di langkah 6 di atas. Setiap bagian situs punya halaman editnya sendiri di sidebar:

| Menu Admin | Mengatur |
|---|---|
| Profil Desa | Identitas, sejarah, visi & misi, letak geografis, batas wilayah |
| Pemerintahan | Struktur organisasi & daftar riwayat Kepala Desa (tambah/edit/hapus) |
| Data Desa | Statistik penduduk per RW/RT, usia, pendidikan, pekerjaan, agama |
| Potensi Desa | Potensi ekonomi unggulan, fasilitas pendidikan/kesehatan/ekonomi/ibadah |
| Agenda | Jadwal kegiatan desa (tambah/edit/hapus) |
| Berita | Berita & kegiatan, termasuk unggah foto (tambah/edit/hapus) |
| Galeri | Foto dokumentasi kegiatan, termasuk unggah foto (tambah/edit/hapus) |
| Kontak | Alamat, telepon, WhatsApp, email, jam layanan |

Perubahan yang disimpan langsung tampil di situs publik — tidak perlu build ulang atau deploy ulang.

Untuk Berita dan Galeri, foto diunggah langsung lewat tombol **Unggah Foto** di form — tersimpan otomatis ke Supabase Storage. Kalau belum ada foto, gradasi warna tetap dipakai sebagai placeholder.

## Struktur Folder Penting

```
supabase/
├─ schema.sql                -> Definisi seluruh tabel database + storage bucket
└─ seed.sql                  -> Data awal (dari Profil Desa Waliwis 2025)

src/
├─ app/
│  ├─ (public)/              -> Semua halaman publik (Beranda, Profil, Berita, dst.)
│  └─ admin/                 -> Panel admin (login + dashboard terproteksi)
├─ lib/
│  ├─ db/                    -> Fungsi baca data dari Supabase (dipakai halaman publik & admin)
│  ├─ actions/                -> Server Actions: simpan/hapus data (dipanggil dari form admin)
│  └─ supabase/               -> Koneksi client Supabase (auth & service-role)
├─ components/
│  ├─ layout/                -> Navbar & Footer
│  ├─ sections/               -> Blok-blok besar per halaman (Hero, dll.)
│  ├─ ui/                     -> Komponen kecil yang dipakai berulang
│  ├─ charts/                 -> Grafik data kependudukan (Recharts)
│  └─ admin/                  -> Komponen form & tabel untuk panel admin
└─ proxy.ts                  -> Melindungi /admin dari akses tanpa login
```

## Deploy Gratis ke Internet (Vercel)

1. Buat akun di [vercel.com](https://vercel.com) (bisa pakai akun GitHub).
2. Push folder project ini ke repository GitHub.
3. Di Vercel, klik **New Project**, pilih repository tersebut.
4. Sebelum klik Deploy, buka **Environment Variables**, tambahkan `SUPABASE_URL`, `SUPABASE_ANON_KEY`, dan `SUPABASE_SERVICE_ROLE_KEY` dengan nilai yang sama seperti di `.env.local`.
5. Klik **Deploy**. Situs akan online dengan alamat `nama-project.vercel.app` dalam hitungan menit. Domain sendiri (misal `desawaliwis.id`) bisa dihubungkan nanti lewat menu **Domains** di Vercel.

## Teknologi yang Dipakai

- **Next.js 16** (App Router, Server Actions) — routing, rendering, dan mutasi data
- **Supabase** — database Postgres, autentikasi admin, dan penyimpanan foto
- **TypeScript** — data & komponen lebih aman dari salah ketik
- **Zod** — validasi form di panel admin
- **Tailwind CSS v4** — styling cepat & konsisten
- **Framer Motion** — animasi scroll-reveal, transisi, dan counter
- **Recharts** — grafik data kependudukan
- **Lucide Icons** — ikon
