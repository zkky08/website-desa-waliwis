-- Data awal (seed) Desa Waliwis, bersumber dari dokumen Profil Desa Waliwis 2025.
-- Jalankan SETELAH schema.sql di SQL Editor Supabase. Aman dijalankan ulang (upsert/on conflict).

-- ---------------------------------------------------------------------------
-- site_settings
-- ---------------------------------------------------------------------------
insert into site_settings (key, value) values
('identitas', $json${
  "nama": "Desa Waliwis",
  "kecamatan": "Mekar Baru",
  "kabupaten": "Tangerang",
  "provinsi": "Banten",
  "tahunProfil": 2025,
  "luasWilayahHa": 205.26,
  "jumlahPenduduk": 5268,
  "jumlahKK": 1407,
  "jumlahRW": 4,
  "jumlahRT": 14,
  "jumlahKampung": 8,
  "ketinggianMdpl": 5,
  "suhuMin": 27,
  "suhuMax": 33,
  "jarakKecamatanKm": 1.5,
  "jarakKabupatenKm": 38,
  "jarakProvinsiKm": 65
}$json$::jsonb),

('sejarah', $json${
  "ringkasan": "Nama Desa Waliwis berasal dari burung belibis yang dahulu banyak hinggap di kerbau-kerbau penduduk saat digembalakan di persawahan sekitar Desa Tegal.",
  "narasi": [
    "Pada zaman dahulu, di kawasan yang dikenal sebagai Desa Tegal, terdapat dua pasang keluarga yang tinggal dengan hanya dua rumah, sebuah musholla, dan kandang kerbau, berdampingan dengan hutan kecil. Wilayah ini dikelilingi sawah dan rawa-rawa. Penduduknya bekerja sebagai petani, pekebun, dan penggembala kerbau — setiap hari kerbau dilepas dari kandang untuk mencari makan di sawah.",
    "Saat kerbau berada di tengah sawah, banyak burung belibis beterbangan dan hinggap di punggung kerbau. Burung-burung itu bersarang di hutan kecil dan rawa-rawa di sebelah desa. Wilayah ini dahulu disebut Desa Tegal karena letak rumah-rumah penduduk berada di tengah sawah, jauh dari keramaian.",
    "Seiring waktu, dua keluarga awal berkembang menjadi sebuah masyarakat. Karena burung belibis terus terlihat beterbangan setiap hari, mayoritas warga mulai menyebut wilayah ini Desa Waliwis — diambil dari nama burung belibis tersebut. Beberapa kelompok permukiman kemudian menamai kampung mereka masing-masing agar mudah dibedakan, di antaranya Kp. Pabuaran, Bendung, Waliwis Asem, Waliwis Kidul, Pulo Tegal, Merapit, Cibareng, Sura, dan Mekar Baru.",
    "Karena nama Desa Waliwis yang paling dikenal saat itu, kelurahan pun dinamakan Desa Waliwis, dengan Arya Winangun ditunjuk langsung sebagai pemimpin pertama bergelar Cutak (Kepala Desa).",
    "Seiring bertambahnya jumlah penduduk, masyarakat bermusyawarah dan memutuskan pemekaran wilayah menjadi dua desa: Desa Waliwis dan Desa Mekar Baru. H. Syaderi ditunjuk sebagai pejabat sementara Desa Waliwis pada tahun 1976, sementara Kalim terpilih sebagai Kepala Desa Mekar Baru pertama."
  ],
  "asalNama": "“Waliwis” berasal dari kata “belibis” — jenis burung air yang dahulu banyak ditemukan hinggap di kerbau-kerbau warga saat digembalakan di area persawahan dan rawa-rawa sekitar desa."
}$json$::jsonb),

('visi_misi', $json${
  "visi": "Mewujudkan Desa Waliwis yang maju, mandiri, sejahtera, dan berbudaya melalui tata kelola pemerintahan yang transparan, partisipatif, dan berlandaskan gotong royong.",
  "misi": [
    "Meningkatkan kualitas pelayanan publik yang cepat, transparan, dan akuntabel bagi seluruh masyarakat.",
    "Mendorong pertumbuhan ekonomi desa melalui optimalisasi sektor pertanian, perdagangan, dan usaha mikro masyarakat.",
    "Meningkatkan kualitas sumber daya manusia melalui pemerataan akses pendidikan dan kesehatan.",
    "Menjaga kerukunan sosial, budaya, dan nilai-nilai gotong royong antarwarga.",
    "Membangun infrastruktur desa yang merata dan berkelanjutan sesuai kebutuhan masyarakat."
  ]
}$json$::jsonb),

