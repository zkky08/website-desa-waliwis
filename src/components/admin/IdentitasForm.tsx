"use client";

import { useActionState } from "react";
import { Field, TextInput, FormStatus, SubmitButton } from "./fields";
import ImageUploadField from "./ImageUploadField";
import { saveIdentitas } from "@/lib/actions/profil";
import type { Identitas } from "@/lib/db/profil";

export default function IdentitasForm({ initial }: { initial: Identitas }) {
  const [state, formAction] = useActionState(saveIdentitas, undefined);

  return (
    <form action={formAction} className="max-w-3xl space-y-5">
      <Field label="Logo Desa" htmlFor="gambar">
        <ImageUploadField
          name="gambar"
          currentUrl={initial.logoUrl}
          gradientFallback="from-primary-700 to-primary-900"
        />
        <p className="mt-2 text-xs text-neutral-400">
          Dipakai di navbar, footer, dan halaman admin. Gambar persegi/lingkaran dengan latar
          transparan (PNG) hasilnya paling rapi.
        </p>
      </Field>

      <Field label="Foto Latar Beranda (Hero)" htmlFor="heroGambar">
        <ImageUploadField
          name="heroGambar"
          currentUrl={initial.heroImageUrl}
          gradientFallback="from-primary-800 to-primary-950"
        />
        <p className="mt-2 text-xs text-neutral-400">
          Tampil sebagai latar belakang bagian paling atas beranda, di belakang tulisan
          &quot;Selamat Datang&quot;. Pakai foto lanskap/lebar dengan komposisi sederhana —
          teks akan ditumpuk gradasi gelap di atasnya. Kosongkan untuk pakai gradasi hijau polos.
        </p>
      </Field>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="Nama Desa" htmlFor="nama">
          <TextInput id="nama" name="nama" defaultValue={initial.nama} required />
        </Field>
        <Field label="Kecamatan" htmlFor="kecamatan">
          <TextInput id="kecamatan" name="kecamatan" defaultValue={initial.kecamatan} required />
        </Field>
        <Field label="Kabupaten" htmlFor="kabupaten">
          <TextInput id="kabupaten" name="kabupaten" defaultValue={initial.kabupaten} required />
        </Field>
        <Field label="Provinsi" htmlFor="provinsi">
          <TextInput id="provinsi" name="provinsi" defaultValue={initial.provinsi} required />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-4">
        <Field label="Tahun Profil" htmlFor="tahunProfil">
          <TextInput id="tahunProfil" name="tahunProfil" type="number" defaultValue={initial.tahunProfil} required />
        </Field>
        <Field label="Luas Wilayah (Ha)" htmlFor="luasWilayahHa">
          <TextInput
            id="luasWilayahHa"
            name="luasWilayahHa"
            type="number"
            step="0.01"
            defaultValue={initial.luasWilayahHa}
            required
          />
        </Field>
        <Field label="Jumlah Penduduk" htmlFor="jumlahPenduduk">
          <TextInput id="jumlahPenduduk" name="jumlahPenduduk" type="number" defaultValue={initial.jumlahPenduduk} required />
        </Field>
        <Field label="Jumlah KK" htmlFor="jumlahKK">
          <TextInput id="jumlahKK" name="jumlahKK" type="number" defaultValue={initial.jumlahKK} required />
        </Field>
        <Field label="Jumlah RW" htmlFor="jumlahRW">
          <TextInput id="jumlahRW" name="jumlahRW" type="number" defaultValue={initial.jumlahRW} required />
        </Field>
        <Field label="Jumlah RT" htmlFor="jumlahRT">
          <TextInput id="jumlahRT" name="jumlahRT" type="number" defaultValue={initial.jumlahRT} required />
        </Field>
        <Field label="Jumlah Kampung" htmlFor="jumlahKampung">
          <TextInput id="jumlahKampung" name="jumlahKampung" type="number" defaultValue={initial.jumlahKampung} required />
        </Field>
        <Field label="Ketinggian (mdpl)" htmlFor="ketinggianMdpl">
          <TextInput id="ketinggianMdpl" name="ketinggianMdpl" type="number" defaultValue={initial.ketinggianMdpl} required />
        </Field>
        <Field label="Suhu Min (°C)" htmlFor="suhuMin">
          <TextInput id="suhuMin" name="suhuMin" type="number" defaultValue={initial.suhuMin} required />
        </Field>
        <Field label="Suhu Max (°C)" htmlFor="suhuMax">
          <TextInput id="suhuMax" name="suhuMax" type="number" defaultValue={initial.suhuMax} required />
        </Field>
        <Field label="Jarak ke Kecamatan (km)" htmlFor="jarakKecamatanKm">
          <TextInput
            id="jarakKecamatanKm"
            name="jarakKecamatanKm"
            type="number"
            step="0.1"
            defaultValue={initial.jarakKecamatanKm}
            required
          />
        </Field>
        <Field label="Jarak ke Kabupaten (km)" htmlFor="jarakKabupatenKm">
          <TextInput
            id="jarakKabupatenKm"
            name="jarakKabupatenKm"
            type="number"
            step="0.1"
            defaultValue={initial.jarakKabupatenKm}
            required
          />
        </Field>
        <Field label="Jarak ke Provinsi (km)" htmlFor="jarakProvinsiKm">
          <TextInput
            id="jarakProvinsiKm"
            name="jarakProvinsiKm"
            type="number"
            step="0.1"
            defaultValue={initial.jarakProvinsiKm}
            required
          />
        </Field>
      </div>

      <FormStatus state={state} />

      <SubmitButton>Simpan Perubahan</SubmitButton>
    </form>
  );
}
