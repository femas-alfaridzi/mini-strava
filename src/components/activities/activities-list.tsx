import Link from "next/link";
import type { Activity } from "@prisma/client";
import { ArrowUpRight, Flame, Route, Timer } from "lucide-react";

import { DeleteActivityButton } from "@/components/activities/delete-activity-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCalories, formatDate, formatDistance, formatDuration } from "@/lib/utils";

type ActivitiesListProps = {
  activities: Activity[];
};

export function ActivitiesList({ activities }: ActivitiesListProps) {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle>Semua Aktivitas</CardTitle>
          <CardDescription>
            Kelola seluruh aktivitas olahraga Anda dalam satu tempat.
          </CardDescription>
        </div>
        <Button asChild>
          <Link href="/activities/new">Tambah Aktivitas</Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.length ? (
          activities.map((activity) => (
            <div
              key={activity.id}
              className="rounded-[28px] border border-zinc-200 bg-white p-5 transition hover:border-orange-200 hover:shadow-md"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge>{activity.activityType === "RUNNING" ? "Running" : "Cycling"}</Badge>
                    <p className="text-xs text-zinc-500">{formatDate(activity.date)}</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-950">{activity.title}</h3>
                    <p className="mt-1 max-w-2xl text-sm text-zinc-500">
                      {activity.notes || "Tidak ada catatan tambahan untuk aktivitas ini."}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/activities/${activity.id}`}>
                      Detail
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="secondary" size="sm">
                    <Link href={`/activities/${activity.id}/edit`}>Edit</Link>
                  </Button>
                  <DeleteActivityButton activityId={activity.id} />
                </div>
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-3">
                <div className="rounded-2xl bg-zinc-50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-zinc-400">
                    <Route className="size-4" />
                    Jarak
                  </div>
                  <p className="text-base font-semibold text-zinc-950">
                    {formatDistance(activity.distance)}
                  </p>
                </div>
                <div className="rounded-2xl bg-zinc-50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-zinc-400">
                    <Timer className="size-4" />
                    Durasi
                  </div>
                  <p className="text-base font-semibold text-zinc-950">
                    {formatDuration(activity.duration)}
                  </p>
                </div>
                <div className="rounded-2xl bg-zinc-50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-zinc-400">
                    <Flame className="size-4" />
                    Kalori
                  </div>
                  <p className="text-base font-semibold text-zinc-950">
                    {formatCalories(activity.calories)}
                  </p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-[28px] border border-dashed border-zinc-200 px-5 py-10 text-center">
            <p className="text-sm text-zinc-500">
              Belum ada aktivitas yang tersimpan. Tambahkan aktivitas pertama sekarang.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
