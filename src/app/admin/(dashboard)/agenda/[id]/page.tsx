import { notFound } from "next/navigation";
import AgendaForm from "@/components/admin/AgendaForm";
import { getAgendaById } from "@/lib/db/agenda";
import { updateAgenda } from "@/lib/actions/agenda";

export default async function AdminAgendaEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const agenda = await getAgendaById(id);
  if (!agenda) notFound();

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-primary-950">Edit Agenda</h1>
      <div className="mt-6">
        <AgendaForm action={updateAgenda.bind(null, id)} initial={agenda} />
      </div>
    </div>
  );
}
