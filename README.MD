# HRIS Citra Borneo - Sistem Manajemen Karyawan
Oleh: Rajendra Rakha Arya Prabaswara

Sistem Manajemen Sumber Daya Manusia (HRIS) terintegrasi untuk pengelolaan data karyawan, absensi harian, dan pengajuan cuti secara efisien.

## Fitur Utama

* Role-Based Access Control (RBAC): Pembatasan akses berdasarkan peran Admin HR dan Karyawan.
* Manajemen Karyawan: Fitur operasional lengkap (CRUD) dengan integrasi relasi Departemen dan Jabatan.
* Sistem Absensi: Pencatatan kehadiran harian dengan klasifikasi status Hadir, Izin, dan Sakit.
* Pengajuan Cuti: Modul pengajuan cuti dengan validasi tanggal (mencegah pengisian tanggal lampau).
* Ekspor Data: Fitur konversi data karyawan, absensi, dan cuti ke dalam format CSV.

## Teknologi Utama

* Frontend: React (Vite), Tailwind CSS, Ant Design.
* Backend: Node.js, Express, TypeScript.
* Database: PostgreSQL / MySQL melalui Prisma ORM.
* Authentifikasi: JWT TOKEN.

## Instruksi Instalasi

Prasyarat Sistem:
* Node.js (v18 ke atas)
* Database (PostgreSQL disarankan melalui Docker)

### 1. Persiapan Backend

1.  Masuk ke direktori backend: `cd backend`
2.  Instalasi dependensi: `npm install`
3.  Konfigurasi file `.env` dan sesuaikan variabel berikut:
    * `DATABASE_URL`
    * `JWT_SECRET`
    * `PORT`
4.  Jalankan migrasi database: `npx prisma migrate dev`
5.  Jalankan server pengembangan: `npm run dev`

### 2. Persiapan Frontend

1.  Masuk ke direktori frontend: `cd frontend`
2.  Instalasi dependensi: `npm install`
3.  Jalankan aplikasi: `npm run dev`
4.  Akses melalui peramban pada alamat: `http://localhost:5173`

---

## Dokumentasi API (Endpoints)

Ketentuan Umum:
1.  Semua endpoint API diawali dengan prefiks `/api`
2.  Memerlukan Header `Authorization: Bearer <token>` untuk semua permintaan kecuali pada endpoint login.

### Autentikasi
* `POST /auth/login`: Login pengguna (Karyawan/HR).

### Manajemen Karyawan (Khusus Admin HR)
* `GET /employees`: Mengambil daftar seluruh karyawan.
* `POST /employees`: Menambahkan data karyawan baru.
* `PUT /employees/:id`: Memperbarui data karyawan berdasarkan ID.
* `DELETE /employees/:id`: Menghapus data karyawan berdasarkan ID.
* `GET /employees/export`: Mengekspor daftar karyawan ke format CSV.

### Manajemen departments (Khusus Admin HR)
* `GET /departments`: Mengambil daftar seluruh departments.
* `POST /departments`: Menambahkan daftar seluruh departments.

### Manajemen Posisi (Khusus Admin HR)
* `GET /positions`: Mengambil daftar seluruh positions.
* `POST /positions`: Menambahkan daftar seluruh positions.
* `DELETE /positions/:id`: Menghapus daftar seluruh positions.

### Kehadiran dan Absensi
* `POST /attendance/check-in`: Mencatat kehadiran (Hadir/Izin/Sakit).
* `GET /attendance/history`: Mengambil riwayat absensi.
    * Karyawan: Akses terbatas pada data pribadi.
    * HR: Akses penuh dengan fitur filter pengguna (`?userId=...`) atau tanggal (`?date=...`).
* `GET /attendance/export`: Mengekspor rekap absensi ke format CSV. (Khusus Admin HR)

### Pengajuan Cuti
* `GET /leaves`: Mengambil daftar pengajuan cuti (HR melihat seluruh data, Karyawan melihat data pribadi).
* `POST /leaves/request`: Mengirimkan pengajuan cuti baru (Khusus Karyawan).
* `PATCH /leaves/:id/status`: Memperbarui status pengajuan (Approve/Reject - Khusus HR).
* `GET /leaves/export`: Mengekspor rekap cuti ke format CSV (Approve/Reject - Khusus HR).

### Dashboard
* `GET /dashboard`: Menampilkan data Dashboard.

## Dokumentasi TEST SCENARION ( JEST ) 
* `npm run test`: Menjalankan seluruh skenario pengujian otomatis menggunakan Jest.

---

## Contoh Penggunaan API

Otentikasi melalui cURL:

```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@hris.com", "password": "password123"}'

curl -X GET "http://localhost:3001/api/dashboard" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json"