('geografis', $json${
  "letak": "Desa Waliwis terletak di sebelah timur Kantor Kecamatan Mekar Baru dengan jarak tempuh sekitar 1,5 KM, dan berbatasan langsung dengan wilayah Kota Serang.",
  "batasWilayah": [
    {"arah": "Utara", "desa": "Desa Muncung"},
    {"arah": "Timur", "desa": "Desa Klutuk"},
    {"arah": "Selatan", "desa": "Desa Mekar Baru"},
    {"arah": "Barat", "desa": "Desa Cijeruk"}
  ],
  "penggunaanLahan": [
    {"jenis": "Tanah Sawah", "luasHa": 151},
    {"jenis": "Sawah Teknis", "luasHa": 100},
    {"jenis": "Sawah Non Teknis", "luasHa": 56},
    {"jenis": "Sawah Tadah Hujan", "luasHa": 5},
    {"jenis": "Pekarangan", "luasHa": 9},
    {"jenis": "Pemakaman", "luasHa": 3},
    {"jenis": "Sekolahan", "luasHa": 6},
    {"jenis": "Lain-lain", "luasHa": 5.2}
  ],
  "iklim": "Desa Waliwis memiliki dua musim, yaitu penghujan dan kemarau, dengan iklim tropis. Angin bertiup dari arah utara ke selatan dengan kecepatan rata-rata 15 KM/jam dan curah hujan rata-rata 26,4 mm/tahun.",
  "kampung": ["Kp. Bendung", "Kp. Buaran", "Kp. Merapit", "Kp. Waliwis Asem", "Kp. Waliwis Cibaru", "Kp. Waliwis Kulon", "Kp. Waliwis Kidul", "Kp. Pulo Tegal"]
}$json$::jsonb),

('kontak', $json${
  "alamat": "Kantor Desa Waliwis, Kec. Mekar Baru, Kab. Tangerang, Prov. Banten",
  "telepon": "(021) 5590-1234",
  "teleponWa": "6280000000000",
  "email": "desawaliwis@mekarbaru.go.id",
  "jamLayanan": "Senin – Jumat, 08.00 – 15.00 WIB"
}$json$::jsonb),

('struktur_organisasi', $json${
  "dasarHukum": "Surat Keputusan Bupati Kabupaten Tangerang No. 74 Tahun 2004 tentang Struktur Organisasi Tata Kerja Pemerintah Desa.",
  "jabatan": [
    {"nama": "Kepala Desa", "jumlah": 1, "level": 0},
    {"nama": "Sekretaris Desa", "jumlah": 1, "level": 1},
    {"nama": "Kaur Keuangan", "jumlah": 1, "level": 2, "induk": "Sekretaris Desa"},
    {"nama": "Kaur Perencanaan", "jumlah": 1, "level": 2, "induk": "Sekretaris Desa"},
    {"nama": "Kaur Tata Usaha dan Umum", "jumlah": 1, "level": 2, "induk": "Sekretaris Desa"},
    {"nama": "Kasi Pemerintahan", "jumlah": 1, "level": 1},
    {"nama": "Kasi Pelayanan", "jumlah": 1, "level": 1},
    {"nama": "Kasi Kesejahteraan", "jumlah": 1, "level": 1}
  ],
  "wilayah": {"rw": 4, "rt": 14}
}$json$::jsonb),

('sumber_pembangunan', $json$["APBD Kabupaten Tangerang", "Bantuan dari Provinsi", "Swadaya Masyarakat", "APBDes"]$json$::jsonb),

('demografi_ringkasan', $json${"total": 5268, "lakiLaki": 2615, "perempuan": 2653, "jumlahKK": 1407, "rumahPermanen": 860}$json$::jsonb),

('agama', $json$[
  {"agama": "Islam", "jumlah": 5268},
  {"agama": "Katolik", "jumlah": 0},
  {"agama": "Protestan", "jumlah": 0},
  {"agama": "Hindu", "jumlah": 0},
  {"agama": "Budha", "jumlah": 0}
]$json$::jsonb),

