// Dipakai oleh tombol WhatsApp mana pun di situs (Kontak, tombol mengambang)
// supaya pesan pembukanya selalu sama. Ubah di sini kalau mau diganti.
export const WA_PESAN_PEMBUKA =
  "Assalamu'alaikum Bapak/Ibu, saya ingin bertanya seputar layanan di Kantor Desa Waliwis, apakah bisa? Saya ingin menanyakan tentang [sebutkan keperluan Anda].";

export function waLink(teleponWa: string) {
  return `https://wa.me/${teleponWa}?text=${encodeURIComponent(WA_PESAN_PEMBUKA)}`;
}
