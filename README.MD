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

### 1. Persiapan Backend
1. Masuk ke folder backend: `cd backend`.
2. Install dependensi: `npm install`.
3. Buat file `.env` dan sesuaikan `DATABASE_URL` serta `JWT_SECRET`.
4. Jalankan migrasi database: `npx prisma migrate dev`.
5. Jalankan server: `npm run dev`.

### 2. Persiapan Frontend
1. Masuk ke folder frontend: `cd frontend`.
2. Install dependensi: `npm install`.
3. Jalankan aplikasi: `npm run dev`.
4. Buka di browser: `http://localhost:5173`.

---