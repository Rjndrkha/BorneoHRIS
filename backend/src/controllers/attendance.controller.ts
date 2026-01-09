import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware.js";
import * as attendanceService from "../services/attendance.service.js";

export const submitAttendance = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id; // Diambil dari token JWT
    const { status } = req.body;
    const data = await attendanceService.logAttendance(userId, status);
    res.status(201).json({ message: "Absensi berhasil dicatat", data });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const getHistory = async (req: AuthRequest, res: Response) => {
  try {
    const role = req.user!.role;
    const userId = req.user!.id;

    // Jika Karyawan, hanya lihat miliknya sendiri. Jika HR, bisa lihat semua.
    const data = await attendanceService.getAttendanceHistory(
      role === "KARYAWAN" ? userId : undefined
    );
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Gagal mengambil riwayat absensi" });
  }
};
