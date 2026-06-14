import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Activity } from "@prisma/client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate, formatDistance, formatDuration } from "@/lib/utils";

type RecentActivitiesProps = {
  activities: Activity[];
};

export function RecentActivities({ activities }: RecentActivitiesProps) {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle>Aktivitas Terbaru</CardTitle>
          <CardDescription>Lihat 5 aktivitas terakhir yang baru Anda catat.</CardDescription>
        </div>
        <Link
          href="/activities"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#FC4C02]"
        >
          Lihat semua
          <ArrowUpRight className="size-4" />
        </Link>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.length ? (
          activities.map((activity) => (
            <div
              key={activity.id}
              className="flex flex-col gap-3 rounded-3xl border border-zinc-200 p-4 md:flex-row md:items-center md:justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <Badge>{activity.activityType === "RUNNING" ? "Running" : "Cycling"}</Badge>
                  <p className="text-xs text-zinc-500">{formatDate(activity.date)}</p>
                </div>
                <Link
                  href={`/activities/${activity.id}`}
                  className="text-base font-semibold text-zinc-950 transition hover:text-[#FC4C02]"
                >
                  {activity.title}
                </Link>
              </div>
              <div className="flex gap-6 text-sm text-zinc-600">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-400">Jarak</p>
                  <p>{formatDistance(activity.distance)}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-400">Durasi</p>
                  <p>{formatDuration(activity.duration)}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-3xl border border-dashed border-zinc-200 px-5 py-8 text-sm text-zinc-500">
            Belum ada aktivitas. Tambahkan aktivitas pertama Anda untuk melihat insight.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
