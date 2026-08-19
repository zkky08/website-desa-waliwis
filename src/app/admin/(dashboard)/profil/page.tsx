import IdentitasForm from "@/components/admin/IdentitasForm";
import VisiMisiForm from "@/components/admin/VisiMisiForm";
import SejarahForm from "@/components/admin/SejarahForm";
import GeografisForm from "@/components/admin/GeografisForm";
import {
  getIdentitas,
  getVisiMisi,
  getSejarah,
  getGeografis,
  DEFAULT_IDENTITAS,
  DEFAULT_VISI_MISI,
  DEFAULT_SEJARAH,
  DEFAULT_GEOGRAFIS,
} from "@/lib/db/profil";

export default async function AdminProfilPage() {
  const [identitas, visiMisi, sejarah, geografis] = await Promise.all([
    getIdentitas(),
    getVisiMisi(),
    getSejarah(),
    getGeografis(),
  ]);

  return (
    <div className="space-y-12">
      <div>
        <h1 className="font-display text-2xl font-semibold text-primary-950">Profil Desa</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Identitas, visi-misi, sejarah, dan kondisi geografis desa.
        </p>
      </div>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">Identitas Desa</h2>
        <div className="mt-4">
          <IdentitasForm initial={identitas ?? DEFAULT_IDENTITAS} />
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">Visi & Misi</h2>
        <div className="mt-4">
          <VisiMisiForm initial={visiMisi ?? DEFAULT_VISI_MISI} />
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">Sejarah</h2>
        <div className="mt-4">
          <SejarahForm initial={sejarah ?? DEFAULT_SEJARAH} />
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold text-primary-950">Geografis</h2>
        <div className="mt-4">
          <GeografisForm initial={geografis ?? DEFAULT_GEOGRAFIS} />
        </div>
      </section>
    </div>
  );
}
