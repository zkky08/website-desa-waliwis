"use client";

import { useActionState } from "react";
import { Field, TextInput, TextArea, Select, SubmitButton, GRADIENT_PRESETS } from "./fields";
import type { AgendaFormState } from "@/lib/actions/agenda";
import type { Agenda } from "@/lib/db/agenda";

export default function AgendaForm({
  action,
  initial,
}: {
  action: (state: AgendaFormState, formData: FormData) => Promise<AgendaFormState>;
  initial?: Agenda;
}) {
  const [state, formAction] = useActionState(action, undefined);

  return (
    <form action={formAction} className="max-w-3xl space-y-5">
      <Field label="Judul Kegiatan" htmlFor="judul" error={state?.fieldErrors?.judul}>
        <TextInput id="judul" name="judul" defaultValue={initial?.judul} required />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Tanggal" htmlFor="tanggal" error={state?.fieldErrors?.tanggal}>
          <TextInput id="tanggal" name="tanggal" type="date" defaultValue={initial?.tanggal} required />
        </Field>
        <Field label="Waktu" htmlFor="waktu" error={state?.fieldErrors?.waktu}>
          <TextInput
            id="waktu"
            name="waktu"
            defaultValue={initial?.waktu}
            placeholder="08.00 – 12.00 WIB"
            required
          />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Lokasi" htmlFor="lokasi" error={state?.fieldErrors?.lokasi}>
          <TextInput id="lokasi" name="lokasi" defaultValue={initial?.lokasi} required />
        </Field>
        <Field label="Kategori" htmlFor="kategori" error={state?.fieldErrors?.kategori}>
          <TextInput
            id="kategori"
            name="kategori"
            defaultValue={initial?.kategori}
            placeholder="Sosial, Kesehatan, dst."
            required
          />
        </Field>
      </div>
      <Field label="Deskripsi" htmlFor="deskripsi" error={state?.fieldErrors?.deskripsi}>
        <TextArea id="deskripsi" name="deskripsi" rows={4} defaultValue={initial?.deskripsi} required />
      </Field>
      <Field label="Warna Kartu" htmlFor="gambarWarna">
        <Select id="gambarWarna" name="gambarWarna" defaultValue={initial?.gambarWarna ?? GRADIENT_PRESETS[0].value}>
          {GRADIENT_PRESETS.map((g) => (
            <option key={g.value} value={g.value}>
              {g.label}
            </option>
          ))}
        </Select>
      </Field>

      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}

      <SubmitButton>{initial ? "Simpan Perubahan" : "Tambah Agenda"}</SubmitButton>
    </form>
  );
}
