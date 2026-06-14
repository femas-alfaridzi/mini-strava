import { Card, CardContent } from "@/components/ui/card";

type StatsCardProps = {
  label: string;
  value: string;
  hint: string;
  icon: React.ReactNode;
};

export function StatsCard({ label, value, hint, icon }: StatsCardProps) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="flex items-start justify-between p-6">
        <div className="space-y-2">
          <p className="text-sm text-zinc-500">{label}</p>
          <p className="font-heading text-4xl uppercase tracking-[0.08em] text-zinc-950">
            {value}
          </p>
          <p className="text-xs text-zinc-500">{hint}</p>
        </div>
        <div className="rounded-2xl bg-orange-50 p-3 text-[#FC4C02]">{icon}</div>
      </CardContent>
    </Card>
  );
}
