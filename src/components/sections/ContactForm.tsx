"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { sendContactMessage } from "@/lib/actions/contact";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary-700 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-primary-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
    >
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
      {pending ? "Mengirim..." : "Kirim Pesan"}
    </button>
  );
}

export default function ContactForm({ officeEmail }: { officeEmail: string }) {
  const action = sendContactMessage.bind(null, officeEmail);
  const [state, formAction] = useActionState(action, undefined);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.success) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-primary-950">Nama Lengkap</label>
          <input
            required
            name="nama"
            type="text"
            placeholder="Nama Anda"
            className="w-full rounded-xl border border-primary-200 bg-white px-4 py-3 text-sm text-primary-950 outline-none transition-colors placeholder:text-neutral-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-primary-950">Email</label>
          <input
            required
            name="email"
            type="email"
            placeholder="nama@email.com"
            className="w-full rounded-xl border border-primary-200 bg-white px-4 py-3 text-sm text-primary-950 outline-none transition-colors placeholder:text-neutral-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
          />
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-primary-950">Subjek</label>
        <input
          name="subjek"
          type="text"
          placeholder="Perihal pesan Anda"
          className="w-full rounded-xl border border-primary-200 bg-white px-4 py-3 text-sm text-primary-950 outline-none transition-colors placeholder:text-neutral-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-primary-950">Pesan</label>
        <textarea
          required
          name="pesan"
          rows={5}
          placeholder="Tuliskan pertanyaan, aspirasi, atau keperluan Anda..."
          className="w-full resize-none rounded-xl border border-primary-200 bg-white px-4 py-3 text-sm text-primary-950 outline-none transition-colors placeholder:text-neutral-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
        />
      </div>

      <SubmitButton />

      <AnimatePresence>
        {state?.success && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 rounded-xl bg-primary-50 px-4 py-3 text-sm text-primary-800"
          >
            <CheckCircle2 className="h-4 w-4 flex-none" />
            Pesan berhasil terkirim ke Kantor Desa Waliwis. Terima kasih!
          </motion.div>
        )}
        {state?.error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            <AlertCircle className="h-4 w-4 flex-none" />
            {state.error}
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
