"use server";

import { z } from "zod";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

const AgendaSchema = z.object({
  judul: z.string().min(1, "Judul wajib diisi."),
  tanggal: z.string().min(1, "Tanggal wajib diisi."),
  waktu: z.string().min(1, "Waktu wajib diisi."),
  lokasi: z.string().min(1, "Lokasi wajib diisi."),
  kategori: z.string().min(1, "Kategori wajib diisi."),
  deskripsi: z.string().min(1, "Deskripsi wajib diisi."),
  gambarWarna: z.string().min(1),
});

export type AgendaFormState =
  | { error?: string; fieldErrors?: Record<string, string[]> }
  | undefined;

function parseForm(formData: FormData) {
  return AgendaSchema.safeParse({
    judul: String(formData.get("judul") || "").trim(),
    tanggal: String(formData.get("tanggal") || ""),
    waktu: String(formData.get("waktu") || "").trim(),
    lokasi: String(formData.get("lokasi") || "").trim(),
    kategori: String(formData.get("kategori") || "").trim(),
    deskripsi: String(formData.get("deskripsi") || "").trim(),
    gambarWarna: String(formData.get("gambarWarna") || "from-emerald-600 to-teal-700"),
  });
}

export async function createAgenda(
  _prevState: AgendaFormState,
  formData: FormData
): Promise<AgendaFormState> {
  await requireAdmin();
  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const supabase = createAdminClient();
  const { error } = await supabase.from("agenda").insert({
    judul: parsed.data.judul,
    tanggal: parsed.data.tanggal,
    waktu: parsed.data.waktu,
    lokasi: parsed.data.lokasi,
    kategori: parsed.data.kategori,
    deskripsi: parsed.data.deskripsi,
    gambar_warna: parsed.data.gambarWarna,
  });

  if (error) {
    return { error: "Gagal menyimpan agenda." };
  }

  updateTag("agenda");
  revalidatePath("/agenda");
  redirect("/admin/agenda");
}

export async function updateAgenda(
  id: string,
  _prevState: AgendaFormState,
  formData: FormData
): Promise<AgendaFormState> {
  await requireAdmin();
  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("agenda")
    .update({
      judul: parsed.data.judul,
      tanggal: parsed.data.tanggal,
      waktu: parsed.data.waktu,
      lokasi: parsed.data.lokasi,
      kategori: parsed.data.kategori,
      deskripsi: parsed.data.deskripsi,
      gambar_warna: parsed.data.gambarWarna,
    })
    .eq("id", id);

  if (error) {
    return { error: "Gagal menyimpan agenda." };
  }

  updateTag("agenda");
  revalidatePath("/agenda");
  redirect("/admin/agenda");
}

export async function deleteAgenda(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  if (!id) return;

  const supabase = createAdminClient();
  await supabase.from("agenda").delete().eq("id", id);

  updateTag("agenda");
  revalidatePath("/agenda");
}
