import { redirect } from "next/navigation";

import { RegisterForm } from "@/components/auth/register-form";
import { auth } from "@/lib/auth";

export default async function RegisterPage() {
  const session = await auth();

  if (session?.user?.id) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,rgba(252,76,2,0.18),transparent_28%),linear-gradient(180deg,#fff6f1_0%,#ffffff_70%)] px-4 py-12">
      <RegisterForm />
    </main>
  );
}
