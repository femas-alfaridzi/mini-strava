import { createActivityAction } from "@/actions/activity-actions";
import { ActivityForm } from "@/components/activities/activity-form";

export default function NewActivityPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.22em] text-[#FC4C02]">New Activity</p>
        <h1 className="mt-2 font-heading text-5xl uppercase tracking-[0.08em] text-zinc-950">
          Tambah Aktivitas
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-500">
          Catat sesi lari atau bersepeda baru agar statistik dashboard Anda selalu terbarui.
        </p>
      </div>
      <ActivityForm
        title="Form Aktivitas Baru"
        description="Isi informasi aktivitas olahraga dengan lengkap."
        submitLabel="Simpan Aktivitas"
        pendingLabel="Menyimpan..."
        action={createActivityAction}
      />
    </div>
  );
}
