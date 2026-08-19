import type { MetadataRoute } from "next";
import { getBerita } from "@/lib/db/berita";
import { safe } from "@/lib/safe";

const STATIC_ROUTES = [
  { path: "", priority: 1 },
  { path: "/profil", priority: 0.8 },
  { path: "/pemerintahan", priority: 0.8 },
  { path: "/data-desa", priority: 0.8 },
  { path: "/potensi", priority: 0.8 },
  { path: "/agenda", priority: 0.7 },
  { path: "/berita", priority: 0.7 },
  { path: "/galeri", priority: 0.6 },
  { path: "/kontak", priority: 0.6 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.SITE_URL || "http://localhost:3000";
  const berita = await safe(() => getBerita(), []);

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map(({ path, priority }) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority,
  }));

  const beritaEntries: MetadataRoute.Sitemap = berita.map((b) => ({
    url: `${base}/berita/${b.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticEntries, ...beritaEntries];
}
