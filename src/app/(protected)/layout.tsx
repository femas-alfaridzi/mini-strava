import { AppShell } from "@/components/layout/app-shell";
import { requireUser } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await requireUser();

  return (
    <AppShell
      user={{
        name: user.name,
        email: user.email,
        image: user.image,
      }}
    >
      {children}
    </AppShell>
  );
}
