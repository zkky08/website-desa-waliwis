"use client";

import { useActionState } from "react";
import { Field, TextInput, TextArea, FormStatus, SubmitButton } from "./fields";
import EditableTable from "./EditableTable";
import { saveGeografis } from "@/lib/actions/profil";
import type { Geografis } from "@/lib/db/profil";

export default function GeografisForm({ initial }: { initial: Geografis }) {
  const [state, formAction] = useActionState(saveGeografis, undefined);

  const cari = (arah: string) => initial.batasWilayah.find((b) => b.arah === arah)?.desa ?? "";

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <Field label="Letak Desa" htmlFor="letak">
        <TextArea id="letak" name="letak" rows={2} defaultValue={initial.letak} required />
      </Field>
      <Field label="Iklim" htmlFor="iklim">
        <TextArea id="iklim" name="iklim" rows={2} defaultValue={initial.iklim} required />
      </Field>

      <div>
        <p className="mb-1.5 text-sm font-medium text-primary-950">Batas Wilayah</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Utara" htmlFor="utara">
            <TextInput id="utara" name="utara" defaultValue={cari("Utara")} required />
          </Field>
          <Field label="Timur" htmlFor="timur">
            <TextInput id="timur" name="timur" defaultValue={cari("Timur")} required />
          </Field>
          <Field label="Selatan" htmlFor="selatan">
            <TextInput id="selatan" name="selatan" defaultValue={cari("Selatan")} required />
          </Field>
          <Field label="Barat" htmlFor="barat">
            <TextInput id="barat" name="barat" defaultValue={cari("Barat")} required />
          </Field>
        </div>
      </div>

      <Field label="Daftar Kampung (satu per baris)" htmlFor="kampung">
        <TextArea id="kampung" name="kampung" rows={4} defaultValue={initial.kampung.join("\n")} required />
      </Field>

      <div>
        <p className="mb-1.5 text-sm font-medium text-primary-950">Penggunaan Lahan</p>
        <EditableTable
          name="penggunaanLahan"
          columns={[
            { key: "jenis", label: "Jenis Lahan" },
            { key: "luasHa", label: "Luas (Ha)", type: "number" },
          ]}
          initialRows={initial.penggunaanLahan}
          emptyRow={{ jenis: "", luasHa: 0 }}
        />
      </div>

      <FormStatus state={state} />

      <SubmitButton>Simpan Perubahan</SubmitButton>
    </form>
  );
}
