"use server";

import { z } from "zod";
import { Resend } from "resend";

const ContactSchema = z.object({
  nama: z.string().min(1, "Nama wajib diisi."),
  email: z.string().email("Format email tidak valid."),
  subjek: z.string().min(1),
  pesan: z.string().min(1, "Pesan wajib diisi."),
});

export type ContactFormState = { error?: string; success?: boolean } | undefined;

export async function sendContactMessage(
  officeEmail: string,
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const parsed = ContactSchema.safeParse({
    nama: String(formData.get("nama") || "").trim(),
    email: String(formData.get("email") || "").trim(),
    subjek: String(formData.get("subjek") || "Pesan dari Website Desa").trim(),
    pesan: String(formData.get("pesan") || "").trim(),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Data tidak valid." };
  }

  if (!process.env.RESEND_API_KEY) {
    return { error: "Pengiriman email otomatis belum dikonfigurasi. Silakan hubungi kami lewat WhatsApp." };
  }

  if (!officeEmail) {
    return { error: "Email kantor desa belum diatur. Silakan hubungi kami lewat WhatsApp." };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const { nama, email, subjek, pesan } = parsed.data;

  try {
    const { error } = await resend.emails.send({
      from: "Website Desa Waliwis <kontak@desawaliwis.id>",
      to: [officeEmail],
      replyTo: email,
      subject: subjek,
      text: `Pesan baru dari website desa.\n\nNama: ${nama}\nEmail: ${email}\n\n${pesan}`,
    });

    if (error) {
      return { error: "Gagal mengirim pesan. Coba lagi nanti." };
    }
  } catch {
    return { error: "Gagal mengirim pesan. Coba lagi nanti." };
  }

  return { success: true };
}
