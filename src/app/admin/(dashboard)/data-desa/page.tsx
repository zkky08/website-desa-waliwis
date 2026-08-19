import RingkasanPendudukForm from "@/components/admin/RingkasanPendudukForm";
import SosialPolitikForm from "@/components/admin/SosialPolitikForm";
import EditableTableForm from "@/components/admin/EditableTableForm";
import {
  getPendudukRingkasan,
  getAgama,
  getSosialPolitik,
  getPendudukPerRW,
  getPendudukPerRT,
  getPendudukPerUsia,
  getPendidikanPenduduk,
  getMataPencaharian,
  DEFAULT_PENDUDUK,
  DEFAULT_SOSIAL_POLITIK,
} from "@/lib/db/demografi";
import {
  saveAgama,
  saveDemografiRw,
  saveDemografiRt,
  saveDemografiUsia,
  saveDemografiPendidikan,
  saveDemografiPekerjaan,
} from "@/lib/actions/demografi";

export default async function AdminDataDesaPage() {
  const [ringkasan, agama, sosialPolitik, rw, rt, usia, pendidikan, pekerjaan] = await Promise.all([
    getPendudukRingkasan(),
    getAgama(),
    getSosialPolitik(),
    getPendudukPerRW(),
    getPendudukPerRT(),
    getPendudukPerUsia(),
    getPendidikanPenduduk(),
    getMataPencaharian(),
  ]);

  return (
    <div className="space-y-12">
      <div>
        <h1 className="font-display text-2xl font-semibold text-primary-950">Data Desa</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Statistik kependudukan yang ditampilkan di halaman Data Desa.
        </p>
      </div>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">Ringkasan Penduduk</h2>
        <div className="mt-4">
          <RingkasanPendudukForm initial={ringkasan ?? DEFAULT_PENDUDUK} />
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">Penduduk per RW</h2>
        <div className="mt-4 max-w-xl">
          <EditableTableForm
            action={saveDemografiRw}
            columns={[
              { key: "rw", label: "RW" },
              { key: "lakiLaki", label: "Laki-laki", type: "number" },
              { key: "perempuan", label: "Perempuan", type: "number" },
            ]}
            initialRows={rw}
            emptyRow={{ rw: "", lakiLaki: 0, perempuan: 0 }}
          />
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">Penduduk per RT</h2>
        <div className="mt-4 max-w-2xl">
          <EditableTableForm
            action={saveDemografiRt}
            columns={[
              { key: "rt", label: "RT" },
              { key: "lakiLaki", label: "Laki-laki", type: "number" },
              { key: "perempuan", label: "Perempuan", type: "number" },
              { key: "kk", label: "KK", type: "number" },
            ]}
            initialRows={rt}
            emptyRow={{ rt: "", lakiLaki: 0, perempuan: 0, kk: 0 }}
          />
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">
          Penduduk per Kelompok Umur
        </h2>
        <div className="mt-4 max-w-xl">
          <EditableTableForm
            action={saveDemografiUsia}
            columns={[
              { key: "kelompok", label: "Kelompok Umur" },
              { key: "jumlah", label: "Jumlah", type: "number" },
            ]}
            initialRows={usia}
            emptyRow={{ kelompok: "", jumlah: 0 }}
          />
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">Tingkat Pendidikan</h2>
        <div className="mt-4 max-w-xl">
          <EditableTableForm
            action={saveDemografiPendidikan}
            columns={[
              { key: "kategori", label: "Kategori" },
              { key: "jumlah", label: "Jumlah", type: "number" },
            ]}
            initialRows={pendidikan}
            emptyRow={{ kategori: "", jumlah: 0 }}
          />
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">Mata Pencaharian</h2>
        <div className="mt-4 max-w-xl">
          <EditableTableForm
            action={saveDemografiPekerjaan}
            columns={[
              { key: "jenis", label: "Jenis Pekerjaan" },
              { key: "jumlah", label: "Jumlah", type: "number" },
            ]}
            initialRows={pekerjaan}
            emptyRow={{ jenis: "", jumlah: 0 }}
          />
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">Kehidupan Beragama</h2>
        <div className="mt-4 max-w-xl">
          <EditableTableForm
            action={saveAgama}
            columns={[
              { key: "agama", label: "Agama" },
              { key: "jumlah", label: "Jumlah", type: "number" },
            ]}
            initialRows={agama ?? []}
            emptyRow={{ agama: "", jumlah: 0 }}
          />
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">Data Sosial Politik</h2>
        <div className="mt-4">
          <SosialPolitikForm initial={sosialPolitik ?? DEFAULT_SOSIAL_POLITIK} />
        </div>
      </section>
    </div>
  );
}
