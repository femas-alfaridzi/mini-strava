import { CalendarDays, Mail, Trophy } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";

type ProfileSummaryProps = {
  user: {
    name: string;
    email: string;
    image: string | null;
    createdAt: Date;
    _count: {
      activities: number;
    };
  };
};

export function ProfileSummary({ user }: ProfileSummaryProps) {
  const initials = user.name
    .split(" ")
    .map((value) => value[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Card className="overflow-hidden">
      <div className="h-32 bg-[linear-gradient(135deg,#FC4C02_0%,#ff8a4d_100%)]" />
      <CardContent className="-mt-12 grid gap-6 p-6 md:grid-cols-[auto_1fr] md:items-center">
        <Avatar className="size-24 border-4 border-white shadow-xl">
          <AvatarImage src={user.image ?? undefined} alt={user.name} />
          <AvatarFallback className="text-xl">{initials}</AvatarFallback>
        </Avatar>
        <div className="space-y-4">
          <div>
            <h1 className="font-heading text-4xl uppercase tracking-[0.1em] text-zinc-950">
              {user.name}
            </h1>
            <p className="mt-1 text-sm text-zinc-500">Profil personal dan ringkasan akun.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-zinc-50 p-4">
              <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-zinc-400">
                <Mail className="size-4" />
                Email
              </div>
              <p className="text-sm font-medium text-zinc-900">{user.email}</p>
            </div>
            <div className="rounded-2xl bg-zinc-50 p-4">
              <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-zinc-400">
                <Trophy className="size-4" />
                Total aktivitas
              </div>
              <p className="text-sm font-medium text-zinc-900">{user._count.activities} aktivitas</p>
            </div>
            <div className="rounded-2xl bg-zinc-50 p-4">
              <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-zinc-400">
                <CalendarDays className="size-4" />
                Bergabung
              </div>
              <p className="text-sm font-medium text-zinc-900">{formatDate(user.createdAt)}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
