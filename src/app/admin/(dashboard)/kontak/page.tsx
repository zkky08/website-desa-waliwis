import KontakForm from "@/components/admin/KontakForm";
import { getKontak, DEFAULT_KONTAK } from "@/lib/db/kontak";

export default async function AdminKontakPage() {
  const kontak = (await getKontak()) ?? DEFAULT_KONTAK;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-primary-950">Kontak</h1>
      <p className="mt-1 text-sm text-neutral-500">
        Dipakai di footer, halaman Kontak, dan tombol WhatsApp mengambang di seluruh situs.
      </p>
      <div className="mt-6">
        <KontakForm initial={kontak} />
      </div>
    </div>
  );
}
