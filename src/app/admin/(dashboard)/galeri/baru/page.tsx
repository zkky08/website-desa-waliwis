import GaleriForm from "@/components/admin/GaleriForm";
import { createGaleri } from "@/lib/actions/galeri";

export default function AdminGaleriBaruPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-primary-950">Tambah Foto</h1>
      <div className="mt-6">
        <GaleriForm action={createGaleri} />
      </div>
    </div>
  );
}
