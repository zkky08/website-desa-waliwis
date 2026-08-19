"use client";

import { useActionState } from "react";
import { Field, TextInput, FormStatus, SubmitButton } from "./fields";
import { saveRingkasanPenduduk } from "@/lib/actions/demografi";
import type { PendudukRingkasan } from "@/lib/db/demografi";

export default function RingkasanPendudukForm({ initial }: { initial: PendudukRingkasan }) {
  const [state, formAction] = useActionState(saveRingkasanPenduduk, undefined);

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Field label="Total Penduduk" htmlFor="total">
          <TextInput id="total" name="total" type="number" min={0} defaultValue={initial.total} required />
        </Field>
        <Field label="Laki-laki" htmlFor="lakiLaki">
          <TextInput id="lakiLaki" name="lakiLaki" type="number" min={0} defaultValue={initial.lakiLaki} required />
        </Field>
        <Field label="Perempuan" htmlFor="perempuan">
          <TextInput id="perempuan" name="perempuan" type="number" min={0} defaultValue={initial.perempuan} required />
        </Field>
        <Field label="Jumlah KK" htmlFor="jumlahKK">
          <TextInput id="jumlahKK" name="jumlahKK" type="number" min={0} defaultValue={initial.jumlahKK} required />
        </Field>
        <Field label="Rumah Permanen" htmlFor="rumahPermanen">
          <TextInput
            id="rumahPermanen"
            name="rumahPermanen"
            type="number"
            min={0}
            defaultValue={initial.rumahPermanen}
            required
          />
        </Field>
      </div>

      <FormStatus state={state} />

      <SubmitButton>Simpan Perubahan</SubmitButton>
    </form>
  );
}
