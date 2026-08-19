"use client";

import { useState } from "react";
import { useActionState } from "react";
import { LogIn, AlertCircle, Mail, CheckCircle2 } from "lucide-react";
import { login, requestPasswordReset } from "@/lib/actions/auth";
import PasswordInput from "@/components/admin/PasswordInput";
import SiteLogo from "@/components/ui/SiteLogo";

function LoginForm({ onForgotPassword }: { onForgotPassword: () => void }) {
  const [state, formAction, pending] = useActionState(login, undefined);

  return (
    <>
      <form action={formAction} className="mt-8 space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-primary-950">Email</label>
          <input
            required
            name="email"
            type="email"
            autoComplete="username"
            placeholder="admin@email.com"
            className="w-full rounded-xl border border-primary-200 bg-white px-4 py-3 text-sm text-primary-950 outline-none transition-colors placeholder:text-neutral-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-primary-950">
            Kata Sandi
          </label>
          <PasswordInput
            required
            name="password"
            autoComplete="current-password"
            placeholder="••••••••"
          />
        </div>

        {state?.error && (
          <div className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
            <AlertCircle className="h-4 w-4 flex-none" />
            {state.error}
          </div>
        )}

        <button
          type="submit"
          disabled={pending}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-primary-700 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <LogIn className="h-4 w-4" />
          {pending ? "Memproses..." : "Masuk"}
        </button>
      </form>

      <button
        type="button"
        onClick={onForgotPassword}
        className="mt-4 w-full text-center text-sm font-medium text-primary-700 hover:text-primary-900"
      >
        Lupa kata sandi?
      </button>
    </>
  );
}

function ForgotPasswordForm({ onBack }: { onBack: () => void }) {
  const [state, formAction, pending] = useActionState(requestPasswordReset, undefined);

  if (state?.success) {
    return (
      <div className="mt-8 space-y-4">
        <div className="flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">
          <CheckCircle2 className="h-4 w-4 flex-none" />
          Kalau email itu terdaftar, link untuk atur kata sandi baru sudah dikirim. Cek kotak
          masuk (atau folder spam).
        </div>
        <button
          type="button"
          onClick={onBack}
          className="w-full text-center text-sm font-medium text-primary-700 hover:text-primary-900"
        >
          Kembali ke halaman login
        </button>
      </div>
    );
  }

  return (
    <>
      <form action={formAction} className="mt-8 space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-primary-950">Email</label>
          <input
            required
            name="email"
            type="email"
            autoComplete="username"
            placeholder="admin@email.com"
            className="w-full rounded-xl border border-primary-200 bg-white px-4 py-3 text-sm text-primary-950 outline-none transition-colors placeholder:text-neutral-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
          />
        </div>

        {state?.error && (
          <div className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
            <AlertCircle className="h-4 w-4 flex-none" />
            {state.error}
          </div>
        )}

        <button
          type="submit"
          disabled={pending}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-primary-700 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Mail className="h-4 w-4" />
          {pending ? "Mengirim..." : "Kirim Link Reset"}
        </button>
      </form>

      <button
        type="button"
        onClick={onBack}
        className="mt-4 w-full text-center text-sm font-medium text-primary-700 hover:text-primary-900"
      >
        Kembali ke halaman login
      </button>
    </>
  );
}

export default function LoginPageClient({ logoUrl }: { logoUrl?: string | null }) {
  const [mode, setMode] = useState<"login" | "forgot">("login");

  return (
    <div className="flex min-h-screen items-center justify-center bg-primary-950 px-5">
      <div className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-2xl">
        <div className="flex flex-col items-center text-center">
          <SiteLogo logoUrl={logoUrl} className="h-12 w-12" iconClassName="h-6 w-6" />
          <h1 className="font-display mt-4 text-xl font-semibold text-primary-950">
            Panel Admin Desa Waliwis
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            {mode === "login" ? "Masuk untuk mengelola konten situs" : "Atur ulang kata sandi akun admin"}
          </p>
        </div>

        {mode === "login" ? (
          <LoginForm onForgotPassword={() => setMode("forgot")} />
        ) : (
          <ForgotPasswordForm onBack={() => setMode("login")} />
        )}
      </div>
    </div>
  );
}
