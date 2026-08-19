"use client";

import { useFormStatus } from "react-dom";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import clsx from "clsx";

export function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string[];
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-primary-950">
        {label}
      </label>
      {children}
      {error?.map((e) => (
        <p key={e} className="mt-1 text-xs text-red-600">
          {e}
        </p>
      ))}
    </div>
  );
}

const inputClass =
  "w-full rounded-xl border border-primary-200 bg-white px-4 py-2.5 text-sm text-primary-950 outline-none transition-colors placeholder:text-neutral-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-100";

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={clsx(inputClass, props.className)} />;
}

export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={clsx(inputClass, "resize-y", props.className)} />;
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={clsx(inputClass, props.className)} />;
}

export function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-2 rounded-full bg-primary-700 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-primary-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}

export function FormStatus({ state }: { state?: { error?: string; success?: boolean } }) {
  if (state?.error) {
    return (
      <div className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
        <AlertCircle className="h-4 w-4 flex-none" />
        {state.error}
      </div>
    );
  }
  if (state?.success) {
    return (
      <div className="flex items-center gap-2 rounded-xl bg-primary-50 px-4 py-3 text-sm text-primary-800">
        <CheckCircle2 className="h-4 w-4 flex-none" />
        Perubahan tersimpan.
      </div>
    );
  }
  return null;
}

export const GRADIENT_PRESETS = [
  { label: "Hijau Tua", value: "from-emerald-600 to-teal-700" },
  { label: "Hijau Muda", value: "from-lime-500 to-emerald-600" },
  { label: "Merah Muda", value: "from-rose-500 to-pink-600" },
  { label: "Kuning Emas", value: "from-amber-500 to-yellow-600" },
  { label: "Biru", value: "from-blue-500 to-indigo-600" },
  { label: "Oranye", value: "from-orange-500 to-red-600" },
  { label: "Ungu", value: "from-fuchsia-500 to-purple-600" },
  { label: "Cyan", value: "from-teal-600 to-cyan-700" },
];
