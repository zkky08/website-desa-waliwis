import EditableTableForm from "@/components/admin/EditableTableForm";
import DataKBForm from "@/components/admin/DataKBForm";
import ProgramKesehatanForm from "@/components/admin/ProgramKesehatanForm";
import {
  getPotensiUnggulan,
  getFasilitasPendidikan,
  getFasilitasKesehatan,
  getFasilitasEkonomi,
  getFasilitasIbadah,
  getProgramKesehatan,
  getDataKB,
  DEFAULT_DATA_KB,
} from "@/lib/db/fasilitas";
import {
  savePotensiUnggulan,
  saveFasilitasPendidikan,
  saveFasilitasKesehatan,
  saveFasilitasEkonomi,
  saveFasilitasIbadah,
} from "@/lib/actions/fasilitas";

export default async function AdminPotensiPage() {
  const [potensiUnggulan, pendidikan, kesehatan, ekonomi, ibadah, programKesehatan, dataKB] =
    await Promise.all([
      getPotensiUnggulan(),
      getFasilitasPendidikan(),
      getFasilitasKesehatan(),
      getFasilitasEkonomi(),
      getFasilitasIbadah(),
      getProgramKesehatan(),
      getDataKB(),
    ]);

  return (
    <div className="space-y-12">
      <div>
        <h1 className="font-display text-2xl font-semibold text-primary-950">Potensi Desa</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Potensi ekonomi unggulan serta fasilitas pendidikan, kesehatan, dan keagamaan.
        </p>
      </div>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">Potensi Unggulan</h2>
        <div className="mt-4 max-w-2xl">
          <EditableTableForm
            action={savePotensiUnggulan}
            columns={[
              { key: "judul", label: "Judul" },
              { key: "deskripsi", label: "Deskripsi" },
            ]}
            initialRows={potensiUnggulan ?? []}
            emptyRow={{ judul: "", deskripsi: "" }}
          />
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">Fasilitas Pendidikan</h2>
        <div className="mt-4 max-w-2xl">
          <EditableTableForm
            action={saveFasilitasPendidikan}
            columns={[
              { key: "nama", label: "Jenjang" },
              { key: "sekolah", label: "Sekolah", type: "number" },
              { key: "murid", label: "Murid", type: "number" },
              { key: "guru", label: "Guru", type: "number" },
            ]}
            initialRows={pendidikan ?? []}
            emptyRow={{ nama: "", sekolah: 0, murid: 0, guru: 0 }}
          />
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">Fasilitas Kesehatan</h2>
        <div className="mt-4 max-w-2xl">
          <EditableTableForm
            action={saveFasilitasKesehatan}
            columns={[
              { key: "nama", label: "Nama" },
              { key: "jumlah", label: "Jumlah", type: "number" },
              { key: "satuan", label: "Satuan" },
            ]}
            initialRows={kesehatan ?? []}
            emptyRow={{ nama: "", jumlah: 0, satuan: "Unit" }}
          />
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">
          Program Kesehatan Berjalan
        </h2>
        <div className="mt-4">
          <ProgramKesehatanForm initial={programKesehatan ?? []} />
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">
          Keluarga Berencana (KB)
        </h2>
        <div className="mt-4">
          <DataKBForm initial={dataKB ?? DEFAULT_DATA_KB} />
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">
          Fasilitas Perekonomian
        </h2>
        <div className="mt-4 max-w-xl">
          <EditableTableForm
            action={saveFasilitasEkonomi}
            columns={[
              { key: "nama", label: "Nama" },
              { key: "jumlah", label: "Jumlah", type: "number" },
            ]}
            initialRows={ekonomi ?? []}
            emptyRow={{ nama: "", jumlah: 0 }}
          />
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">
          Fasilitas Keagamaan
        </h2>
        <div className="mt-4 max-w-xl">
          <EditableTableForm
            action={saveFasilitasIbadah}
            columns={[
              { key: "nama", label: "Nama" },
              { key: "jumlah", label: "Jumlah", type: "number" },
            ]}
            initialRows={ibadah ?? []}
            emptyRow={{ nama: "", jumlah: 0 }}
          />
        </div>
      </section>
    </div>
  );
}
