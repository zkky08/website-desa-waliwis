import { notFound } from "next/navigation";
import BeritaForm from "@/components/admin/BeritaForm";
import { getBeritaById } from "@/lib/db/berita";
import { updateBerita } from "@/lib/actions/berita";

export default async function AdminBeritaEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const berita = await getBeritaById(id);
  if (!berita) notFound();

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-primary-950">Edit Berita</h1>
      <div className="mt-6">
        <BeritaForm action={updateBerita.bind(null, id)} initial={berita} />
      </div>
    </div>
  );
}
