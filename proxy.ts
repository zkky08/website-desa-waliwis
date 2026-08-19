import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

// Catatan: di versi Next.js proyek ini, "Middleware" bernama "Proxy" — file harus
// bernama proxy.ts di root project, bukan middleware.ts (lihat AGENTS.md).
export function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
