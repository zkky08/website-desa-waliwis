"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

export type EditableColumn = {
  key: string;
  label: string;
  type?: "text" | "number";
};

export default function EditableTable({
  name,
  columns,
  initialRows,
  emptyRow,
}: {
  name: string;
  columns: EditableColumn[];
  initialRows: Record<string, string | number>[];
  emptyRow: Record<string, string | number>;
}) {
  const [rows, setRows] = useState(initialRows.length > 0 ? initialRows : [emptyRow]);

  function updateCell(index: number, key: string, value: string) {
    setRows((prev) =>
      prev.map((row, i) => (i === index ? { ...row, [key]: value } : row))
    );
  }

  function addRow() {
    setRows((prev) => [...prev, { ...emptyRow }]);
  }

  function removeRow(index: number) {
    setRows((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-primary-100 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="bg-primary-900 text-white">
              <tr>
                {columns.map((col) => (
                  <th key={col.key} className="px-4 py-2.5 font-medium">
                    {col.label}
                  </th>
                ))}
                <th className="w-12 px-4 py-2.5" />
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-primary-50/40"}>
                  {columns.map((col) => (
                    <td key={col.key} className="px-2 py-1.5">
                      <input
                        type={col.type ?? "text"}
                        value={row[col.key] ?? ""}
                        onChange={(e) => updateCell(i, col.key, e.target.value)}
                        className="w-full rounded-lg border border-transparent bg-transparent px-2 py-1.5 text-sm text-primary-950 outline-none transition-colors focus:border-primary-300 focus:bg-white focus:ring-2 focus:ring-primary-100"
                      />
                    </td>
                  ))}
                  <td className="px-2 py-1.5 text-center">
                    <button
                      type="button"
                      onClick={() => removeRow(i)}
                      aria-label="Hapus baris"
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-neutral-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <button
        type="button"
        onClick={addRow}
        className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-primary-200 bg-white px-4 py-2 text-xs font-semibold text-primary-700 hover:border-primary-400"
      >
        <Plus className="h-3.5 w-3.5" />
        Tambah Baris
      </button>

      <input type="hidden" name={name} value={JSON.stringify(rows)} />
    </div>
  );
}
