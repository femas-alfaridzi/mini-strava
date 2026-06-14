import { ProfileSummary } from "@/components/profile/profile-summary";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getDashboardSummary, requireUser } from "@/lib/data";
import { formatCalories, formatDistance, formatDuration } from "@/lib/utils";

export default async function ProfilePage() {
  const user = await requireUser();
  const summary = await getDashboardSummary(user.id);

  return (
    <div className="space-y-6">
      <ProfileSummary user={user} />

      <Card>
        <CardHeader>
          <CardTitle>Ringkasan Performa</CardTitle>
          <CardDescription>Snapshot singkat dari aktivitas olahraga Anda.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-5 md:grid-cols-4">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-zinc-400">Total aktivitas</p>
            <p className="mt-2 text-lg font-semibold text-zinc-950">
              {summary.totalActivities} sesi
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-zinc-400">Total jarak</p>
            <p className="mt-2 text-lg font-semibold text-zinc-950">
              {formatDistance(summary.totalDistance)}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-zinc-400">Total durasi</p>
            <p className="mt-2 text-lg font-semibold text-zinc-950">
              {formatDuration(summary.totalDuration)}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-zinc-400">Total kalori</p>
            <p className="mt-2 text-lg font-semibold text-zinc-950">
              {formatCalories(summary.totalCalories)}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
