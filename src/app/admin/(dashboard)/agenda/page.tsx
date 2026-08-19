import Link from "next/link";
import { Plus } from "lucide-react";
import { getAgenda } from "@/lib/db/agenda";
import { deleteAgenda } from "@/lib/actions/agenda";
import DeleteButton from "@/components/admin/DeleteButton";

export default async function AdminAgendaPage() {
  const agenda = await getAgenda();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-primary-950">Agenda</h1>
          <p className="mt-1 text-sm text-neutral-500">{agenda.length} agenda tersimpan.</p>
        </div>
        <Link
          href="/admin/agenda/baru"
          className="inline-flex items-center gap-2 rounded-full bg-primary-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-800"
        >
          <Plus className="h-4 w-4" />
          Tambah Agenda
        </Link>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-primary-100 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-primary-900 text-white">
              <tr>
                <th className="px-5 py-3 font-medium">Kegiatan</th>
                <th className="px-5 py-3 font-medium">Kategori</th>
                <th className="px-5 py-3 font-medium">Tanggal</th>
                <th className="px-5 py-3 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {agenda.map((a, i) => (
                <tr key={a.id} className={i % 2 === 0 ? "bg-white" : "bg-primary-50/40"}>
                  <td className="px-5 py-3 font-medium text-primary-950">{a.judul}</td>
                  <td className="px-5 py-3 text-neutral-600">{a.kategori}</td>
                  <td className="px-5 py-3 text-neutral-600">{a.tanggal}</td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-1.5">
                      <Link
                        href={`/admin/agenda/${a.id}`}
                        className="rounded-lg px-3 py-1.5 text-xs font-semibold text-primary-700 hover:bg-primary-50"
                      >
                        Edit
                      </Link>
                      <DeleteButton action={deleteAgenda} id={a.id} confirmText={`Hapus agenda "${a.judul}"?`} />
                    </div>
                  </td>
                </tr>
              ))}
              {agenda.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-5 py-8 text-center text-neutral-400">
                    Belum ada agenda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
