"use client";

import { useActionState } from "react";
import { Field, TextInput, SubmitButton } from "./fields";
import ImageUploadField from "./ImageUploadField";
import type { KepalaDesaFormState } from "@/lib/actions/pemerintahan";
import type { KepalaDesa } from "@/lib/db/pemerintahan";

export default function KepalaDesaForm({
  action,
  initial,
}: {
  action: (state: KepalaDesaFormState, formData: FormData) => Promise<KepalaDesaFormState>;
  initial?: KepalaDesa;
}) {
  const [state, formAction] = useActionState(action, undefined);

  return (
    <form action={formAction} className="max-w-xl space-y-5">
      <Field label="Foto" htmlFor="gambar">
        <ImageUploadField
          name="gambar"
          currentUrl={initial?.fotoUrl}
          gradientFallback="from-primary-700 to-primary-900"
        />
      </Field>
      <div className="grid gap-5 sm:grid-cols-[100px_1fr]">
        <Field label="No" htmlFor="no" error={state?.fieldErrors?.no}>
          <TextInput id="no" name="no" type="number" min={1} defaultValue={initial?.no} required />
        </Field>
        <Field label="Periode" htmlFor="periode" error={state?.fieldErrors?.periode}>
          <TextInput
            id="periode"
            name="periode"
            defaultValue={initial?.periode}
            placeholder="1934 - 1942"
            required
          />
        </Field>
      </div>
      <Field label="Nama" htmlFor="nama" error={state?.fieldErrors?.nama}>
        <TextInput id="nama" name="nama" defaultValue={initial?.nama} required />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Jabatan" htmlFor="jabatan" error={state?.fieldErrors?.jabatan}>
          <TextInput
            id="jabatan"
            name="jabatan"
            defaultValue={initial?.jabatan}
            placeholder="Kepala Desa, Cutak, PJS, dst."
            required
          />
        </Field>
        <Field label="Keterangan" htmlFor="keterangan">
          <TextInput id="keterangan" name="keterangan" defaultValue={initial?.keterangan} placeholder="Definitif, dst." />
        </Field>
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-primary-200 bg-primary-50/60 px-4 py-3.5">
        <input
          type="checkbox"
          name="sedangMenjabat"
          defaultChecked={initial?.sedangMenjabat}
          className="mt-0.5 h-4 w-4 rounded border-primary-300 text-primary-700 focus:ring-primary-500"
        />
        <span>
          <span className="block text-sm font-semibold text-primary-950">Sedang Menjabat Saat Ini</span>
          <span className="block text-xs text-neutral-500">
            Aktifkan untuk menampilkan orang ini sebagai Kepala Desa aktif di halaman depan
            Pemerintahan, lengkap dengan fotonya. Hanya boleh satu orang yang aktif — menandai yang
            ini otomatis menonaktifkan yang lain.
          </span>
        </span>
      </label>

      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}

      <SubmitButton>{initial ? "Simpan Perubahan" : "Tambah Data"}</SubmitButton>
    </form>
  );
}
