"use server";

import { z } from "zod";
import { revalidatePath, updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { updateSetting } from "@/lib/db/settings";

const KontakSchema = z.object({
  alamat: z.string().min(1, "Alamat wajib diisi."),
  telepon: z.string().min(1, "Telepon wajib diisi."),
  teleponWa: z
    .string()
    .min(1, "Nomor WhatsApp wajib diisi.")
    .regex(/^\d+$/, "Hanya angka, tanpa tanda +, spasi, atau strip. Contoh: 6281234567890"),
  email: z.string().email("Format email tidak valid."),
  jamLayanan: z.string().min(1, "Jam layanan wajib diisi."),
});

export type KontakFormState =
  | { error?: string; fieldErrors?: Record<string, string[]>; success?: boolean }
  | undefined;

export async function saveKontak(
  _prevState: KontakFormState,
  formData: FormData
): Promise<KontakFormState> {
  await requireAdmin();

  const parsed = KontakSchema.safeParse({
    alamat: String(formData.get("alamat") || "").trim(),
    telepon: String(formData.get("telepon") || "").trim(),
    teleponWa: String(formData.get("teleponWa") || "").trim(),
    email: String(formData.get("email") || "").trim(),
    jamLayanan: String(formData.get("jamLayanan") || "").trim(),
  });

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  try {
    await updateSetting("kontak", parsed.data);
  } catch {
    return { error: "Gagal menyimpan data kontak." };
  }

  updateTag("setting:kontak");
  revalidatePath("/", "layout");

  return { success: true };
}
