"use client";

import { useActionState } from "react";
import EditableTable, { type EditableColumn } from "./EditableTable";
import { FormStatus, SubmitButton } from "./fields";

export default function EditableTableForm({
  action,
  columns,
  initialRows,
  emptyRow,
}: {
  action: (
    state: { error?: string; success?: boolean } | undefined,
    formData: FormData
  ) => Promise<{ error?: string; success?: boolean } | undefined>;
  columns: EditableColumn[];
  initialRows: Record<string, string | number>[];
  emptyRow: Record<string, string | number>;
}) {
  const [state, formAction] = useActionState(action, undefined);

  return (
    <form action={formAction} className="space-y-4">
      <EditableTable name="rows" columns={columns} initialRows={initialRows} emptyRow={emptyRow} />
      <FormStatus state={state} />
      <SubmitButton>Simpan Perubahan</SubmitButton>
    </form>
  );
}
