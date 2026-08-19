"use client";

import { useActionState } from "react";
import { Field, TextArea, FormStatus, SubmitButton } from "./fields";
import { saveSumberPembangunan } from "@/lib/actions/pemerintahan";

export default function SumberPembangunanForm({ initial }: { initial: string[] }) {
  const [state, formAction] = useActionState(saveSumberPembangunan, undefined);

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <Field label="Sumber Pembangunan Desa (satu per baris)" htmlFor="sumberPembangunan">
        <TextArea
          id="sumberPembangunan"
          name="sumberPembangunan"
          rows={4}
          defaultValue={initial.join("\n")}
          placeholder={"APBD Kabupaten Tangerang\nBantuan dari Provinsi\nSwadaya Masyarakat\nAPBDes"}
          required
        />
      </Field>

      <FormStatus state={state} />

      <SubmitButton>Simpan Perubahan</SubmitButton>
    </form>
  );
}
