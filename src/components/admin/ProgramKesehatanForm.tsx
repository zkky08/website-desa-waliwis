"use client";

import { useActionState } from "react";
import { Field, TextArea, FormStatus, SubmitButton } from "./fields";
import { saveProgramKesehatan } from "@/lib/actions/fasilitas";

export default function ProgramKesehatanForm({ initial }: { initial: string[] }) {
  const [state, formAction] = useActionState(saveProgramKesehatan, undefined);

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <Field label="Program Kesehatan Berjalan (satu per baris)" htmlFor="programKesehatan">
        <TextArea
          id="programKesehatan"
          name="programKesehatan"
          rows={6}
          defaultValue={initial.join("\n")}
          required
        />
      </Field>

      <FormStatus state={state} />

      <SubmitButton>Simpan Perubahan</SubmitButton>
    </form>
  );
}
