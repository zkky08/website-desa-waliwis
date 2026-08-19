import Link from "next/link";
import { Plus, ImageIcon } from "lucide-react";
import clsx from "clsx";
import { getGaleri } from "@/lib/db/galeri";
import { deleteGaleri } from "@/lib/actions/galeri";
import DeleteButton from "@/components/admin/DeleteButton";

export default async function AdminGaleriPage() {
  const galeri = await getGaleri();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-primary-950">Galeri</h1>
          <p className="mt-1 text-sm text-neutral-500">{galeri.length} foto tersimpan.</p>
        </div>
        <Link
          href="/admin/galeri/baru"
          className="inline-flex items-center gap-2 rounded-full bg-primary-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-800"
        >
          <Plus className="h-4 w-4" />
          Tambah Foto
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {galeri.map((f) => (
          <div key={f.id} className="overflow-hidden rounded-2xl border border-primary-100 bg-white">
            <div
              className={clsx(
                "relative flex h-32 items-center justify-center bg-gradient-to-br text-white/70",
                !f.gambarUrl && f.gambarWarna
              )}
            >
              {f.gambarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={f.gambarUrl} alt="" className="h-full w-full object-cover" />
              ) : (
                <ImageIcon className="h-7 w-7" />
              )}
            </div>
            <div className="p-3">
              <p className="truncate text-sm font-medium text-primary-950">{f.judul}</p>
              <p className="text-xs text-neutral-500">{f.kategori}</p>
              <div className="mt-2 flex items-center justify-between">
                <Link
                  href={`/admin/galeri/${f.id}`}
                  className="rounded-lg px-2.5 py-1 text-xs font-semibold text-primary-700 hover:bg-primary-50"
                >
                  Edit
                </Link>
                <DeleteButton action={deleteGaleri} id={f.id} confirmText={`Hapus foto "${f.judul}"?`} />
              </div>
            </div>
          </div>
        ))}
        {galeri.length === 0 && (
          <p className="col-span-full rounded-2xl border border-dashed border-primary-200 bg-primary-50/40 px-6 py-10 text-center text-sm text-neutral-500">
            Belum ada foto.
          </p>
        )}
      </div>
    </div>
  );
}
