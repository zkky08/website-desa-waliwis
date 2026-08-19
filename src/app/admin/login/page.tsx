import LoginPageClient from "@/components/admin/LoginPageClient";
import { getIdentitas } from "@/lib/db/profil";
import { safe } from "@/lib/safe";

export default async function LoginPage() {
  const logoUrl = (await safe(() => getIdentitas(), null))?.logoUrl ?? null;

  return <LoginPageClient logoUrl={logoUrl} />;
}
