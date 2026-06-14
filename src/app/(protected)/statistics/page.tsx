import { MonthlyCharts } from "@/components/statistics/monthly-charts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getMonthlyStats, requireUser } from "@/lib/data";

export default async function StatisticsPage() {
  const user = await requireUser();
  const stats = await getMonthlyStats(user.id);

  const activeMonths = stats.filter((item) => item.activityCount > 0).length;
  const totalDistance = stats.reduce((sum, item) => sum + item.distance, 0);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.22em] text-[#FC4C02]">Statistics</p>
        <h1 className="mt-2 font-heading text-5xl uppercase tracking-[0.08em] text-zinc-950">
          Statistik Bulanan
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-500">
          Pahami konsistensi latihan dan total jarak tempuh Anda sepanjang tahun ini.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Bulan Aktif</CardTitle>
            <CardDescription>Jumlah bulan yang memiliki aktivitas tercatat.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-heading text-5xl uppercase tracking-[0.08em] text-zinc-950">
              {activeMonths}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Total Jarak Tahunan</CardTitle>
            <CardDescription>Akumulasi jarak dari seluruh aktivitas tahun ini.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-heading text-5xl uppercase tracking-[0.08em] text-zinc-950">
              {totalDistance.toFixed(1)} km
            </p>
          </CardContent>
        </Card>
      </div>

      <MonthlyCharts stats={stats} />
    </div>
  );
}
