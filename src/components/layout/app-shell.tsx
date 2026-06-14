"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, BarChart3, LayoutDashboard, LogOut, Plus, UserCircle2 } from "lucide-react";

import { logoutAction } from "@/actions/auth-actions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navigation = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/activities", label: "Aktivitas", icon: Activity },
  { href: "/statistics", label: "Statistik", icon: BarChart3 },
  { href: "/profile", label: "Profil", icon: UserCircle2 },
];

type AppShellProps = {
  user: {
    name: string;
    email: string;
    image: string | null;
  };
  children: React.ReactNode;
};

export function AppShell({ user, children }: AppShellProps) {
  const pathname = usePathname();
  const initials = user.name
    .split(" ")
    .map((value) => value[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(252,76,2,0.14),transparent_32%),linear-gradient(180deg,#fff8f5_0%,#ffffff_60%)]">
      <header className="sticky top-0 z-30 border-b border-white/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <Link href="/dashboard" className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-2xl bg-[#FC4C02] text-white shadow-lg shadow-orange-200">
                <Activity className="size-5" />
              </div>
              <div>
                <p className="font-heading text-2xl uppercase tracking-[0.12em] text-zinc-950">
                  Mini Strava
                </p>
                <p className="text-xs text-zinc-500">Track. Improve. Repeat.</p>
              </div>
            </Link>
            <Button asChild className="lg:hidden" size="sm">
              <Link href="/activities/new">
                <Plus className="size-4" />
                Tambah
              </Link>
            </Button>
          </div>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <nav className="flex flex-wrap gap-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition",
                      isActive
                        ? "bg-[#FC4C02] text-white"
                        : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200",
                    )}
                  >
                    <Icon className="size-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="flex items-center gap-3">
              <Button asChild className="hidden lg:inline-flex">
                <Link href="/activities/new">
                  <Plus className="size-4" />
                  Tambah Aktivitas
                </Link>
              </Button>
              <div className="flex items-center gap-3 rounded-full border border-zinc-200 bg-white px-3 py-2">
                <Avatar className="size-10">
                  <AvatarImage src={user.image ?? undefined} alt={user.name} />
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
                <div className="hidden sm:block">
                  <p className="text-sm font-semibold text-zinc-950">{user.name}</p>
                  <p className="text-xs text-zinc-500">{user.email}</p>
                </div>
                <form action={logoutAction}>
                  <Button type="submit" variant="ghost" size="icon">
                    <LogOut className="size-4" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">{children}</main>
    </div>
  );
}
