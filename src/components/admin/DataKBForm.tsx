"use client";

import { useActionState } from "react";
import { Field, TextInput, FormStatus, SubmitButton } from "./fields";
import EditableTable from "./EditableTable";
import { saveDataKB } from "@/lib/actions/fasilitas";
import type { DataKB } from "@/lib/db/fasilitas";

export default function DataKBForm({ initial }: { initial: DataKB }) {
  const [state, formAction] = useActionState(saveDataKB, undefined);

  return (
    <form action={formAction} className="max-w-xl space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Pasangan Usia Subur" htmlFor="pasanganUsiaSubur">
          <TextInput
            id="pasanganUsiaSubur"
            name="pasanganUsiaSubur"
            type="number"
            min={0}
            defaultValue={initial.pasanganUsiaSubur}
            required
          />
        </Field>
        <Field label="Akseptor KB" htmlFor="akseptorKB">
          <TextInput
            id="akseptorKB"
            name="akseptorKB"
            type="number"
            min={0}
            defaultValue={initial.akseptorKB}
            required
          />
        </Field>
      </div>

      <div>
        <p className="mb-1.5 text-sm font-medium text-primary-950">Rincian Metode KB</p>
        <EditableTable
          name="rows"
          columns={[
            { key: "metode", label: "Metode" },
            { key: "jumlah", label: "Jumlah", type: "number" },
          ]}
          initialRows={initial.rincian}
          emptyRow={{ metode: "", jumlah: 0 }}
        />
      </div>

      <FormStatus state={state} />

      <SubmitButton>Simpan Perubahan</SubmitButton>
    </form>
  );
}
