"use server";

import { z } from "zod";
import { revalidatePath, updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { updateSetting } from "@/lib/db/settings";
import type { Pengumuman } from "@/lib/db/pengumuman";

const PengumumanSchema = z.object({
  aktif: z.boolean(),
  pesan: z.string(),
  labelLink: z.string(),
  link: z.string(),
});

export type PengumumanFormState = { error?: string; success?: boolean } | undefined;

export async function savePengumuman(
  _prevState: PengumumanFormState,
  formData: FormData
): Promise<PengumumanFormState> {
  await requireAdmin();

  const parsed = PengumumanSchema.safeParse({
    aktif: formData.get("aktif") === "on",
    pesan: String(formData.get("pesan") || "").trim(),
    labelLink: String(formData.get("labelLink") || "").trim(),
    link: String(formData.get("link") || "").trim(),
  });

  if (!parsed.success) {
    return { error: "Data tidak valid." };
  }

  if (parsed.data.aktif && !parsed.data.pesan) {
    return { error: "Isi dulu pesan pengumumannya sebelum diaktifkan." };
  }

  const value: Pengumuman = parsed.data;

  try {
    await updateSetting("pengumuman", value);
  } catch {
    return { error: "Gagal menyimpan pengumuman." };
  }

  updateTag("setting:pengumuman");
  revalidatePath("/", "layout");
  return { success: true };
}
