"use server";

import { z } from "zod";
import { revalidatePath, updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { updateSetting } from "@/lib/db/settings";

type ActionState = { error?: string; success?: boolean } | undefined;

function parseRows<T extends z.ZodRawShape>(formData: FormData, schema: z.ZodObject<T>) {
  const raw = String(formData.get("rows") || "[]");
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  const parsed = z.array(schema).safeParse(data);
  return parsed.success ? parsed.data : null;
}

function linesToList(raw: string): string[] {
  return raw
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

async function saveSettingRows(key: string, path: string, rows: unknown): Promise<ActionState> {
  try {
    await updateSetting(key, rows);
  } catch {
    return { error: "Gagal menyimpan data." };
  }
  updateTag(`setting:${key}`);
  revalidatePath(path);
  return { success: true };
}

// ---------------------------------------------------------------------------

const FasilitasPendidikanRowSchema = z.object({
  nama: z.string().min(1),
  sekolah: z.coerce.number().int().min(0),
  murid: z.coerce.number().int().min(0),
  guru: z.coerce.number().int().min(0),
});

export async function saveFasilitasPendidikan(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const rows = parseRows(formData, FasilitasPendidikanRowSchema);
  if (!rows) return { error: "Data tidak valid." };
  return saveSettingRows("fasilitas_pendidikan", "/potensi", rows);
}

const FasilitasKesehatanRowSchema = z.object({
  nama: z.string().min(1),
  jumlah: z.coerce.number().int().min(0),
  satuan: z.string().min(1),
});

export async function saveFasilitasKesehatan(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const rows = parseRows(formData, FasilitasKesehatanRowSchema);
  if (!rows) return { error: "Data tidak valid." };
  return saveSettingRows("fasilitas_kesehatan", "/potensi", rows);
}

const NamaJumlahRowSchema = z.object({
  nama: z.string().min(1),
  jumlah: z.coerce.number().int().min(0),
});

export async function saveFasilitasEkonomi(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const rows = parseRows(formData, NamaJumlahRowSchema);
  if (!rows) return { error: "Data tidak valid." };
  return saveSettingRows("fasilitas_ekonomi", "/potensi", rows);
}

export async function saveFasilitasIbadah(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const rows = parseRows(formData, NamaJumlahRowSchema);
  if (!rows) return { error: "Data tidak valid." };
  return saveSettingRows("fasilitas_ibadah", "/potensi", rows);
}

const PotensiUnggulanRowSchema = z.object({
  judul: z.string().min(1),
  deskripsi: z.string().min(1),
});

export async function savePotensiUnggulan(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const rows = parseRows(formData, PotensiUnggulanRowSchema);
  if (!rows) return { error: "Data tidak valid." };
  return saveSettingRows("potensi_unggulan", "/potensi", rows);
}

export async function saveProgramKesehatan(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const raw = String(formData.get("programKesehatan") || "");
  const list = linesToList(raw);
  if (list.length === 0) return { error: "Minimal isi satu program." };
  return saveSettingRows("program_kesehatan", "/potensi", list);
}

const DataKBSchema = z.object({
  pasanganUsiaSubur: z.coerce.number().int().min(0),
  akseptorKB: z.coerce.number().int().min(0),
});
const RincianRowSchema = z.object({
  metode: z.string().min(1),
  jumlah: z.coerce.number().int().min(0),
});

export async function saveDataKB(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const parsed = DataKBSchema.safeParse({
    pasanganUsiaSubur: formData.get("pasanganUsiaSubur"),
    akseptorKB: formData.get("akseptorKB"),
  });
  if (!parsed.success) return { error: "Data tidak valid." };

  const rincian = parseRows(formData, RincianRowSchema);
  if (!rincian) return { error: "Data rincian KB tidak valid." };

  return saveSettingRows("data_kb", "/potensi", { ...parsed.data, rincian });
}
