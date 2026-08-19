import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

const BUCKET = "public-images";

/**
 * Upload foto baru kalau field `gambar` di FormData berisi file, dan kembalikan
 * URL publiknya. Kalau tidak ada file baru dipilih, kembalikan URL lama (kalau ada)
 * supaya foto yang sudah ada tidak hilang saat form disimpan ulang.
 */
export async function uploadImageIfProvided(
  formData: FormData,
  folder: string,
  existingUrl?: string | null,
  fieldName: string = "gambar"
): Promise<string | null> {
  const file = formData.get(fieldName);
  if (!(file instanceof File) || file.size === 0) {
    return existingUrl ?? null;
  }

  const supabase = createAdminClient();
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;

  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    contentType: file.type,
    upsert: true,
  });
  if (error) throw error;

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return data.publicUrl;
}
