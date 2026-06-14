import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, FileText, Flame, Route, Timer } from "lucide-react";

import { DeleteActivityButton } from "@/components/activities/delete-activity-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getActivityById, requireUser } from "@/lib/data";
import { formatCalories, formatDate, formatDistance, formatDuration } from "@/lib/utils";

type ActivityDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ActivityDetailPage({ params }: ActivityDetailPageProps) {
  const user = await requireUser();
  const { id } = await params;
  const activity = await getActivityById(user.id, id);

  if (!activity) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Badge>{activity.activityType === "RUNNING" ? "Running" : "Cycling"}</Badge>
            <p className="text-sm text-zinc-500">{formatDate(activity.date)}</p>
          </div>
          <h1 className="mt-3 font-heading text-5xl uppercase tracking-[0.08em] text-zinc-950">
            {activity.title}
          </h1>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="secondary">
            <Link href={`/activities/${activity.id}/edit`}>Edit Aktivitas</Link>
          </Button>
          <DeleteActivityButton activityId={activity.id} />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Jarak",
            value: formatDistance(activity.distance),
            icon: <Route className="size-5" />,
          },
          {
            label: "Durasi",
            value: formatDuration(activity.duration),
            icon: <Timer className="size-5" />,
          },
          {
            label: "Kalori",
            value: formatCalories(activity.calories),
            icon: <Flame className="size-5" />,
          },
          {
            label: "Tanggal",
            value: formatDate(activity.date),
            icon: <CalendarDays className="size-5" />,
          },
        ].map((item) => (
          <Card key={item.label}>
            <CardContent className="p-6">
              <div className="mb-3 inline-flex rounded-2xl bg-orange-50 p-3 text-[#FC4C02]">
                {item.icon}
              </div>
              <p className="text-xs uppercase tracking-[0.18em] text-zinc-400">{item.label}</p>
              <p className="mt-2 text-lg font-semibold text-zinc-950">{item.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="size-5 text-[#FC4C02]" />
            Catatan Aktivitas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-7 text-zinc-600">
            {activity.notes || "Tidak ada catatan tambahan untuk aktivitas ini."}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
