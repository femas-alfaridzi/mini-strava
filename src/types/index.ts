export type ActivityType = "RUNNING" | "CYCLING";

export type ActionState = {
  success?: boolean;
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

export type DashboardSummary = {
  totalActivities: number;
  totalDistance: number;
  totalDuration: number;
  totalCalories: number;
};

export type MonthlyStat = {
  month: string;
  activityCount: number;
  distance: number;
};
