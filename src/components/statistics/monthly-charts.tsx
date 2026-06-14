"use client";

import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js";
import { Bar, Line } from "react-chartjs-2";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useChartTheme } from "@/hooks/use-chart-theme";
import type { MonthlyStat } from "@/types";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
);

type MonthlyChartsProps = {
  stats: MonthlyStat[];
};

export function MonthlyCharts({ stats }: MonthlyChartsProps) {
  const theme = useChartTheme();
  const labels = stats.map((item) => item.month);
  const sharedOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: theme.axis,
        },
      },
      y: {
        ticks: {
          color: theme.axis,
        },
        grid: {
          color: theme.grid,
        },
      },
    },
  };

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Aktivitas per Bulan</CardTitle>
          <CardDescription>Jumlah sesi olahraga yang Anda lakukan setiap bulan.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <Bar
              data={{
                labels,
                datasets: [
                  {
                    label: "Aktivitas",
                    data: stats.map((item) => item.activityCount),
                    backgroundColor: theme.primary,
                    borderRadius: 16,
                  },
                ],
              }}
              options={sharedOptions}
            />
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Total Jarak per Bulan</CardTitle>
          <CardDescription>
            Akumulasi jarak tempuh untuk melihat tren progres latihan Anda.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <Line
              data={{
                labels,
                datasets: [
                  {
                    label: "Jarak",
                    data: stats.map((item) => Number(item.distance.toFixed(1))),
                    borderColor: theme.primary,
                    backgroundColor: theme.primarySoft,
                    fill: true,
                    tension: 0.4,
                  },
                ],
              }}
              options={sharedOptions}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
