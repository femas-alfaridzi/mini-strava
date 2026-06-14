## 1. Desain Arsitektur
```mermaid
flowchart LR
    A["Frontend Next.js App Router"] --> B["Server Actions dan Route Handlers"]
    B --> C["Lapisan Auth.js"]
    B --> D["Prisma ORM"]
    D --> E["PostgreSQL"]
    A --> F["Komponen Client untuk Chart.js"]
    C --> E
```

## 2. Deskripsi Teknologi
- Frontend: Next.js 15 App Router + React 19 + TypeScript strict mode + Tailwind CSS + Shadcn/UI
- Backend: Next.js Route Handlers + Server Actions
- Autentikasi: Auth.js / NextAuth dengan Credentials Provider dan session management
- ORM: Prisma ORM
- Database: PostgreSQL
- Validasi: Zod
- Visualisasi: Chart.js dengan `react-chartjs-2`
- State/UI: React Server Components sebagai default, Client Components hanya untuk form interaktif dan chart
- Inisialisasi: `create-next-app` dengan struktur `src/`

## 3. Definisi Rute
| Rute | Tujuan |
|------|--------|
| / | Landing page dan akses cepat ke login/register |
| /login | Halaman login pengguna |
| /register | Halaman registrasi pengguna |
| /dashboard | Ringkasan statistik dan aktivitas terbaru |
| /activities | Daftar seluruh aktivitas pengguna |
| /activities/new | Form tambah aktivitas |
| /activities/[id] | Detail aktivitas |
| /activities/[id]/edit | Form edit aktivitas |
| /statistics | Grafik aktivitas bulanan dan total jarak |
| /profile | Profil pengguna |
| /api/auth/[...nextauth] | Endpoint Auth.js |

## 4. Definisi API
### 4.1 Tipe TypeScript Inti
```ts
export type ActivityType = "RUNNING" | "CYCLING";

export interface ActivityInput {
  title: string;
  activityType: ActivityType;
  date: string;
  distance: number;
  duration: number;
  calories: number;
  notes?: string;
}

export interface DashboardSummary {
  totalActivities: number;
  totalDistance: number;
  totalDuration: number;
  totalCalories: number;
}
```

### 4.2 Route Handlers
| Endpoint | Method | Tujuan |
|----------|--------|--------|
| /api/auth/[...nextauth] | GET/POST | Menangani login, session, dan logout Auth.js |
| /api/activities | GET | Mengambil daftar aktivitas pengguna yang login |
| /api/activities | POST | Menambah aktivitas baru |
| /api/activities/[id] | GET | Mengambil detail satu aktivitas |
| /api/activities/[id] | PATCH | Mengubah aktivitas |
| /api/activities/[id] | DELETE | Menghapus aktivitas |
| /api/statistics/monthly | GET | Mengambil agregasi statistik per bulan |

### 4.3 Skema Request / Response
```ts
type CreateActivityRequest = ActivityInput;

type ActivityResponse = {
  id: string;
  userId: string;
  title: string;
  activityType: "RUNNING" | "CYCLING";
  date: string;
  distance: number;
  duration: number;
  calories: number;
  notes: string | null;
  createdAt: string;
};
```

## 5. Diagram Arsitektur Server
```mermaid
flowchart TD
    A["App Router Page"] --> B["Server Action atau Route Handler"]
    B --> C["Auth Guard"]
    C --> D["Service Utility di lib"]
    D --> E["Prisma Client"]
    E --> F["PostgreSQL"]
```

## 6. Model Data
### 6.1 Definisi Model Data
```mermaid
erDiagram
    USER ||--o{ ACTIVITY : "memiliki"

    USER {
        string id PK
        string name
        string email UK
        string password
        string image
        datetime createdAt
    }

    ACTIVITY {
        string id PK
        string userId FK
        string title
        string activityType
        datetime date
        float distance
        int duration
        int calories
        string notes
        datetime createdAt
    }
```

### 6.2 Definisi DDL
```sql
CREATE TABLE "User" (
  "id" TEXT PRIMARY KEY,
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL UNIQUE,
  "password" TEXT NOT NULL,
  "image" TEXT,
  "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Activity" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "activityType" TEXT NOT NULL,
  "date" TIMESTAMP NOT NULL,
  "distance" DOUBLE PRECISION NOT NULL,
  "duration" INTEGER NOT NULL,
  "calories" INTEGER NOT NULL,
  "notes" TEXT,
  "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Activity_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "User"("id")
    ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX "Activity_userId_idx" ON "Activity"("userId");
CREATE INDEX "Activity_date_idx" ON "Activity"("date");
CREATE INDEX "Activity_userId_date_idx" ON "Activity"("userId", "date");
```

## 7. Struktur Folder Target
```text
src/
├── app/
├── components/
├── lib/
├── actions/
├── prisma/
├── hooks/
├── types/
```

## 8. Keputusan Teknis Inti
- Gunakan Server Components untuk halaman data-heavy seperti dashboard, daftar aktivitas, detail, statistik, dan profil.
- Gunakan Client Components hanya untuk form, chart, dan interaksi UI yang memerlukan state browser.
- Semua operasi mutasi utama disediakan lewat Server Actions, dengan route handlers tambahan agar output proyek tetap lengkap sesuai permintaan.
- Password disimpan menggunakan hashing `bcryptjs`.
- Proteksi rute dilakukan pada layout atau helper auth server-side.
- Revalidasi cache menggunakan `revalidatePath` setelah mutasi CRUD.
- Query statistik bulanan dihitung di server agar performa client tetap ringan.
