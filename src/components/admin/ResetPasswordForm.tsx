"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, AlertCircle, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import PasswordInput from "@/components/admin/PasswordInput";

type Status = "checking" | "ready" | "invalid" | "saving" | "success";

export default function ResetPasswordForm({
  supabaseUrl,
  supabaseAnonKey,
}: {
  supabaseUrl: string;
  supabaseAnonKey: string;
}) {
  const router = useRouter();
  const [supabase] = useState(() => createClient(supabaseUrl, supabaseAnonKey));
  const [status, setStatus] = useState<Status>("checking");
  const [error, setError] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  useEffect(() => {
    // Link recovery dari email menaruh token sesi di hash URL (#access_token=...).
    // supabase-js otomatis membacanya saat client dibuat lalu memicu event ini.
    const { data: listener } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setStatus("ready");
    });

    // Kalau sesi sudah kebentuk duluan sebelum listener terpasang, cek langsung.
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) setStatus("ready");
    });

    const timeout = setTimeout(() => {
      setStatus((s) => (s === "checking" ? "invalid" : s));
    }, 3000);

    return () => {
      listener.subscription.unsubscribe();
      clearTimeout(timeout);
    };
  }, [supabase]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (password.length < 6) {
      setError("Kata sandi minimal 6 karakter.");
      return;
    }
    if (password !== confirm) {
      setError("Konfirmasi kata sandi tidak cocok.");
      return;
    }

    setStatus("saving");
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setError("Gagal menyimpan kata sandi baru. Coba lagi.");
      setStatus("ready");
      return;
    }

    setStatus("success");
    setTimeout(() => router.push("/admin"), 1500);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-primary-950 px-5">
      <div className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-2xl">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-700 text-white">
            <KeyRound className="h-6 w-6" />
          </span>
          <h1 className="font-display mt-4 text-xl font-semibold text-primary-950">
            Atur Kata Sandi Baru
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            {status === "checking" && "Memeriksa link pemulihan..."}
            {status === "ready" && "Masukkan kata sandi baru untuk akun admin."}
            {status === "saving" && "Menyimpan kata sandi baru..."}
            {status === "success" && "Berhasil! Mengarahkan ke panel admin..."}
            {status === "invalid" && "Link pemulihan tidak valid atau sudah kedaluwarsa."}
          </p>
        </div>

        {(status === "ready" || status === "saving") && (
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-primary-950">
                Kata Sandi Baru
              </label>
              <PasswordInput
                required
                autoComplete="new-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-primary-950">
                Ulangi Kata Sandi Baru
              </label>
              <PasswordInput
                required
                autoComplete="new-password"
                placeholder="••••••••"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                <AlertCircle className="h-4 w-4 flex-none" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={status === "saving"}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-primary-700 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <KeyRound className="h-4 w-4" />
              {status === "saving" ? "Menyimpan..." : "Simpan Kata Sandi"}
            </button>
          </form>
        )}

        {status === "success" && (
          <div className="mt-8 flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">
            <CheckCircle2 className="h-4 w-4 flex-none" />
            Kata sandi berhasil diubah.
          </div>
        )}

        {status === "invalid" && (
          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              <AlertCircle className="h-4 w-4 flex-none" />
              Minta link pemulihan baru lewat halaman login.
            </div>
            <a
              href="/admin/login"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-primary-700 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-800"
            >
              Kembali ke Halaman Login
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
