import {
  LayoutDashboard,
  BookOpen,
  Landmark,
  BarChart3,
  Wheat,
  CalendarClock,
  Newspaper,
  Images,
  Phone,
  Megaphone,
  type LucideIcon,
} from "lucide-react";

export type AdminNavLink = { href: string; label: string; icon: LucideIcon };

export const adminNavLinks: AdminNavLink[] = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/profil", label: "Profil Desa", icon: BookOpen },
  { href: "/admin/pemerintahan", label: "Pemerintahan", icon: Landmark },
  { href: "/admin/data-desa", label: "Data Desa", icon: BarChart3 },
  { href: "/admin/potensi", label: "Potensi Desa", icon: Wheat },
  { href: "/admin/agenda", label: "Agenda", icon: CalendarClock },
  { href: "/admin/berita", label: "Berita", icon: Newspaper },
  { href: "/admin/galeri", label: "Galeri", icon: Images },
  { href: "/admin/pengumuman", label: "Pengumuman", icon: Megaphone },
  { href: "/admin/kontak", label: "Kontak", icon: Phone },
];
