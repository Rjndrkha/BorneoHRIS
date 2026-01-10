# HRIS Citra Borneo - Sistem Manajemen Karyawan

# By Rajendra Rakha Arya Prabaswara

Sistem HRIS sederhana untuk manajemen karyawan, absensi, dan pengajuan cuti.

## Fitur Utama

- **Role-Based Access Control (RBAC)**: Admin HR dan Karyawan.
- **Manajemen Karyawan**: CRUD data karyawan dengan relasi Departemen & Jabatan.
- **Sistem Absensi**: Pencatatan kehadiran harian dengan status (Hadir, Izin, Sakit).
- **Pengajuan Cuti**: Form pengajuan cuti dengan validasi tanggal (no backdate).
- **Export Data**: Export daftar karyawan ke format CSV.

## Teknologi Utama

- **Frontend**: React (Vite), Tailwind CSS, Ant Design.
- **Backend**: Node.js, Express, TypeScript.
- **Database**: PostgreSQL / MySQL dengan Prisma ORM.

## Instruksi Instalasi

- Node.js (v18 ke atas)
- Database (PostgreSQL (Via Docker))

### 1. Persiapan Backend

1. Masuk ke folder backend: `cd backend`.
2. Install dependensi: `npm install`.
3. Buat file `.env` dan sesuaikan `DATABASE_URL` , `JWT_SECRET` , `PORT`.
4. Jalankan migrasi database: `npx prisma migrate dev`.
5. Jalankan server: `npm run dev`.

### 2. Persiapan Frontend

1. Masuk ke folder frontend: `cd frontend`.
2. Install dependensi: `npm install`.
3. Jalankan aplikasi: `npm run dev`.
4. Buka di browser: `http://localhost:5173`.

Dokumentasi API (Endpoints)

1. Semua endpoint API diawali dengan /api
2. Memerlukan header Authorization: Bearer <token> kecuali untuk login.

🔐 Autentikasi

1. POST /auth/login - Login user (Karyawan/HR).
2. GET /auth/me - Mendapatkan profil user saat ini.

👥 Karyawan (Admin HR Only)

1. GET /employees - List semua karyawan (mendukung search).
2. POST /employees - Tambah karyawan baru.
3. PUT /employees/:id - Edit data karyawan.
4. DELETE /employees/:id - Hapus data karyawan.
5. GET /employees/export - Export daftar karyawan ke CSV.

Kehadiran & Absensi

1. POST /attendance/checkin - Melakukan absensi (Hadir/Izin/Sakit).
2. GET /attendance/history - Riwayat absensi.

Karyawan: Hanya melihat datanya sendiri.
HR: Bisa melihat semua & filter per user (?userId=...) atau tanggal (?date=...).

3. GET /attendance/export - Export rekap absensi ke CSV.

Pengajuan Cuti

1. GET /leaves - List pengajuan cuti (HR melihat semua, Karyawan melihat milik sendiri).
2. POST /leaves - Pengajuan cuti baru (Hanya Karyawan).
3. PATCH /leaves/:id/status - Update status Approve/Reject (Hanya HR).
4. GET /leaves/export - Export rekap cuti ke CSV.

## Contoh Pengunaan

curl -X POST http://localhost:3001/api/auth/login \
 -H "Content-Type: application/json" \
 -d '{"email": "admin@hris.com", "password": "password123"}'

---
