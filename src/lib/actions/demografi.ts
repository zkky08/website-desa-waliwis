"use server";

import { z } from "zod";
import { revalidatePath, updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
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

async function replaceAllRows(table: string, rows: Record<string, unknown>[]) {
  const supabase = createAdminClient();
  const { error: deleteError } = await supabase.from(table).delete().not("id", "is", null);
  if (deleteError) throw deleteError;
  if (rows.length === 0) return;
  const { error: insertError } = await supabase.from(table).insert(rows);
  if (insertError) throw insertError;
}

// ---------------------------------------------------------------------------
// Ringkasan Penduduk
// ---------------------------------------------------------------------------

const RingkasanSchema = z.object({
  total: z.coerce.number().int().min(0),
  lakiLaki: z.coerce.number().int().min(0),
  perempuan: z.coerce.number().int().min(0),
  jumlahKK: z.coerce.number().int().min(0),
  rumahPermanen: z.coerce.number().int().min(0),
});

export async function saveRingkasanPenduduk(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const parsed = RingkasanSchema.safeParse({
    total: formData.get("total"),
    lakiLaki: formData.get("lakiLaki"),
    perempuan: formData.get("perempuan"),
    jumlahKK: formData.get("jumlahKK"),
    rumahPermanen: formData.get("rumahPermanen"),
  });
  if (!parsed.success) return { error: "Data tidak valid." };

  try {
    await updateSetting("demografi_ringkasan", parsed.data);
  } catch {
    return { error: "Gagal menyimpan data." };
  }
  updateTag("setting:demografi_ringkasan");
  revalidatePath("/data-desa");
  revalidatePath("/");
  return { success: true };
}

// ---------------------------------------------------------------------------
// Sosial Politik
// ---------------------------------------------------------------------------

const SosialPolitikSchema = z.object({
  pemilihPemula: z.coerce.number().int().min(0),
  pemilihNonPemula: z.coerce.number().int().min(0),
  totalPemilih: z.coerce.number().int().min(0),
});

export async function saveSosialPolitik(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const parsed = SosialPolitikSchema.safeParse({
    pemilihPemula: formData.get("pemilihPemula"),
    pemilihNonPemula: formData.get("pemilihNonPemula"),
    totalPemilih: formData.get("totalPemilih"),
  });
  if (!parsed.success) return { error: "Data tidak valid." };

  try {
    await updateSetting("sosial_politik", parsed.data);
  } catch {
    return { error: "Gagal menyimpan data." };
  }
  updateTag("setting:sosial_politik");
  revalidatePath("/data-desa");
  return { success: true };
}

// ---------------------------------------------------------------------------
// Agama (daftar sederhana, replace-all lewat site_settings)
// ---------------------------------------------------------------------------

const AgamaRowSchema = z.object({
  agama: z.string().min(1),
  jumlah: z.coerce.number().int().min(0),
});

export async function saveAgama(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const rows = parseRows(formData, AgamaRowSchema);
  if (!rows) return { error: "Data tidak valid." };

  try {
    await updateSetting("agama", rows);
  } catch {
    return { error: "Gagal menyimpan data." };
  }
  updateTag("setting:agama");
  revalidatePath("/data-desa");
  return { success: true };
}

// ---------------------------------------------------------------------------
// Tabel demografi (replace-all lewat tabel database masing-masing)
// ---------------------------------------------------------------------------

const RwRowSchema = z.object({
  rw: z.string().min(1),
  lakiLaki: z.coerce.number().int().min(0),
  perempuan: z.coerce.number().int().min(0),
});

export async function saveDemografiRw(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const rows = parseRows(formData, RwRowSchema);
  if (!rows) return { error: "Data tidak valid." };

  try {
    await replaceAllRows(
      "demografi_rw",
      rows.map((r, i) => ({ urutan: i, rw: r.rw, laki_laki: r.lakiLaki, perempuan: r.perempuan }))
    );
  } catch {
    return { error: "Gagal menyimpan data." };
  }
  updateTag("demografi_rw");
  revalidatePath("/data-desa");
  return { success: true };
}

const RtRowSchema = z.object({
  rt: z.string().min(1),
  lakiLaki: z.coerce.number().int().min(0),
  perempuan: z.coerce.number().int().min(0),
  kk: z.coerce.number().int().min(0),
});

export async function saveDemografiRt(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const rows = parseRows(formData, RtRowSchema);
  if (!rows) return { error: "Data tidak valid." };

  try {
    await replaceAllRows(
      "demografi_rt",
      rows.map((r, i) => ({
        urutan: i,
        rt: r.rt,
        laki_laki: r.lakiLaki,
        perempuan: r.perempuan,
        kk: r.kk,
      }))
    );
  } catch {
    return { error: "Gagal menyimpan data." };
  }
  updateTag("demografi_rt");
  revalidatePath("/data-desa");
  return { success: true };
}

const UsiaRowSchema = z.object({
  kelompok: z.string().min(1),
  jumlah: z.coerce.number().int().min(0),
});

export async function saveDemografiUsia(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const rows = parseRows(formData, UsiaRowSchema);
  if (!rows) return { error: "Data tidak valid." };

  try {
    await replaceAllRows(
      "demografi_usia",
      rows.map((r, i) => ({ urutan: i, kelompok: r.kelompok, jumlah: r.jumlah }))
    );
  } catch {
    return { error: "Gagal menyimpan data." };
  }
  updateTag("demografi_usia");
  revalidatePath("/data-desa");
  return { success: true };
}

const PendidikanRowSchema = z.object({
  kategori: z.string().min(1),
  jumlah: z.coerce.number().int().min(0),
});

export async function saveDemografiPendidikan(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const rows = parseRows(formData, PendidikanRowSchema);
  if (!rows) return { error: "Data tidak valid." };

  try {
    await replaceAllRows(
      "demografi_pendidikan",
      rows.map((r, i) => ({ urutan: i, kategori: r.kategori, jumlah: r.jumlah }))
    );
  } catch {
    return { error: "Gagal menyimpan data." };
  }
  updateTag("demografi_pendidikan");
  revalidatePath("/data-desa");
  return { success: true };
}

const PekerjaanRowSchema = z.object({
  jenis: z.string().min(1),
  jumlah: z.coerce.number().int().min(0),
});

export async function saveDemografiPekerjaan(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const rows = parseRows(formData, PekerjaanRowSchema);
  if (!rows) return { error: "Data tidak valid." };

  try {
    await replaceAllRows(
      "demografi_pekerjaan",
      rows.map((r, i) => ({ urutan: i, jenis: r.jenis, jumlah: r.jumlah }))
    );
  } catch {
    return { error: "Gagal menyimpan data." };
  }
  updateTag("demografi_pekerjaan");
  revalidatePath("/data-desa");
  return { success: true };
}
