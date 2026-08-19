"use client";

import { useActionState } from "react";
import { Field, TextInput, TextArea, FormStatus, SubmitButton } from "./fields";
import { saveStrukturOrganisasi } from "@/lib/actions/pemerintahan";
import type { StrukturOrganisasi } from "@/lib/db/pemerintahan";

export default function StrukturOrganisasiForm({ initial }: { initial: StrukturOrganisasi }) {
  const [state, formAction] = useActionState(saveStrukturOrganisasi, undefined);

  const toLine = (j: { nama: string; pejabat?: string }) =>
    j.pejabat ? `${j.nama} | ${j.pejabat}` : j.nama;
  const jabatanKasi = initial.jabatan
    .filter((j) => j.level === 1)
    .map(toLine)
    .join("\n");
  const jabatanKaur = initial.jabatan
    .filter((j) => j.level === 2)
    .map(toLine)
    .join("\n");

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <Field label="Dasar Hukum" htmlFor="dasarHukum" error={state?.fieldErrors?.dasarHukum}>
        <TextInput
          id="dasarHukum"
          name="dasarHukum"
          defaultValue={initial.dasarHukum}
          placeholder="Surat Keputusan Bupati No. ... Tahun ..."
          required
        />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Jumlah RW" htmlFor="rw">
          <TextInput id="rw" name="rw" type="number" min={0} defaultValue={initial.wilayah.rw} required />
        </Field>
        <Field label="Jumlah RT" htmlFor="rt">
          <TextInput id="rt" name="rt" type="number" min={0} defaultValue={initial.wilayah.rt} required />
        </Field>
      </div>
      <Field
        label="Jabatan Langsung di Bawah Kepala Desa (satu per baris, format: Jabatan | Nama Pejabat)"
        htmlFor="jabatanKasi"
        error={state?.fieldErrors?.jabatanKasi}
      >
        <TextArea
          id="jabatanKasi"
          name="jabatanKasi"
          rows={4}
          defaultValue={jabatanKasi}
          placeholder={
            "Sekretaris Desa | Nama Sekdes\nKasi Pemerintahan | Nama Kasi\nKasi Pelayanan\nKasi Kesejahteraan"
          }
          required
        />
        <p className="mt-1.5 text-xs text-neutral-400">
          Nama pejabat opsional — kalau belum ada, cukup tulis nama jabatannya saja tanpa tanda | .
        </p>
      </Field>
      <Field
        label="Jabatan Kaur (di bawah Sekretaris Desa, satu per baris, format: Jabatan | Nama Pejabat)"
        htmlFor="jabatanKaur"
        error={state?.fieldErrors?.jabatanKaur}
      >
        <TextArea
          id="jabatanKaur"
          name="jabatanKaur"
          rows={3}
          defaultValue={jabatanKaur}
          placeholder={"Kaur Keuangan | Nama Kaur\nKaur Perencanaan\nKaur Tata Usaha dan Umum"}
          required
        />
      </Field>

      <FormStatus state={state} />

      <SubmitButton>Simpan Perubahan</SubmitButton>
    </form>
  );
}
