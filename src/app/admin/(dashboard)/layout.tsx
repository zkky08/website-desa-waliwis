import { requireAdmin } from "@/lib/auth";
import AdminShell from "@/components/admin/AdminShell";
import { getIdentitas } from "@/lib/db/profil";
import { safe } from "@/lib/safe";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdmin();
  const logoUrl = (await safe(() => getIdentitas(), null))?.logoUrl ?? null;

  return (
    <AdminShell email={user.email ?? ""} logoUrl={logoUrl}>
      {children}
    </AdminShell>
  );
}
