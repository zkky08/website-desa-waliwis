"use server";

import { z } from "zod";
import { revalidatePath, updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { updateSetting } from "@/lib/db/settings";
import { uploadImageIfProvided } from "@/lib/storage";
import { getIdentitas, type Geografis, type PenggunaanLahan } from "@/lib/db/profil";

type ActionState = { error?: string; success?: boolean } | undefined;

function linesToList(raw: string): string[] {
  return raw
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

// ---------------------------------------------------------------------------
// Identitas
// ---------------------------------------------------------------------------

const IdentitasSchema = z.object({
  nama: z.string().min(1),
  kecamatan: z.string().min(1),
  kabupaten: z.string().min(1),
  provinsi: z.string().min(1),
  tahunProfil: z.coerce.number().int(),
  luasWilayahHa: z.coerce.number().min(0),
  jumlahPenduduk: z.coerce.number().int().min(0),
  jumlahKK: z.coerce.number().int().min(0),
  jumlahRW: z.coerce.number().int().min(0),
  jumlahRT: z.coerce.number().int().min(0),
  jumlahKampung: z.coerce.number().int().min(0),
  ketinggianMdpl: z.coerce.number().min(0),
  suhuMin: z.coerce.number(),
  suhuMax: z.coerce.number(),
  jarakKecamatanKm: z.coerce.number().min(0),
  jarakKabupatenKm: z.coerce.number().min(0),
  jarakProvinsiKm: z.coerce.number().min(0),
});

export async function saveIdentitas(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const parsed = IdentitasSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Data tidak valid, periksa kembali semua kolom." };

  const existing = await getIdentitas();
  const logoUrl = await uploadImageIfProvided(formData, "logo", existing?.logoUrl ?? null);
  const heroImageUrl = await uploadImageIfProvided(
    formData,
    "hero",
    existing?.heroImageUrl ?? null,
    "heroGambar"
  );

  try {
    await updateSetting("identitas", { ...parsed.data, logoUrl, heroImageUrl });
  } catch {
    return { error: "Gagal menyimpan data." };
  }

  updateTag("setting:identitas");
  revalidatePath("/", "layout");
  revalidatePath("/admin", "layout");
  revalidatePath("/admin/login");
  return { success: true };
}

// ---------------------------------------------------------------------------
// Visi & Misi
// ---------------------------------------------------------------------------

const VisiMisiSchema = z.object({
  visi: z.string().min(1, "Visi wajib diisi."),
  misi: z.string().min(1, "Minimal isi satu misi."),
});

export async function saveVisiMisi(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const parsed = VisiMisiSchema.safeParse({
    visi: String(formData.get("visi") || "").trim(),
    misi: String(formData.get("misi") || "").trim(),
  });
  if (!parsed.success) return { error: "Visi dan misi wajib diisi." };

  try {
    await updateSetting("visi_misi", { visi: parsed.data.visi, misi: linesToList(parsed.data.misi) });
  } catch {
    return { error: "Gagal menyimpan data." };
  }

  updateTag("setting:visi_misi");
  revalidatePath("/profil");
  return { success: true };
}

// ---------------------------------------------------------------------------
// Sejarah
// ---------------------------------------------------------------------------

const SejarahSchema = z.object({
  ringkasan: z.string().min(1, "Ringkasan wajib diisi."),
  narasi: z.string().min(1, "Narasi wajib diisi."),
  asalNama: z.string().min(1, "Asal nama wajib diisi."),
});

export async function saveSejarah(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const parsed = SejarahSchema.safeParse({
    ringkasan: String(formData.get("ringkasan") || "").trim(),
    narasi: String(formData.get("narasi") || "").trim(),
    asalNama: String(formData.get("asalNama") || "").trim(),
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Data tidak valid." };

  const narasi = parsed.data.narasi
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  try {
    await updateSetting("sejarah", { ...parsed.data, narasi });
  } catch {
    return { error: "Gagal menyimpan data." };
  }

  updateTag("setting:sejarah");
  revalidatePath("/profil");
  return { success: true };
}

// ---------------------------------------------------------------------------
// Geografis
// ---------------------------------------------------------------------------

const PenggunaanLahanRowSchema = z.object({
  jenis: z.string().min(1),
  luasHa: z.coerce.number().min(0),
});

const GeografisSchema = z.object({
  letak: z.string().min(1, "Letak wajib diisi."),
  iklim: z.string().min(1, "Iklim wajib diisi."),
  kampung: z.string().min(1, "Minimal isi satu kampung."),
  utara: z.string().min(1),
  timur: z.string().min(1),
  selatan: z.string().min(1),
  barat: z.string().min(1),
});

export async function saveGeografis(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const parsed = GeografisSchema.safeParse({
    letak: String(formData.get("letak") || "").trim(),
    iklim: String(formData.get("iklim") || "").trim(),
    kampung: String(formData.get("kampung") || "").trim(),
    utara: String(formData.get("utara") || "").trim(),
    timur: String(formData.get("timur") || "").trim(),
    selatan: String(formData.get("selatan") || "").trim(),
    barat: String(formData.get("barat") || "").trim(),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Data tidak valid." };
  }

  let penggunaanLahan: PenggunaanLahan[] = [];
  try {
    const raw = JSON.parse(String(formData.get("penggunaanLahan") || "[]"));
    const rows = z.array(PenggunaanLahanRowSchema).safeParse(raw);
    if (!rows.success) return { error: "Data penggunaan lahan tidak valid." };
    penggunaanLahan = rows.data;
  } catch {
    return { error: "Data penggunaan lahan tidak valid." };
  }

  const value: Geografis = {
    letak: parsed.data.letak,
    iklim: parsed.data.iklim,
    kampung: linesToList(parsed.data.kampung),
    batasWilayah: [
      { arah: "Utara", desa: parsed.data.utara },
      { arah: "Timur", desa: parsed.data.timur },
      { arah: "Selatan", desa: parsed.data.selatan },
      { arah: "Barat", desa: parsed.data.barat },
    ],
    penggunaanLahan,
  };

  try {
    await updateSetting("geografis", value);
  } catch {
    return { error: "Gagal menyimpan data." };
  }

  updateTag("setting:geografis");
  revalidatePath("/profil");
  return { success: true };
}
