import ResetPasswordForm from "@/components/admin/ResetPasswordForm";

export default function ResetPasswordPage() {
  return (
    <ResetPasswordForm
      supabaseUrl={process.env.SUPABASE_URL!}
      supabaseAnonKey={process.env.SUPABASE_ANON_KEY!}
    />
  );
}