('sosial_politik', $json${"pemilihPemula": 567, "pemilihNonPemula": 2661, "totalPemilih": 3228}$json$::jsonb),

('fasilitas_pendidikan', $json$[
  {"nama": "PAUD (Pendidikan Usia Dini)", "sekolah": 3, "murid": 220, "guru": 15},
  {"nama": "SD Negeri", "sekolah": 2, "murid": 425, "guru": 23},
  {"nama": "MIS (Madrasah Ibtidaiyah Swasta)", "sekolah": 1, "murid": 185, "guru": 11},
  {"nama": "SMP", "sekolah": 1, "murid": 125, "guru": 14},
  {"nama": "MTs.S (Madrasah Tsanawiyah Swasta)", "sekolah": 1, "murid": 235, "guru": 17},
  {"nama": "MAS (Madrasah Aliyah Swasta)", "sekolah": 1, "murid": 196, "guru": 18},
  {"nama": "Madrasah Diniyah", "sekolah": 4, "murid": 120, "guru": 12}
]$json$::jsonb),

('fasilitas_kesehatan', $json$[
  {"nama": "Posyandu", "jumlah": 7, "satuan": "Unit"},
  {"nama": "Praktek Bidan", "jumlah": 3, "satuan": "Unit"},
  {"nama": "Praktek Dokter", "jumlah": 1, "satuan": "Unit"},
  {"nama": "Kader Kesehatan", "jumlah": 20, "satuan": "Orang"},
  {"nama": "Paraji", "jumlah": 4, "satuan": "Orang"}
]$json$::jsonb),

('fasilitas_ekonomi', $json$[
  {"nama": "Warung / Kedai", "jumlah": 70},
  {"nama": "Bengkel", "jumlah": 16},
  {"nama": "Toko", "jumlah": 12},
  {"nama": "Percetakan / Sablon", "jumlah": 3},
  {"nama": "Material / Toko Bangunan", "jumlah": 8}
]$json$::jsonb),

('fasilitas_ibadah', $json$[
  {"nama": "Masjid", "jumlah": 6},
  {"nama": "Musholla", "jumlah": 12},
  {"nama": "Majlis Ta'lim", "jumlah": 15}
]$json$::jsonb),

('potensi_unggulan', $json$[
  {"judul": "Pertanian Sawah", "deskripsi": "Dengan 151 Ha lahan sawah (teknis, non-teknis, dan tadah hujan), pertanian padi menjadi tulang punggung ekonomi mayoritas warga Desa Waliwis."},
  {"judul": "Peternakan Rakyat", "deskripsi": "Tradisi menggembalakan kerbau dan ternak lain di area persawahan masih menjadi bagian dari kehidupan ekonomi dan sejarah desa hingga kini."},
  {"judul": "Perdagangan & UMKM", "deskripsi": "Lebih dari 100 unit usaha warung, toko, bengkel, dan percetakan tumbuh sebagai penggerak ekonomi mikro warga sehari-hari."},
  {"judul": "Kerajinan & Jasa Tukang", "deskripsi": "Warga memiliki keahlian sebagai tukang batu bata, tukang kayu, dan penjahit yang menopang sektor konstruksi dan produksi lokal."}
]$json$::jsonb),

('program_kesehatan', $json$[
  "Peningkatan Gizi Keluarga melalui Pemberian Makanan Tambahan (PMT) untuk Balita di setiap Posyandu",
  "Pemeriksaan kesehatan rutin bagi ibu hamil",
  "Pencegahan penyakit: vaksinasi, penanganan filariasis (kaki gajah), imunisasi polio, dan pemberian Vitamin A",
  "Pengendalian penyakit menular seperti Demam Berdarah Dengue, Flu Burung, dan Chikungunya",
  "Penanganan balita kekurangan gizi dengan pemberian susu dan makanan bernutrisi",
  "Penyuluhan kesehatan lingkungan dan kebersihan rumah",
  "Program pencegahan stunting"
]$json$::jsonb),

