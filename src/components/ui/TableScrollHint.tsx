import { MoveHorizontal } from "lucide-react";

export default function TableScrollHint() {
  return (
    <p className="mt-4 flex items-center gap-1.5 text-xs text-neutral-400 sm:hidden">
      <MoveHorizontal className="h-3.5 w-3.5 flex-none" />
      Geser tabel ke kanan untuk melihat kolom lainnya
    </p>
  );
}
