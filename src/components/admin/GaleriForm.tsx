"use client";

import { useActionState } from "react";
import { Field, TextInput, Select, SubmitButton, GRADIENT_PRESETS } from "./fields";
import ImageUploadField from "./ImageUploadField";
import type { GaleriFormState } from "@/lib/actions/galeri";
import type { FotoGaleri } from "@/lib/db/galeri";

export default function GaleriForm({
  action,
  initial,
}: {
  action: (state: GaleriFormState, formData: FormData) => Promise<GaleriFormState>;
  initial?: FotoGaleri;
}) {
  const [state, formAction] = useActionState(action, undefined);

  return (
    <form action={formAction} className="max-w-xl space-y-5">
      <Field label="Judul Foto" htmlFor="judul" error={state?.fieldErrors?.judul}>
        <TextInput id="judul" name="judul" defaultValue={initial?.judul} required />
      </Field>
      <Field label="Kategori" htmlFor="kategori" error={state?.fieldErrors?.kategori}>
        <TextInput
          id="kategori"
          name="kategori"
          defaultValue={initial?.kategori}
          placeholder="Pemerintahan, Alam, Sosial, dst."
          required
        />
      </Field>
      <Field label="Foto" htmlFor="gambar">
        <ImageUploadField
          name="gambar"
          currentUrl={initial?.gambarUrl}
          gradientFallback={initial?.gambarWarna ?? GRADIENT_PRESETS[0].value}
        />
      </Field>
      <Field label="Warna Placeholder (dipakai kalau belum ada foto)" htmlFor="gambarWarna">
        <Select id="gambarWarna" name="gambarWarna" defaultValue={initial?.gambarWarna ?? GRADIENT_PRESETS[0].value}>
          {GRADIENT_PRESETS.map((g) => (
            <option key={g.value} value={g.value}>
              {g.label}
            </option>
          ))}
        </Select>
      </Field>

      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}

      <SubmitButton>{initial ? "Simpan Perubahan" : "Tambah Foto"}</SubmitButton>
    </form>
  );
}