('data_kb', $json${
  "pasanganUsiaSubur": 476,
  "akseptorKB": 386,
  "rincian": [
    {"metode": "Pil", "jumlah": 68},
    {"metode": "IUD", "jumlah": 0},
    {"metode": "Kondom", "jumlah": 0},
    {"metode": "Suntik", "jumlah": 370},
    {"metode": "Inplan", "jumlah": 35}
  ]
}$json$::jsonb)

on conflict (key) do update set value = excluded.value, updated_at = now();

-- ---------------------------------------------------------------------------
-- kepala_desa
-- ---------------------------------------------------------------------------
delete from kepala_desa;
insert into kepala_desa (urutan, no, periode, nama, jabatan, keterangan) values
(1, 1, '1934 - 1942', 'Arya Wiguna', 'Cutak', 'Aklamasi'),
(2, 2, '1942 - 1950', 'Dullah', 'Kepala Desa', 'Definitif'),
(3, 3, '1950 - 1954', 'H. Arsid', 'Kepala Desa', 'Definitif'),
(4, 4, '1954 - 1962', 'Gendut', 'Kepala Desa', 'Definitif'),
(5, 5, '1962 - 1970', 'Simin', 'Kepala Desa', 'Definitif'),
(6, 6, '1970 - 1978', 'Kamid', 'Kepala Desa', 'Definitif'),
(7, 7, '1978 - 1986', 'Ralim', 'Kepala Desa', 'Definitif'),
(8, 8, '1986 - 1994', 'Kalim', 'Kepala Desa', 'Pemekaran Desa Mekar Baru'),
(9, 9, '1986 - 1988', 'H. Syaderi', 'PJS', 'Desa Waliwis'),
(10, 10, '1988 - 2002', 'Asnam', 'Kepala Desa', 'Definitif'),
(11, 11, '2002 - 2007', 'Muniri', 'Kepala Desa', 'Definitif'),
(12, 12, '2007 - 2013', 'H. Dulkanan', 'Kepala Desa', 'Definitif'),
(13, 13, '2013 - 2019', 'H. Saprudin', 'Kepala Desa', 'Definitif'),
(14, 14, '2019 - 2019', 'Ujang Kuswono', 'PJS', '-');

-- ---------------------------------------------------------------------------
-- demografi_rw
-- ---------------------------------------------------------------------------
delete from demografi_rw;
insert into demografi_rw (urutan, rw, laki_laki, perempuan) values
(1, 'RW 001', 655, 701),
(2, 'RW 002', 623, 675),
(3, 'RW 003', 669, 706),
(4, 'RW 004', 609, 630);

-- ---------------------------------------------------------------------------
-- demografi_rt
-- ---------------------------------------------------------------------------
delete from demografi_rt;
insert into demografi_rt (urutan, rt, laki_laki, perempuan, kk) values
(1, 'RT 001/001', 154, 156, 93),
(2, 'RT 002/001', 176, 170, 112),
(3, 'RT 003/001', 182, 199, 113),
(4, 'RT 004/001', 163, 156, 108),
(5, 'RT 001/002', 234, 242, 134),
(6, 'RT 002/002', 217, 215, 128),
(7, 'RT 003/002', 190, 200, 83),
(8, 'RT 001/003', 205, 213, 136),
(9, 'RT 002/003', 179, 173, 124),
(10, 'RT 003/003', 156, 159, 104),
(11, 'RT 004/003', 148, 142, 108),
(12, 'RT 001/004', 242, 230, 102),
(13, 'RT 002/004', 201, 212, 126),
(14, 'RT 003/004', 184, 170, 86);

-- ---------------------------------------------------------------------------
-- demografi_usia
-- ---------------------------------------------------------------------------
delete from demografi_usia;
insert into demografi_usia (urutan, kelompok, jumlah) values
(1, '0-5', 360),
(2, '5-9', 309),
(3, '10-14', 301),
(4, '15-19', 310),
(5, '20-24', 335),
(6, '25-29', 325),
(7, '30-34', 319),
(8, '35-39', 379),
(9, '40-44', 357),
(10, '45-49', 377),
(11, '50-54', 357),
(12, '>55', 591);

