"use server";

import { z } from "zod";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { uploadImageIfProvided } from "@/lib/storage";

const BeritaSchema = z.object({
  slug: z
    .string()
    .min(1, "Slug wajib diisi.")
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Slug hanya boleh huruf kecil, angka, dan tanda hubung."),
  judul: z.string().min(1, "Judul wajib diisi."),
  tanggal: z.string().min(1, "Tanggal wajib diisi."),
  kategori: z.string().min(1, "Kategori wajib diisi."),
  ringkasan: z.string().min(1, "Ringkasan wajib diisi."),
  konten: z.string().min(1, "Konten wajib diisi."),
  gambarWarna: z.string().min(1),
});

export type BeritaFormState =
  | { error?: string; fieldErrors?: Record<string, string[]> }
  | undefined;

function parseForm(formData: FormData) {
  return BeritaSchema.safeParse({
    slug: String(formData.get("slug") || "").trim(),
    judul: String(formData.get("judul") || "").trim(),
    tanggal: String(formData.get("tanggal") || ""),
    kategori: String(formData.get("kategori") || "").trim(),
    ringkasan: String(formData.get("ringkasan") || "").trim(),
    konten: String(formData.get("konten") || "").trim(),
    gambarWarna: String(formData.get("gambarWarna") || "from-emerald-600 to-teal-700"),
  });
}

function toKontenArray(raw: string): string[] {
  return raw
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export async function createBerita(
  _prevState: BeritaFormState,
  formData: FormData
): Promise<BeritaFormState> {
  await requireAdmin();
  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const gambarUrl = await uploadImageIfProvided(formData, "berita");
  const supabase = createAdminClient();
  const { error } = await supabase.from("berita").insert({
    slug: parsed.data.slug,
    judul: parsed.data.judul,
    tanggal: parsed.data.tanggal,
    kategori: parsed.data.kategori,
    ringkasan: parsed.data.ringkasan,
    konten: toKontenArray(parsed.data.konten),
    gambar_warna: parsed.data.gambarWarna,
    gambar_url: gambarUrl,
  });

  if (error) {
    return {
      error:
        error.code === "23505" ? "Slug sudah dipakai berita lain, coba slug lain." : "Gagal menyimpan berita.",
    };
  }

  updateTag("berita");
  revalidatePath("/berita");
  redirect("/admin/berita");
}

export async function updateBerita(
  id: string,
  _prevState: BeritaFormState,
  formData: FormData
): Promise<BeritaFormState> {
  await requireAdmin();
  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const supabase = createAdminClient();
  const { data: existing } = await supabase
    .from("berita")
    .select("gambar_url")
    .eq("id", id)
    .maybeSingle();
  const gambarUrl = await uploadImageIfProvided(formData, "berita", existing?.gambar_url);

  const { error } = await supabase
    .from("berita")
    .update({
      slug: parsed.data.slug,
      judul: parsed.data.judul,
      tanggal: parsed.data.tanggal,
      kategori: parsed.data.kategori,
      ringkasan: parsed.data.ringkasan,
      konten: toKontenArray(parsed.data.konten),
      gambar_warna: parsed.data.gambarWarna,
      gambar_url: gambarUrl,
    })
    .eq("id", id);

  if (error) {
    return {
      error:
        error.code === "23505" ? "Slug sudah dipakai berita lain, coba slug lain." : "Gagal menyimpan berita.",
    };
  }

  updateTag("berita");
  revalidatePath("/berita");
  redirect("/admin/berita");
}

export async function deleteBerita(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  if (!id) return;

  const supabase = createAdminClient();
  await supabase.from("berita").delete().eq("id", id);

  updateTag("berita");
  revalidatePath("/berita");
}
