# Mini Strava

Aplikasi web full-stack sederhana bergaya Strava untuk mencatat aktivitas olahraga, memantau progres, dan melihat statistik bulanan.

## Stack

- Next.js 15 App Router
- TypeScript strict mode
- Tailwind CSS
- Shadcn/UI
- Prisma ORM
- PostgreSQL
- Auth.js / NextAuth Credentials
- Chart.js
- Zod validation

## Fitur

- Register, login, logout, dan session management
- Dashboard ringkasan aktivitas
- CRUD aktivitas olahraga
- Halaman profil pengguna
- Statistik aktivitas per bulan
- API routes dan server actions
- Seed data demo

## Setup

1. Install dependency

```bash
npm install
```

2. Salin environment

```bash
copy .env.example .env
```

3. Isi `DATABASE_URL`, `NEXTAUTH_URL`, dan `NEXTAUTH_SECRET` di file `.env`

4. Generate Prisma Client

```bash
npm run db:generate
```

5. Jalankan migrasi database

```bash
npm run db:migrate
```

6. Jalankan seed data demo

```bash
npm run db:seed
```

7. Jalankan development server

```bash
npm run dev
```

## Akun Demo

- Email: `demo@ministrava.dev`
- Password: `password123`

## Script

- `npm run dev` menjalankan development server
- `npm run build` build production app
- `npm run start` menjalankan hasil build
- `npm run lint` cek lint
- `npm run check` cek TypeScript
- `npm run db:generate` generate Prisma Client
- `npm run db:migrate` jalankan migrasi Prisma
- `npm run db:seed` isi seed data

## Struktur Folder

```text
.
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.ts
├── src/
│   ├── actions/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   ├── prisma/
│   └── types/
├── .env.example
└── README.md
```

## Catatan

- Session menggunakan Credentials Provider dan JWT strategy.
- Protected routes berada di route group `(protected)`.
- Statistik bulanan dihitung di server dan divisualisasikan dengan Chart.js.