-- ---------------------------------------------------------------------------
-- demografi_pendidikan
-- ---------------------------------------------------------------------------
delete from demografi_pendidikan;
insert into demografi_pendidikan (urutan, kategori, jumlah) values
(1, 'Belum Sekolah', 447),
(2, 'Usia 7-45 Th Tidak Sekolah', 366),
(3, 'Tamat SD', 780),
(4, 'Tamat SLTP', 686),
(5, 'Tamat SLTA', 877),
(6, 'Tamat Perguruan Tinggi', 55),
(7, 'Buta Huruf', 315);

-- ---------------------------------------------------------------------------
-- demografi_pekerjaan
-- ---------------------------------------------------------------------------
delete from demografi_pekerjaan;
insert into demografi_pekerjaan (urutan, jenis, jumlah) values
(1, 'Petani', 150),
(2, 'Petani Penggarap', 238),
(3, 'Buruh Tani', 180),
(4, 'Peternak', 41),
(5, 'Nelayan', 10),
(6, 'Pedagang', 100),
(7, 'Pegawai Negeri Sipil (PNS)', 12),
(8, 'Anggota TNI', 1),
(9, 'Anggota POLRI', 1),
(10, 'Pensiunan PNS', 2),
(11, 'Penjahit', 45),
(12, 'Tukang Batu Bata', 78),
(13, 'Tukang Kayu', 35),
(14, 'Perawat', 10),
(15, 'Sopir', 40),
(16, 'Pengemudi Becak', 7),
(17, 'Tenaga Pendidik', 32),
(18, 'Perangkat Desa', 20),
(19, 'Pengangguran', 130);

-- ---------------------------------------------------------------------------
-- berita
-- ---------------------------------------------------------------------------
delete from berita;
insert into berita (slug, judul, tanggal, kategori, ringkasan, konten, gambar_warna) values
(
  'musyawarah-perencanaan-pembangunan-desa',
  'Musyawarah Perencanaan Pembangunan Desa (Musrenbangdes) Digelar',
  '2025-01-20',
  'Pemerintahan',
  'Pemerintah Desa Waliwis bersama tokoh masyarakat dan perwakilan RT/RW menggelar Musrenbangdes untuk menyusun rencana pembangunan tahun berjalan.',
  $json$[
    "Pemerintah Desa Waliwis menggelar Musyawarah Perencanaan Pembangunan Desa (Musrenbangdes) yang dihadiri oleh perangkat desa, ketua RT/RW, tokoh masyarakat, dan perwakilan warga dari 4 Rukun Warga.",
    "Musrenbangdes menjadi forum utama untuk menjaring aspirasi masyarakat terkait prioritas pembangunan, baik dari sisi infrastruktur, ekonomi, pendidikan, maupun kesehatan, yang selanjutnya diusulkan ke dalam APBDes.",
    "Pembangunan Desa Waliwis bersumber dari APBD Kabupaten Tangerang, bantuan Provinsi, swadaya masyarakat, dan APBDes, sehingga partisipasi warga dalam musyawarah ini sangat menentukan arah pembangunan desa ke depan."
  ]$json$::jsonb,
  'from-emerald-600 to-teal-700'
),
(
  'posyandu-rutin-penimbangan-balita',
  'Kegiatan Posyandu Rutin: Penimbangan dan Pemberian Vitamin A',
  '2025-02-05',
  'Kesehatan',
  'Tujuh Posyandu di Desa Waliwis menggelar kegiatan rutin penimbangan balita, pemberian makanan tambahan, dan vitamin A bagi anak-anak.',
  $json$[
    "Sebanyak 7 unit Posyandu yang tersebar di wilayah Desa Waliwis melaksanakan kegiatan rutin bulanan meliputi penimbangan balita, pemeriksaan kesehatan ibu hamil, serta pemberian makanan tambahan (PMT).",
    "Kegiatan ini merupakan bagian dari program peningkatan gizi keluarga dan pencegahan stunting yang menjadi perhatian utama pemerintah desa bekerja sama dengan kader kesehatan dan bidan desa.",
    "Selain itu, Posyandu juga menjadi sarana edukasi kesehatan lingkungan bagi warga guna mendukung tumbuh kembang anak yang optimal."
  ]$json$::jsonb,
  'from-rose-500 to-orange-500'
),
(
  'panen-raya-padi-desa-waliwis',
  'Panen Raya Padi di Lahan Sawah Teknis Desa Waliwis',
  '2025-03-12',
  'Ekonomi',
  'Petani Desa Waliwis merayakan musim panen raya di area persawahan teknis seluas 100 Ha yang menjadi andalan hasil pertanian desa.',
  $json$[
    "Musim panen raya menjadi momen penting bagi warga Desa Waliwis yang mayoritas berprofesi sebagai petani dan buruh tani. Dari total 151 Ha lahan sawah, 100 Ha di antaranya merupakan sawah teknis dengan hasil panen yang stabil.",
    "Hasil panen tidak hanya memenuhi kebutuhan pangan warga, tetapi juga dipasarkan ke wilayah sekitar melalui para pedagang dan pengepul lokal.",
    "Pemerintah desa terus mendorong penguatan sektor pertanian sebagai salah satu potensi unggulan ekonomi desa."
  ]$json$::jsonb,
  'from-amber-500 to-yellow-600'
);

