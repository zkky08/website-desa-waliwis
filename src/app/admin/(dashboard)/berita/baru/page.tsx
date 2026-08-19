import BeritaForm from "@/components/admin/BeritaForm";
import { createBerita } from "@/lib/actions/berita";

export default function AdminBeritaBaruPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-primary-950">Tambah Berita</h1>
      <div className="mt-6">
        <BeritaForm action={createBerita} />
      </div>
    </div>
  );
}
