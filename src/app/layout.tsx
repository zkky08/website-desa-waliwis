import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: {
    default: "Desa Waliwis — Kecamatan Mekar Baru, Kabupaten Tangerang",
    template: "%s — Desa Waliwis",
  },
  description:
    "Situs resmi Desa Waliwis, Kecamatan Mekar Baru, Kabupaten Tangerang, Provinsi Banten. Informasi profil, pemerintahan, data kependudukan, potensi, dan berita desa.",
  keywords: [
    "Desa Waliwis",
    "Mekar Baru",
    "Kabupaten Tangerang",
    "Banten",
    "website desa",
    "profil desa",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${fraunces.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">{children}</body>
    </html>
  );
}
