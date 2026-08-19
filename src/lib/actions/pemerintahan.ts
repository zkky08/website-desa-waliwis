"use server";

import { z } from "zod";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { updateSetting } from "@/lib/db/settings";
import { uploadImageIfProvided } from "@/lib/storage";
import type { StrukturOrganisasi } from "@/lib/db/pemerintahan";

function linesToList(raw: string): string[] {
  return raw
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Parse baris "Jabatan | Nama Pejabat" (nama pejabat opsional). */
function linesToJabatan(raw: string): { nama: string; pejabat?: string }[] {
  return linesToList(raw).map((line) => {
    const [nama, pejabat] = line.split("|").map((s) => s.trim());
    return pejabat ? { nama, pejabat } : { nama };
  });
}

// ---------------------------------------------------------------------------
// Struktur Organisasi
// ---------------------------------------------------------------------------

const StrukturSchema = z.object({
  dasarHukum: z.string().min(1, "Dasar hukum wajib diisi."),
  rw: z.coerce.number().int().min(0),
  rt: z.coerce.number().int().min(0),
  jabatanKasi: z.string().min(1, "Minimal isi satu jabatan."),
  jabatanKaur: z.string().min(1, "Minimal isi satu jabatan."),
});

export type StrukturFormState =
  | { error?: string; fieldErrors?: Record<string, string[]>; success?: boolean }
  | undefined;

export async function saveStrukturOrganisasi(
  _prevState: StrukturFormState,
  formData: FormData
): Promise<StrukturFormState> {
  await requireAdmin();

  const parsed = StrukturSchema.safeParse({
    dasarHukum: String(formData.get("dasarHukum") || "").trim(),
    rw: formData.get("rw"),
    rt: formData.get("rt"),
    jabatanKasi: String(formData.get("jabatanKasi") || "").trim(),
    jabatanKaur: String(formData.get("jabatanKaur") || "").trim(),
  });

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const value: StrukturOrganisasi = {
    dasarHukum: parsed.data.dasarHukum,
    wilayah: { rw: parsed.data.rw, rt: parsed.data.rt },
    jabatan: [
      { nama: "Kepala Desa", jumlah: 1, level: 0 },
      ...linesToJabatan(parsed.data.jabatanKasi).map((j) => ({ ...j, jumlah: 1, level: 1 })),
      ...linesToJabatan(parsed.data.jabatanKaur).map((j) => ({
        ...j,
        jumlah: 1,
        level: 2,
        induk: "Sekretaris Desa",
      })),
    ],
  };

  try {
    await updateSetting("struktur_organisasi", value);
  } catch {
    return { error: "Gagal menyimpan struktur organisasi." };
  }

  updateTag("setting:struktur_organisasi");
  revalidatePath("/pemerintahan");
  return { success: true };
}

// ---------------------------------------------------------------------------
// Sumber Pembangunan
// ---------------------------------------------------------------------------

export type SumberFormState = { error?: string; success?: boolean } | undefined;

export async function saveSumberPembangunan(
  _prevState: SumberFormState,
  formData: FormData
): Promise<SumberFormState> {
  await requireAdmin();
  const raw = String(formData.get("sumberPembangunan") || "");
  const list = linesToList(raw);

  if (list.length === 0) {
    return { error: "Minimal isi satu sumber pembangunan." };
  }

  try {
    await updateSetting("sumber_pembangunan", list);
  } catch {
    return { error: "Gagal menyimpan data." };
  }

  updateTag("setting:sumber_pembangunan");
  revalidatePath("/pemerintahan");
  return { success: true };
}

// ---------------------------------------------------------------------------
// Riwayat Kepala Desa (CRUD)
// ---------------------------------------------------------------------------

const KepalaDesaSchema = z.object({
  no: z.coerce.number().int().min(1, "Nomor wajib diisi."),
  periode: z.string().min(1, "Periode wajib diisi."),
  nama: z.string().min(1, "Nama wajib diisi."),
  jabatan: z.string().min(1, "Jabatan wajib diisi."),
  keterangan: z.string(),
  sedangMenjabat: z.boolean(),
});

export type KepalaDesaFormState =
  | { error?: string; fieldErrors?: Record<string, string[]> }
  | undefined;

function parseKepalaDesaForm(formData: FormData) {
  return KepalaDesaSchema.safeParse({
    no: formData.get("no"),
    periode: String(formData.get("periode") || "").trim(),
    nama: String(formData.get("nama") || "").trim(),
    jabatan: String(formData.get("jabatan") || "").trim(),
    keterangan: String(formData.get("keterangan") || "").trim(),
    sedangMenjabat: formData.get("sedangMenjabat") === "on",
  });
}

/** Pastikan hanya satu baris yang ditandai sedang menjabat. */
async function clearOtherAktif(exceptId?: string) {
  const supabase = createAdminClient();
  let query = supabase.from("kepala_desa").update({ sedang_menjabat: false }).eq("sedang_menjabat", true);
  if (exceptId) query = query.neq("id", exceptId);
  await query;
}

export async function createKepalaDesa(
  _prevState: KepalaDesaFormState,
  formData: FormData
): Promise<KepalaDesaFormState> {
  await requireAdmin();
  const parsed = parseKepalaDesaForm(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const fotoUrl = await uploadImageIfProvided(formData, "kepala-desa");
  const supabase = createAdminClient();
  if (parsed.data.sedangMenjabat) await clearOtherAktif();
  const { error } = await supabase.from("kepala_desa").insert({
    no: parsed.data.no,
    urutan: parsed.data.no,
    periode: parsed.data.periode,
    nama: parsed.data.nama,
    jabatan: parsed.data.jabatan,
    keterangan: parsed.data.keterangan,
    foto_url: fotoUrl,
    sedang_menjabat: parsed.data.sedangMenjabat,
  });

  if (error) {
    return { error: "Gagal menyimpan data." };
  }

  updateTag("kepala_desa");
  revalidatePath("/pemerintahan");
  redirect("/admin/pemerintahan");
}

export async function updateKepalaDesa(
  id: string,
  _prevState: KepalaDesaFormState,
  formData: FormData
): Promise<KepalaDesaFormState> {
  await requireAdmin();
  const parsed = parseKepalaDesaForm(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const supabase = createAdminClient();
  const { data: existing } = await supabase
    .from("kepala_desa")
    .select("foto_url")
    .eq("id", id)
    .maybeSingle();
  const fotoUrl = await uploadImageIfProvided(formData, "kepala-desa", existing?.foto_url);
  if (parsed.data.sedangMenjabat) await clearOtherAktif(id);

  const { error } = await supabase
    .from("kepala_desa")
    .update({
      no: parsed.data.no,
      urutan: parsed.data.no,
      periode: parsed.data.periode,
      nama: parsed.data.nama,
      jabatan: parsed.data.jabatan,
      keterangan: parsed.data.keterangan,
      foto_url: fotoUrl,
      sedang_menjabat: parsed.data.sedangMenjabat,
    })
    .eq("id", id);

  if (error) {
    return { error: "Gagal menyimpan data." };
  }

  updateTag("kepala_desa");
  revalidatePath("/pemerintahan");
  redirect("/admin/pemerintahan");
}

export async function deleteKepalaDesa(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  if (!id) return;

  const supabase = createAdminClient();
  await supabase.from("kepala_desa").delete().eq("id", id);

  updateTag("kepala_desa");
  revalidatePath("/pemerintahan");
}
