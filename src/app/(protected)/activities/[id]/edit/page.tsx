import { notFound } from "next/navigation";

import { updateActivityAction } from "@/actions/activity-actions";
import { ActivityForm } from "@/components/activities/activity-form";
import { getActivityById, requireUser } from "@/lib/data";

type EditActivityPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditActivityPage({ params }: EditActivityPageProps) {
  const user = await requireUser();
  const { id } = await params;
  const activity = await getActivityById(user.id, id);

  if (!activity) {
    notFound();
  }

  const updateAction = updateActivityAction.bind(null, activity.id);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.22em] text-[#FC4C02]">Edit Activity</p>
        <h1 className="mt-2 font-heading text-5xl uppercase tracking-[0.08em] text-zinc-950">
          Ubah Aktivitas
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-500">
          Perbarui data aktivitas agar dashboard dan statistik tetap akurat.
        </p>
      </div>
      <ActivityForm
        title="Edit Aktivitas"
        description="Perbarui field yang dibutuhkan lalu simpan perubahan."
        submitLabel="Simpan Perubahan"
        pendingLabel="Memperbarui..."
        action={updateAction}
        initialData={activity}
      />
    </div>
  );
}
