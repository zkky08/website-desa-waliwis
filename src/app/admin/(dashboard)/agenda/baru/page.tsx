import AgendaForm from "@/components/admin/AgendaForm";
import { createAgenda } from "@/lib/actions/agenda";

export default function AdminAgendaBaruPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-primary-950">Tambah Agenda</h1>
      <div className="mt-6">
        <AgendaForm action={createAgenda} />
      </div>
    </div>
  );
}
