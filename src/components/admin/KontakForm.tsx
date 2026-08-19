"use client";

import { useActionState } from "react";
import { Field, TextInput, FormStatus, SubmitButton } from "./fields";
import { saveKontak } from "@/lib/actions/kontak";
import type { Kontak } from "@/lib/db/kontak";

export default function KontakForm({ initial }: { initial: Kontak }) {
  const [state, formAction] = useActionState(saveKontak, undefined);

  return (
    <form action={formAction} className="max-w-xl space-y-5">
      <Field label="Alamat Kantor Desa" htmlFor="alamat" error={state?.fieldErrors?.alamat}>
        <TextInput id="alamat" name="alamat" defaultValue={initial.alamat} required />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Telepon Kantor" htmlFor="telepon" error={state?.fieldErrors?.telepon}>
          <TextInput
            id="telepon"
            name="telepon"
            defaultValue={initial.telepon}
            placeholder="(021) 5590-1234"
            required
          />
        </Field>
        <Field label="Nomor WhatsApp" htmlFor="teleponWa" error={state?.fieldErrors?.teleponWa}>
          <TextInput
            id="teleponWa"
            name="teleponWa"
            defaultValue={initial.teleponWa}
            placeholder="6281234567890"
            required
          />
        </Field>
      </div>
      <Field label="Email" htmlFor="email" error={state?.fieldErrors?.email}>
        <TextInput id="email" name="email" type="email" defaultValue={initial.email} required />
      </Field>
      <Field label="Jam Layanan" htmlFor="jamLayanan" error={state?.fieldErrors?.jamLayanan}>
        <TextInput
          id="jamLayanan"
          name="jamLayanan"
          defaultValue={initial.jamLayanan}
          placeholder="Senin – Jumat, 08.00 – 15.00 WIB"
          required
        />
      </Field>

      <FormStatus state={state} />

      <SubmitButton>Simpan Perubahan</SubmitButton>
    </form>
  );
}