-- ---------------------------------------------------------------------------
-- agenda
-- ---------------------------------------------------------------------------
delete from agenda;
insert into agenda (urutan, judul, tanggal, waktu, lokasi, kategori, deskripsi, gambar_warna) values
(1, 'Gotong Royong Kebersihan Lingkungan', '2026-07-30', '07.00 WIB – selesai', 'Seluruh RW Desa Waliwis', 'Sosial', 'Kegiatan bersih-bersih lingkungan serentak di 4 RW, mencakup saluran air, jalan desa, dan fasilitas umum.', 'from-orange-500 to-red-600'),
(2, 'Posyandu Rutin Bulanan', '2026-08-05', '08.00 – 12.00 WIB', '7 Titik Posyandu Desa Waliwis', 'Kesehatan', 'Penimbangan balita, pemeriksaan ibu hamil, pemberian makanan tambahan (PMT), dan vitamin A.', 'from-rose-500 to-pink-600'),
(3, 'Musyawarah Perencanaan Pembangunan Desa', '2026-08-12', '09.00 WIB – selesai', 'Aula Balai Desa Waliwis', 'Pemerintahan', 'Forum musyawarah bersama RT/RW dan tokoh masyarakat untuk menyusun prioritas pembangunan desa (Musrenbangdes).', 'from-emerald-600 to-teal-700'),
(4, 'Peringatan HUT Kemerdekaan RI', '2026-08-17', '07.00 WIB – selesai', 'Lapangan Balai Desa Waliwis', 'Sosial', 'Upacara bendera dan rangkaian lomba tradisional untuk memeriahkan Hari Kemerdekaan Republik Indonesia.', 'from-red-500 to-rose-700'),
(5, 'Pelatihan UMKM & Kewirausahaan Warga', '2026-08-20', '09.00 – 15.00 WIB', 'Aula Balai Desa Waliwis', 'Ekonomi', 'Pelatihan pengelolaan usaha mikro bagi pedagang dan pelaku UMKM desa, bekerja sama dengan dinas terkait.', 'from-amber-500 to-yellow-600');

-- ---------------------------------------------------------------------------
-- galeri
-- ---------------------------------------------------------------------------
delete from galeri;
insert into galeri (urutan, judul, kategori, gambar_warna) values
(1, 'Balai Desa Waliwis', 'Pemerintahan', 'from-emerald-600 to-green-800'),
(2, 'Hamparan Sawah Desa Waliwis', 'Alam', 'from-lime-500 to-emerald-600'),
(3, 'Kegiatan Musyawarah Desa', 'Pemerintahan', 'from-teal-600 to-cyan-700'),
(4, 'Posyandu & Kesehatan Ibu Anak', 'Kesehatan', 'from-rose-500 to-pink-600'),
(5, 'Panen Raya Padi', 'Ekonomi', 'from-amber-500 to-yellow-600'),
(6, 'Kegiatan Belajar Mengajar', 'Pendidikan', 'from-blue-500 to-indigo-600'),
(7, 'Gotong Royong Warga', 'Sosial', 'from-orange-500 to-red-600'),
(8, 'Masjid Jami'' Desa Waliwis', 'Keagamaan', 'from-emerald-500 to-teal-600'),
(9, 'Pasar & UMKM Warga', 'Ekonomi', 'from-fuchsia-500 to-purple-600');
