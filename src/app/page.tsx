import Link from "next/link";
import { ArrowRight, Bike, Flame, Route, Timer } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(252,76,2,0.25),transparent_28%),linear-gradient(180deg,#fff6f1_0%,#ffffff_65%)]">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-8 lg:px-8">
        <header className="flex items-center justify-between">
          <div>
            <p className="font-heading text-3xl uppercase tracking-[0.16em] text-zinc-950">
              Mini Strava
            </p>
            <p className="text-sm text-zinc-500">Catat progres olahraga Anda setiap hari.</p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/login"
              className="inline-flex h-11 items-center rounded-full border border-zinc-200 px-5 text-sm font-medium text-zinc-800 transition hover:bg-white"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="inline-flex h-11 items-center rounded-full bg-[#FC4C02] px-5 text-sm font-medium text-white shadow-lg shadow-orange-200 transition hover:bg-[#e64502]"
            >
              Register
            </Link>
          </div>
        </header>

        <div className="grid flex-1 gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FC4C02]">
              Inspired by Strava
            </div>
            <div className="space-y-5">
              <h1 className="max-w-3xl font-heading text-6xl uppercase leading-none tracking-[0.08em] text-zinc-950 sm:text-7xl">
                Track your miles. Own your momentum.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-zinc-600">
                Mini Strava membantu Anda mencatat lari dan bersepeda, melihat total
                aktivitas, mengelola riwayat olahraga, dan memahami progres bulanan dari
                satu dashboard yang ringkas.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#FC4C02] px-6 text-sm font-semibold text-white shadow-xl shadow-orange-200 transition hover:bg-[#e64502]"
              >
                Mulai Gratis
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex h-12 items-center justify-center rounded-full border border-zinc-200 bg-white px-6 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-50"
              >
                Lihat Dashboard
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: "Jarak", value: "94.3 km", icon: <Route className="size-5" /> },
                { label: "Durasi", value: "9j 18m", icon: <Timer className="size-5" /> },
                { label: "Kalori", value: "4,210", icon: <Flame className="size-5" /> },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-[28px] border border-white/70 bg-white/80 p-5 shadow-[0_24px_60px_-35px_rgba(24,24,27,0.28)] backdrop-blur"
                >
                  <div className="mb-4 inline-flex rounded-2xl bg-orange-50 p-3 text-[#FC4C02]">
                    {item.icon}
                  </div>
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-400">{item.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-zinc-950">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -rotate-6 rounded-[36px] bg-[#FC4C02]" />
            <div className="relative rounded-[36px] border border-white/70 bg-zinc-950 p-6 text-white shadow-2xl">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-orange-200">
                    Performance Snapshot
                  </p>
                  <h2 className="mt-2 font-heading text-4xl uppercase tracking-[0.1em]">
                    Weekly Focus
                  </h2>
                </div>
                <div className="rounded-3xl bg-white/10 p-4 text-orange-300">
                  <Bike className="size-8" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-[28px] bg-white/6 p-5">
                  <p className="text-sm text-zinc-300">Recent activity</p>
                  <p className="mt-2 text-xl font-semibold">Sunset Ride • 42.7 km</p>
                  <p className="mt-1 text-sm text-zinc-400">125 menit • 980 kkal</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[28px] bg-white/6 p-5">
                    <p className="text-sm text-zinc-300">Total activity</p>
                    <p className="mt-3 font-heading text-5xl uppercase tracking-[0.08em] text-orange-300">
                      24
                    </p>
                  </div>
                  <div className="rounded-[28px] bg-white/6 p-5">
                    <p className="text-sm text-zinc-300">Consistency</p>
                    <p className="mt-3 font-heading text-5xl uppercase tracking-[0.08em] text-orange-300">
                      82%
                    </p>
                  </div>
                </div>
                <div className="rounded-[28px] border border-white/10 p-5">
                  <p className="text-sm text-zinc-300">
                    Dashboard lengkap, CRUD aktivitas, statistik bulanan, dan profil pengguna
                    siap diakses setelah login.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
