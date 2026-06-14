## 1. Gambaran Produk
Mini Strava adalah aplikasi web untuk mencatat, memantau, dan menganalisis aktivitas olahraga pribadi seperti lari dan bersepeda dalam satu dashboard yang sederhana.
- Produk ini membantu pengguna menyimpan histori olahraga, melihat progres bulanan, dan memahami ringkasan performa dengan antarmuka modern bergaya Strava.
- Nilai utama produk adalah pengalaman tracking aktivitas yang cepat, personal, responsif, dan mudah dipahami untuk pengguna individu.

## 2. Fitur Inti

### 2.1 Peran Pengguna
| Peran | Metode Registrasi | Hak Akses Inti |
|------|-------------------|----------------|
| Pengguna | Registrasi email dan password | Mengelola akun sendiri, membuat dan mengelola aktivitas, melihat dashboard, statistik, dan profil |

### 2.2 Modul Fitur
1. **Halaman Landing / Auth**: pengantar produk, form register, form login, CTA utama.
2. **Dashboard**: ringkasan statistik total, kartu metrik utama, daftar aktivitas terbaru.
3. **Aktivitas**: daftar aktivitas, filter sederhana, tambah aktivitas, edit aktivitas, hapus aktivitas, lihat detail aktivitas.
4. **Statistik**: grafik aktivitas per bulan dan total jarak per bulan.
5. **Profil**: identitas pengguna, email, foto profil, total aktivitas, ringkasan akun.

### 2.3 Detail Halaman
| Nama Halaman | Nama Modul | Deskripsi Fitur |
|-----------|-------------|-----------------|
| Landing / Auth | Hero section | Menjelaskan manfaat Mini Strava, CTA ke register atau login |
| Landing / Auth | Form register | Input nama, email, password, validasi Zod, submit aman |
| Landing / Auth | Form login | Login email dan password, validasi error, redirect ke dashboard |
| Dashboard | Kartu statistik | Menampilkan total aktivitas, total jarak, total durasi, total kalori |
| Dashboard | Aktivitas terbaru | Menampilkan 5 aktivitas terbaru milik pengguna |
| Dashboard | Ringkasan cepat | Menampilkan insight aktivitas dan CTA tambah aktivitas |
| Aktivitas | Tabel / cards aktivitas | Menampilkan semua aktivitas pengguna secara responsif |
| Aktivitas | Form aktivitas | Input title, activityType, date, distance, duration, calories, notes |
| Aktivitas | Detail aktivitas | Menampilkan seluruh informasi aktivitas dengan aksi edit dan hapus |
| Aktivitas | Aksi CRUD | Tambah, ubah, hapus data melalui server actions dan route handler |
| Statistik | Grafik aktivitas per bulan | Menghitung jumlah aktivitas per bulan dan menampilkannya dalam chart |
| Statistik | Grafik total jarak per bulan | Menghitung total distance per bulan dan menampilkannya dalam chart |
| Profil | Kartu profil | Menampilkan nama, email, foto profil, tanggal bergabung |
| Profil | Ringkasan akun | Menampilkan total aktivitas dan identitas akun |

## 3. Proses Inti
Alur utama dimulai dari pengguna baru yang mendaftar menggunakan email dan password, lalu login untuk masuk ke dashboard pribadi. Setelah autentikasi berhasil, pengguna dapat membuat aktivitas olahraga pertama, memperbarui atau menghapus aktivitas, dan melihat perubahan total statistik di dashboard serta halaman statistik. Pengguna juga dapat membuka halaman profil untuk melihat ringkasan akun dan total aktivitas yang sudah dicatat.

```mermaid
flowchart TD
    A["Pengguna membuka aplikasi"] --> B["Memilih register atau login"]
    B --> C["Autentikasi berhasil"]
    C --> D["Masuk ke dashboard"]
    D --> E["Tambah aktivitas baru"]
    E --> F["Data aktivitas tersimpan di database"]
    F --> G["Dashboard dan statistik diperbarui"]
    D --> H["Lihat daftar aktivitas"]
    H --> I["Edit atau hapus aktivitas"]
    I --> G
    D --> J["Buka halaman profil"]
```

## 4. Desain Antarmuka Pengguna
### 4.1 Gaya Desain
- Warna utama: orange `#FC4C02`, warna pendukung charcoal gelap, putih hangat, abu lembut.
- Gaya tombol: rounded modern, solid orange untuk CTA utama, outline netral untuk aksi sekunder.
- Tipografi: heading tegas dan sporty, body font bersih untuk keterbacaan tinggi.
- Gaya layout: desktop-first dengan sidebar atau topbar, kartu statistik modular, tabel adaptif menjadi card stack pada mobile.
- Gaya ikon: ikon sederhana bernuansa olahraga dan progress, konsisten dengan komponen Shadcn/UI.

### 4.2 Ringkasan Desain Halaman
| Nama Halaman | Nama Modul | Elemen UI |
|-----------|-------------|-----------|
| Landing / Auth | Hero section | Latar gradien halus, headline tegas, CTA orange, ilustrasi statistik olahraga |
| Landing / Auth | Form autentikasi | Card modern, input Shadcn, validasi inline, pesan error jelas |
| Dashboard | Kartu statistik | Card dengan aksen orange, ikon per metrik, angka besar, micro-copy ringkas |
| Dashboard | Aktivitas terbaru | List card/tabel dengan badge tipe aktivitas dan metadata |
| Aktivitas | Form aktivitas | Grid form responsif, date picker native, select activityType, textarea notes |
| Aktivitas | Daftar aktivitas | Tabel desktop, kartu mobile, tombol edit/hapus yang jelas |
| Statistik | Grafik | Card chart dengan legend, label bulanan, fallback empty state |
| Profil | Header profil | Avatar besar, nama, email, badge total aktivitas, summary card |

### 4.3 Responsivitas
- Pendekatan desktop-first sesuai instruksi skill, lalu diadaptasi ke tablet dan mobile.
- Navigasi berubah menjadi layout yang lebih ringkas pada layar kecil.
- Tabel aktivitas berubah menjadi daftar card pada mobile untuk meningkatkan keterbacaan.
- Tombol aksi utama tetap mudah dijangkau pada perangkat sentuh.
