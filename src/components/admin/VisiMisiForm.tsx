"use client";

import { useActionState } from "react";
import { Field, TextArea, FormStatus, SubmitButton } from "./fields";
import { saveVisiMisi } from "@/lib/actions/profil";
import type { VisiMisi } from "@/lib/db/profil";

export default function VisiMisiForm({ initial }: { initial: VisiMisi }) {
  const [state, formAction] = useActionState(saveVisiMisi, undefined);

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <Field label="Visi" htmlFor="visi">
        <TextArea id="visi" name="visi" rows={3} defaultValue={initial.visi} required />
      </Field>
      <Field label="Misi (satu per baris)" htmlFor="misi">
        <TextArea id="misi" name="misi" rows={6} defaultValue={initial.misi.join("\n")} required />
      </Field>

      <FormStatus state={state} />

      <SubmitButton>Simpan Perubahan</SubmitButton>
    </form>
  );
}
