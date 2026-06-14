import Link from "next/link";
import { Flame, Route, Timer, Trophy } from "lucide-react";

import { RecentActivities } from "@/components/dashboard/recent-activities";
import { StatsCard } from "@/components/dashboard/stats-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getDashboardSummary, getRecentActivities, requireUser } from "@/lib/data";
import { formatCalories, formatDistance, formatDuration } from "@/lib/utils";

export default async function DashboardPage() {
  const user = await requireUser();
  const [summary, activities] = await Promise.all([
    getDashboardSummary(user.id),
    getRecentActivities(user.id),
  ]);

  return (
    <div className="space-y-8">
      <Card className="overflow-hidden border-none bg-[linear-gradient(135deg,#FC4C02_0%,#ff8c54_100%)] text-white shadow-2xl shadow-orange-200">
        <CardContent className="grid gap-8 p-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-orange-100">Dashboard</p>
            <h1 className="mt-4 font-heading text-6xl uppercase leading-none tracking-[0.08em]">
              Halo, {user.name}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-orange-50">
              Pantau seluruh progres olahraga Anda dari total aktivitas, jarak tempuh,
              durasi, hingga kalori yang sudah terbakar.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[28px] bg-white/12 p-5 backdrop-blur">
              <p className="text-sm text-orange-100">Aktivitas terbaru</p>
              <p className="mt-3 text-xl font-semibold">
                {activities[0]?.title ?? "Belum ada aktivitas"}
              </p>
            </div>
            <div className="rounded-[28px] bg-white/12 p-5 backdrop-blur">
              <p className="text-sm text-orange-100">Aksi cepat</p>
              <Button asChild variant="secondary" className="mt-3">
                <Link href="/activities/new">Tambah Aktivitas</Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          label="Total Aktivitas"
          value={summary.totalActivities.toString()}
          hint="Semua sesi olahraga yang tercatat."
          icon={<Trophy className="size-5" />}
        />
        <StatsCard
          label="Total Jarak"
          value={formatDistance(summary.totalDistance)}
          hint="Akumulasi jarak tempuh olahraga."
          icon={<Route className="size-5" />}
        />
        <StatsCard
          label="Total Durasi"
          value={formatDuration(summary.totalDuration)}
          hint="Total waktu latihan Anda."
          icon={<Timer className="size-5" />}
        />
        <StatsCard
          label="Total Kalori"
          value={formatCalories(summary.totalCalories)}
          hint="Estimasi kalori yang terbakar."
          icon={<Flame className="size-5" />}
        />
      </div>

      <RecentActivities activities={activities} />
    </div>
  );
}
