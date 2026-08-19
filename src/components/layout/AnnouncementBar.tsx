import Link from "next/link";
import { Megaphone } from "lucide-react";
import type { Pengumuman } from "@/lib/db/pengumuman";

export default function AnnouncementBar({ pengumuman }: { pengumuman: Pengumuman }) {
  if (!pengumuman.aktif || !pengumuman.pesan) return null;

  return (
    <div className="relative z-50 bg-accent-500 text-white">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-5 py-2 text-center text-xs font-medium sm:text-sm">
        <span className="flex items-center gap-2">
          <Megaphone className="h-3.5 w-3.5 flex-none" />
          {pengumuman.pesan}
        </span>
        {pengumuman.link && pengumuman.labelLink && (
          <Link href={pengumuman.link} className="font-semibold underline underline-offset-2 hover:text-white/80">
            {pengumuman.labelLink}
          </Link>
        )}
      </div>
    </div>
  );
}
