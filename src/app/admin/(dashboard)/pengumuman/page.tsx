import PengumumanForm from "@/components/admin/PengumumanForm";
import { getPengumuman, DEFAULT_PENGUMUMAN } from "@/lib/db/pengumuman";
import { safe } from "@/lib/safe";

export default async function AdminPengumumanPage() {
  const pengumuman = (await safe(() => getPengumuman(), null)) ?? DEFAULT_PENGUMUMAN;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-primary-950">Pengumuman</h1>
      <p className="mt-1 text-sm text-neutral-500">
        Pita informasi singkat yang tampil di paling atas semua halaman publik — untuk info
        mendadak seperti libur kantor atau perubahan jadwal layanan.
      </p>
      <div className="mt-6">
        <PengumumanForm initial={pengumuman} />
      </div>
    </div>
  );
}
