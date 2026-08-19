"use client";

import { useActionState } from "react";
import { Field, TextInput, TextArea, FormStatus, SubmitButton } from "./fields";
import { savePengumuman } from "@/lib/actions/pengumuman";
import type { Pengumuman } from "@/lib/db/pengumuman";

export default function PengumumanForm({ initial }: { initial: Pengumuman }) {
  const [state, formAction] = useActionState(savePengumuman, undefined);

  return (
    <form action={formAction} className="max-w-xl space-y-5">
      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-primary-200 bg-primary-50/60 px-4 py-3.5">
        <input
          type="checkbox"
          name="aktif"
          defaultChecked={initial.aktif}
          className="mt-0.5 h-4 w-4 rounded border-primary-300 text-primary-700 focus:ring-primary-500"
        />
        <span>
          <span className="block text-sm font-semibold text-primary-950">
            Tampilkan Pengumuman di Beranda
          </span>
          <span className="block text-xs text-neutral-500">
            Muncul sebagai pita informasi di paling atas semua halaman publik. Matikan kalau
            sudah tidak relevan.
          </span>
        </span>
      </label>

      <Field label="Pesan Pengumuman" htmlFor="pesan">
        <TextArea
          id="pesan"
          name="pesan"
          rows={2}
          defaultValue={initial.pesan}
          placeholder="Contoh: Kantor Desa tutup 17 Agustus untuk libur Kemerdekaan RI."
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Label Tombol (opsional)" htmlFor="labelLink">
          <TextInput
            id="labelLink"
            name="labelLink"
            defaultValue={initial.labelLink}
            placeholder="Selengkapnya"
          />
        </Field>
        <Field label="Tautan Tombol (opsional)" htmlFor="link">
          <TextInput id="link" name="link" defaultValue={initial.link} placeholder="/agenda" />
        </Field>
      </div>

      <FormStatus state={state} />

      <SubmitButton>Simpan Perubahan</SubmitButton>
    </form>
  );
}
