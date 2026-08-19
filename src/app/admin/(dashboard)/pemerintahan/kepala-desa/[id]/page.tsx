import { notFound } from "next/navigation";
import KepalaDesaForm from "@/components/admin/KepalaDesaForm";
import { getKepalaDesaById } from "@/lib/db/pemerintahan";
import { updateKepalaDesa } from "@/lib/actions/pemerintahan";

export default async function AdminKepalaDesaEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await getKepalaDesaById(id);
  if (!data) notFound();

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-primary-950">Edit Kepala Desa</h1>
      <div className="mt-6">
        <KepalaDesaForm action={updateKepalaDesa.bind(null, id)} initial={data} />
      </div>
    </div>
  );
}
