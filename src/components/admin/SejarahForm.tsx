"use client";

import { useActionState } from "react";
import { Field, TextArea, FormStatus, SubmitButton } from "./fields";
import { saveSejarah } from "@/lib/actions/profil";
import type { Sejarah } from "@/lib/db/profil";

export default function SejarahForm({ initial }: { initial: Sejarah }) {
  const [state, formAction] = useActionState(saveSejarah, undefined);

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <Field label="Ringkasan Singkat" htmlFor="ringkasan">
        <TextArea id="ringkasan" name="ringkasan" rows={2} defaultValue={initial.ringkasan} required />
      </Field>
      <Field label="Asal-usul Nama" htmlFor="asalNama">
        <TextArea id="asalNama" name="asalNama" rows={2} defaultValue={initial.asalNama} required />
      </Field>
      <Field
        label="Narasi Sejarah Lengkap (pisahkan tiap paragraf dengan baris kosong)"
        htmlFor="narasi"
      >
        <TextArea id="narasi" name="narasi" rows={10} defaultValue={initial.narasi.join("\n\n")} required />
      </Field>

      <FormStatus state={state} />

      <SubmitButton>Simpan Perubahan</SubmitButton>
    </form>
  );
}
