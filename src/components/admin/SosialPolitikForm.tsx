"use client";

import { useActionState } from "react";
import { Field, TextInput, FormStatus, SubmitButton } from "./fields";
import { saveSosialPolitik } from "@/lib/actions/demografi";
import type { SosialPolitik } from "@/lib/db/demografi";

export default function SosialPolitikForm({ initial }: { initial: SosialPolitik }) {
  const [state, formAction] = useActionState(saveSosialPolitik, undefined);

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="Pemilih Pemula" htmlFor="pemilihPemula">
          <TextInput
            id="pemilihPemula"
            name="pemilihPemula"
            type="number"
            min={0}
            defaultValue={initial.pemilihPemula}
            required
          />
        </Field>
        <Field label="Pemilih Non-Pemula" htmlFor="pemilihNonPemula">
          <TextInput
            id="pemilihNonPemula"
            name="pemilihNonPemula"
            type="number"
            min={0}
            defaultValue={initial.pemilihNonPemula}
            required
          />
        </Field>
        <Field label="Total Hak Pilih" htmlFor="totalPemilih">
          <TextInput
            id="totalPemilih"
            name="totalPemilih"
            type="number"
            min={0}
            defaultValue={initial.totalPemilih}
            required
          />
        </Field>
      </div>

      <FormStatus state={state} />

      <SubmitButton>Simpan Perubahan</SubmitButton>
    </form>
  );
}
