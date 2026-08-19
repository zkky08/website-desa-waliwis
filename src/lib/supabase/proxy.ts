import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const ADMIN_PREFIX = "/admin";
const LOGIN_PATH = "/admin/login";
const RESET_PASSWORD_PATH = "/admin/reset-password";

/**
 * Dipanggil dari proxy.ts (root). Me-refresh sesi Supabase (kalau perlu) dan
 * menolak akses ke /admin/** bagi yang belum login — pengecekan optimistik
 * berbasis cookie, sesuai pola resmi Next.js untuk proteksi route di Proxy.
 * Server Action tetap memverifikasi ulang lewat requireAdmin() sebelum menulis.
 */
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const path = request.nextUrl.pathname;
  const isAdminRoute = path.startsWith(ADMIN_PREFIX);
  const isLoginRoute = path === LOGIN_PATH;
  const isResetPasswordRoute = path === RESET_PASSWORD_PATH;

  if (isAdminRoute && !isLoginRoute && !isResetPasswordRoute && !user) {
    const url = request.nextUrl.clone();
    url.pathname = LOGIN_PATH;
    return NextResponse.redirect(url);
  }

  if (isLoginRoute && user) {
    const url = request.nextUrl.clone();
    url.pathname = ADMIN_PREFIX;
    return NextResponse.redirect(url);
  }

  return response;
}
