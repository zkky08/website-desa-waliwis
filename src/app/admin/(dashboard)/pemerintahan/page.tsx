import Link from "next/link";
import { Plus } from "lucide-react";
import StrukturOrganisasiForm from "@/components/admin/StrukturOrganisasiForm";
import SumberPembangunanForm from "@/components/admin/SumberPembangunanForm";
import DeleteButton from "@/components/admin/DeleteButton";
import {
  getStrukturOrganisasi,
  getSumberPembangunan,
  getRiwayatKepalaDesa,
  DEFAULT_STRUKTUR_ORGANISASI,
} from "@/lib/db/pemerintahan";
import { deleteKepalaDesa } from "@/lib/actions/pemerintahan";

export default async function AdminPemerintahanPage() {
  const [struktur, sumber, riwayat] = await Promise.all([
    getStrukturOrganisasi(),
    getSumberPembangunan(),
    getRiwayatKepalaDesa(),
  ]);

  return (
    <div className="space-y-12">
      <div>
        <h1 className="font-display text-2xl font-semibold text-primary-950">Pemerintahan</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Struktur organisasi, sumber pembangunan, dan riwayat kepala desa.
        </p>
      </div>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">Struktur Organisasi</h2>
        <div className="mt-4">
          <StrukturOrganisasiForm initial={struktur ?? DEFAULT_STRUKTUR_ORGANISASI} />
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">Sumber Pembangunan</h2>
        <div className="mt-4">
          <SumberPembangunanForm initial={sumber ?? []} />
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-primary-950">
            Riwayat Kepala Desa
          </h2>
          <Link
            href="/admin/pemerintahan/kepala-desa/baru"
            className="inline-flex items-center gap-2 rounded-full bg-primary-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-800"
          >
            <Plus className="h-4 w-4" />
            Tambah Data
          </Link>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-primary-100 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-primary-900 text-white">
                <tr>
                  <th className="px-5 py-3 font-medium">Foto</th>
                  <th className="px-5 py-3 font-medium">No</th>
                  <th className="px-5 py-3 font-medium">Periode</th>
                  <th className="px-5 py-3 font-medium">Nama</th>
                  <th className="px-5 py-3 font-medium">Jabatan</th>
                  <th className="px-5 py-3 font-medium text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {riwayat.map((k, i) => (
                  <tr key={k.id} className={i % 2 === 0 ? "bg-white" : "bg-primary-50/40"}>
                    <td className="px-5 py-3">
                      <div className="h-10 w-10 overflow-hidden rounded-full bg-gradient-to-br from-primary-700 to-primary-900">
                        {k.fotoUrl && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={k.fotoUrl} alt="" className="h-full w-full object-cover" />
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-3 text-neutral-500">{k.no}</td>
                    <td className="px-5 py-3 font-medium text-primary-900">{k.periode}</td>
                    <td className="px-5 py-3 text-neutral-700">
                      <span className="flex items-center gap-2">
                        {k.nama}
                        {k.sedangMenjabat && (
                          <span className="rounded-full bg-accent-500/15 px-2 py-0.5 text-[11px] font-semibold text-accent-700">
                            Menjabat
                          </span>
                        )}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-neutral-600">{k.jabatan}</td>
                    <td className="px-5 py-3">
                      <div className="flex justify-end gap-1.5">
                        <Link
                          href={`/admin/pemerintahan/kepala-desa/${k.id}`}
                          className="rounded-lg px-3 py-1.5 text-xs font-semibold text-primary-700 hover:bg-primary-50"
                        >
                          Edit
                        </Link>
                        <DeleteButton
                          action={deleteKepalaDesa}
                          id={k.id}
                          confirmText={`Hapus data "${k.nama}"?`}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
                {riwayat.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-8 text-center text-neutral-400">
                      Belum ada data.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
