"use client";

import { useState } from "react";
import { ImageIcon, Upload } from "lucide-react";
import clsx from "clsx";

export default function ImageUploadField({
  name,
  currentUrl,
  gradientFallback,
}: {
  name: string;
  currentUrl?: string | null;
  gradientFallback: string;
}) {
  const [preview, setPreview] = useState<string | null>(null);

  return (
    <div className="flex items-center gap-4">
      <div
        className={clsx(
          "flex h-20 w-20 flex-none items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br text-white/70",
          !preview && !currentUrl && gradientFallback
        )}
      >
        {preview || currentUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview ?? currentUrl ?? ""} alt="" className="h-full w-full object-cover" />
        ) : (
          <ImageIcon className="h-7 w-7" />
        )}
      </div>
      <div>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-primary-200 bg-white px-4 py-2 text-xs font-semibold text-primary-800 transition-colors hover:border-primary-400">
          <Upload className="h-3.5 w-3.5" />
          {currentUrl ? "Ganti Foto" : "Unggah Foto"}
          <input
            type="file"
            name={name}
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              setPreview(file ? URL.createObjectURL(file) : null);
            }}
          />
        </label>
        <p className="mt-1.5 text-xs text-neutral-400">
          Opsional. Kalau belum ada foto, gradasi warna dipakai sebagai placeholder.
        </p>
      </div>
    </div>
  );
}
