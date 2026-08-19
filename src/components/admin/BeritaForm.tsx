"use client";

import { useActionState } from "react";
import { Field, TextInput, TextArea, Select, SubmitButton, GRADIENT_PRESETS } from "./fields";
import ImageUploadField from "./ImageUploadField";
import type { BeritaFormState } from "@/lib/actions/berita";
import type { Berita } from "@/lib/db/berita";

export default function BeritaForm({
  action,
  initial,
}: {
  action: (state: BeritaFormState, formData: FormData) => Promise<BeritaFormState>;
  initial?: Berita;
}) {
  const [state, formAction] = useActionState(action, undefined);

  return (
    <form action={formAction} className="max-w-3xl space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Judul" htmlFor="judul" error={state?.fieldErrors?.judul}>
          <TextInput id="judul" name="judul" defaultValue={initial?.judul} required />
        </Field>
        <Field label="Slug (untuk URL)" htmlFor="slug" error={state?.fieldErrors?.slug}>
          <TextInput
            id="slug"
            name="slug"
            defaultValue={initial?.slug}
            placeholder="contoh-judul-berita"
            required
          />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Tanggal" htmlFor="tanggal" error={state?.fieldErrors?.tanggal}>
          <TextInput id="tanggal" name="tanggal" type="date" defaultValue={initial?.tanggal} required />
        </Field>
        <Field label="Kategori" htmlFor="kategori" error={state?.fieldErrors?.kategori}>
          <TextInput
            id="kategori"
            name="kategori"
            defaultValue={initial?.kategori}
            placeholder="Pemerintahan, Kesehatan, dst."
            required
          />
        </Field>
      </div>
      <Field label="Ringkasan" htmlFor="ringkasan" error={state?.fieldErrors?.ringkasan}>
        <TextArea id="ringkasan" name="ringkasan" rows={2} defaultValue={initial?.ringkasan} required />
      </Field>
      <Field
        label="Konten (pisahkan tiap paragraf dengan baris kosong)"
        htmlFor="konten"
        error={state?.fieldErrors?.konten}
      >
        <TextArea
          id="konten"
          name="konten"
          rows={8}
          defaultValue={initial?.konten.join("\n\n")}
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

      <SubmitButton>{initial ? "Simpan Perubahan" : "Tambah Berita"}</SubmitButton>
    </form>
  );
}
