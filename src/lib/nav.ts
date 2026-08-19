// Dipakai Footer (daftar tautan datar) dan menu mobile.
export const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil Desa" },
  { href: "/pemerintahan", label: "Pemerintahan" },
  { href: "/data-desa", label: "Data Desa" },
  { href: "/potensi", label: "Potensi Desa" },
  { href: "/agenda", label: "Agenda" },
  { href: "/berita", label: "Berita" },
  { href: "/galeri", label: "Galeri" },
  { href: "/kontak", label: "Kontak" },
];

// Dipakai navbar desktop: 4 halaman profil/data desa dikelompokkan jadi satu
// dropdown "Tentang Desa" supaya baris navigasi tidak terlalu padat. Kontak
// sengaja tidak diulang di sini karena sudah ada tombol "Hubungi Kami".
export type DesktopNavItem =
  | { href: string; label: string; children?: undefined }
  | { label: string; href?: undefined; children: { href: string; label: string }[] };

export const desktopNavGroups: DesktopNavItem[] = [
  { href: "/", label: "Beranda" },
  {
    label: "Tentang Desa",
    children: [
      { href: "/profil", label: "Profil Desa" },
      { href: "/pemerintahan", label: "Pemerintahan" },
      { href: "/data-desa", label: "Data Desa" },
      { href: "/potensi", label: "Potensi Desa" },
    ],
  },
  { href: "/agenda", label: "Agenda" },
  { href: "/berita", label: "Berita" },
  { href: "/galeri", label: "Galeri" },
];
