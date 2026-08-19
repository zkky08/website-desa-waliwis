// Indeks pencarian statis untuk halaman & bagian utama situs.
// Tambahkan entri baru di sini agar ikut muncul di pencarian cepat (Ctrl/Cmd+K).

export type SearchEntry = {
  title: string;
  description: string;
  href: string;
  keywords?: string[];
  group: string;
};

export const staticSearchIndex: SearchEntry[] = [
  { title: "Beranda", description: "Halaman utama situs Desa Waliwis", href: "/", group: "Halaman" },
  {
    title: "Sejarah Desa",
    description: "Asal-usul nama Waliwis dan sejarah kepemimpinan",
    href: "/profil#sejarah",
    keywords: ["belibis", "cutak", "arya winangun"],
    group: "Profil Desa",
  },
  {
    title: "Visi & Misi",
    description: "Arah pembangunan Desa Waliwis",
    href: "/profil#visi-misi",
    group: "Profil Desa",
  },
  {
    title: "Geografis & Batas Wilayah",
    description: "Letak, iklim, dan penggunaan lahan desa",
    href: "/profil#geografis",
    keywords: ["luas wilayah", "sawah", "batas desa"],
    group: "Profil Desa",
  },
  {
    title: "Struktur Organisasi Pemerintahan",
    description: "Susunan perangkat Desa Waliwis",
    href: "/pemerintahan",
    keywords: ["kepala desa", "sekretaris desa", "kaur", "kasi"],
    group: "Pemerintahan",
  },
  {
    title: "Daftar Kepala Desa",
    description: "Riwayat kepemimpinan sejak tahun 1934",
    href: "/pemerintahan",
    keywords: ["arya wiguna", "syaderi", "sejarah kepala desa"],
    group: "Pemerintahan",
  },
  {
    title: "Data Kependudukan",
    description: "Statistik penduduk per RW, RT, usia, dan pendidikan",
    href: "/data-desa",
    keywords: ["jumlah penduduk", "kepala keluarga", "demografi"],
    group: "Data Desa",
  },
  {
    title: "Potensi Ekonomi Desa",
    description: "Sektor unggulan dan fasilitas perdagangan",
    href: "/potensi",
    keywords: ["pertanian", "umkm", "pasar", "pendidikan", "kesehatan"],
    group: "Potensi Desa",
  },
  {
    title: "Agenda Kegiatan",
    description: "Jadwal kegiatan desa yang akan datang",
    href: "/agenda",
    keywords: ["musrenbangdes", "posyandu", "gotong royong"],
    group: "Agenda",
  },
  { title: "Berita & Kegiatan", description: "Kabar terbaru dari Desa Waliwis", href: "/berita", group: "Berita" },
  { title: "Galeri Foto", description: "Dokumentasi kegiatan dan suasana desa", href: "/galeri", group: "Galeri" },
  {
    title: "Kontak Kantor Desa",
    description: "Alamat, telepon, WhatsApp, dan formulir pesan",
    href: "/kontak",
    keywords: ["alamat", "whatsapp", "email", "peta"],
    group: "Kontak",
  },
];
