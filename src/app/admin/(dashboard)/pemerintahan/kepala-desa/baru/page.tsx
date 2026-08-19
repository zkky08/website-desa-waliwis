import KepalaDesaForm from "@/components/admin/KepalaDesaForm";
import { createKepalaDesa } from "@/lib/actions/pemerintahan";

export default function AdminKepalaDesaBaruPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-primary-950">Tambah Kepala Desa</h1>
      <div className="mt-6">
        <KepalaDesaForm action={createKepalaDesa} />
      </div>
    </div>
  );
}
