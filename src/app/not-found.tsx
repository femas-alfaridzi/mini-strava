import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[linear-gradient(180deg,#fff7f2_0%,#ffffff_70%)] px-4 text-center">
      <p className="text-sm uppercase tracking-[0.24em] text-[#FC4C02]">404</p>
      <h1 className="mt-3 font-heading text-6xl uppercase tracking-[0.1em] text-zinc-950">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-4 max-w-md text-sm leading-7 text-zinc-500">
        Rute yang Anda tuju tidak tersedia atau aktivitas yang dicari sudah tidak ada.
      </p>
      <Link
        href="/dashboard"
        className="mt-8 inline-flex h-11 items-center rounded-full bg-[#FC4C02] px-6 text-sm font-semibold text-white"
      >
        Kembali ke Dashboard
      </Link>
    </main>
  );
}
