import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import type { DashboardSummary, MonthlyStat } from "@/types";

function getMonthLabel(date: Date) {
  return new Intl.DateTimeFormat("id-ID", { month: "short" }).format(date);
}

export async function requireUser() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      createdAt: true,
      _count: {
        select: {
          activities: true,
        },
      },
    },
  });

  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function getDashboardSummary(userId: string): Promise<DashboardSummary> {
  const [count, aggregate] = await Promise.all([
    db.activity.count({ where: { userId } }),
    db.activity.aggregate({
      where: { userId },
      _sum: {
        distance: true,
        duration: true,
        calories: true,
      },
    }),
  ]);

  return {
    totalActivities: count,
    totalDistance: aggregate._sum.distance ?? 0,
    totalDuration: aggregate._sum.duration ?? 0,
    totalCalories: aggregate._sum.calories ?? 0,
  };
}

export async function getRecentActivities(userId: string) {
  return db.activity.findMany({
    where: { userId },
    orderBy: { date: "desc" },
    take: 5,
  });
}

export async function getAllActivities(userId: string) {
  return db.activity.findMany({
    where: { userId },
    orderBy: [{ date: "desc" }, { createdAt: "desc" }],
  });
}

export async function getActivityById(userId: string, activityId: string) {
  return db.activity.findFirst({
    where: {
      id: activityId,
      userId,
    },
  });
}

export async function getMonthlyStats(userId: string): Promise<MonthlyStat[]> {
  const year = new Date().getFullYear();
  const activities = await db.activity.findMany({
    where: {
      userId,
      date: {
        gte: new Date(`${year}-01-01T00:00:00.000Z`),
        lte: new Date(`${year}-12-31T23:59:59.999Z`),
      },
    },
    select: {
      date: true,
      distance: true,
    },
  });

  const seed = Array.from({ length: 12 }).map((_, index) => {
    const date = new Date(year, index, 1);
    return {
      month: getMonthLabel(date),
      activityCount: 0,
      distance: 0,
    };
  });

  for (const activity of activities) {
    const monthIndex = new Date(activity.date).getMonth();
    seed[monthIndex].activityCount += 1;
    seed[monthIndex].distance += activity.distance;
  }

  return seed;
}
