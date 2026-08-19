import { notFound } from "next/navigation";
import GaleriForm from "@/components/admin/GaleriForm";
import { getGaleriById } from "@/lib/db/galeri";
import { updateGaleri } from "@/lib/actions/galeri";

export default async function AdminGaleriEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const foto = await getGaleriById(id);
  if (!foto) notFound();

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-primary-950">Edit Foto</h1>
      <div className="mt-6">
        <GaleriForm action={updateGaleri.bind(null, id)} initial={foto} />
      </div>
    </div>
  );
}
