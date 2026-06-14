import { ActivitiesList } from "@/components/activities/activities-list";
import { getAllActivities, requireUser } from "@/lib/data";

export default async function ActivitiesPage() {
  const user = await requireUser();
  const activities = await getAllActivities(user.id);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.22em] text-[#FC4C02]">Activity Management</p>
        <h1 className="mt-2 font-heading text-5xl uppercase tracking-[0.08em] text-zinc-950">
          Kelola Aktivitas
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-500">
          Tambah, ubah, hapus, dan lihat detail seluruh aktivitas olahraga Anda.
        </p>
      </div>
      <ActivitiesList activities={activities} />
    </div>
  );
}
