"use server";

import { z } from "zod";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { uploadImageIfProvided } from "@/lib/storage";

const GaleriSchema = z.object({
  judul: z.string().min(1, "Judul wajib diisi."),
  kategori: z.string().min(1, "Kategori wajib diisi."),
  gambarWarna: z.string().min(1),
});

export type GaleriFormState =
  | { error?: string; fieldErrors?: Record<string, string[]> }
  | undefined;

function parseForm(formData: FormData) {
  return GaleriSchema.safeParse({
    judul: String(formData.get("judul") || "").trim(),
    kategori: String(formData.get("kategori") || "").trim(),
    gambarWarna: String(formData.get("gambarWarna") || "from-emerald-600 to-green-800"),
  });
}

export async function createGaleri(
  _prevState: GaleriFormState,
  formData: FormData
): Promise<GaleriFormState> {
  await requireAdmin();
  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const gambarUrl = await uploadImageIfProvided(formData, "galeri");
  const supabase = createAdminClient();
  const { error } = await supabase.from("galeri").insert({
    judul: parsed.data.judul,
    kategori: parsed.data.kategori,
    gambar_warna: parsed.data.gambarWarna,
    gambar_url: gambarUrl,
  });

  if (error) {
    return { error: "Gagal menyimpan foto." };
  }

  updateTag("galeri");
  revalidatePath("/galeri");
  redirect("/admin/galeri");
}

export async function updateGaleri(
  id: string,
  _prevState: GaleriFormState,
  formData: FormData
): Promise<GaleriFormState> {
  await requireAdmin();
  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const supabase = createAdminClient();
  const { data: existing } = await supabase
    .from("galeri")
    .select("gambar_url")
    .eq("id", id)
    .maybeSingle();
  const gambarUrl = await uploadImageIfProvided(formData, "galeri", existing?.gambar_url);

  const { error } = await supabase
    .from("galeri")
    .update({
      judul: parsed.data.judul,
      kategori: parsed.data.kategori,
      gambar_warna: parsed.data.gambarWarna,
      gambar_url: gambarUrl,
    })
    .eq("id", id);

  if (error) {
    return { error: "Gagal menyimpan foto." };
  }

  updateTag("galeri");
  revalidatePath("/galeri");
  redirect("/admin/galeri");
}

export async function deleteGaleri(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  if (!id) return;

  const supabase = createAdminClient();
  await supabase.from("galeri").delete().eq("id", id);

  updateTag("galeri");
  revalidatePath("/galeri");
}
