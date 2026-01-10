import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware.js";
import * as attendanceService from "../services/attendance.service.js";
import { convertToCSV } from "lib/csv.helper.js";

export const submitAttendance = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id; 
    const { status } = req.body;

    if (!["HADIR", "SAKIT", "IZIN"].includes(status)) {
      return res.status(400).json({ message: "Status absensi tidak valid" });
    }

    const data = await attendanceService.logAttendance(userId, status);
    res.status(201).json({ message: "Absensi berhasil dicatat", data });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const getHistory = async (req: AuthRequest, res: Response) => {
  try {
    const role = req.user!.role;
    const authUserId = req.user!.id;
    const { userId: queryUserId, date } = req.query;

    let targetUserId: string | undefined;

    if (role === "KARYAWAN") {
      targetUserId = authUserId;
    } else if (role === "HR_ADMIN") {
      targetUserId = queryUserId as string;
    }

    const data = await attendanceService.getAttendanceHistory(
      targetUserId,
      date as string
    );

    res.json(data);
  } catch (error) {
    console.error("Error Get History:", error);
    res.status(500).json({ message: "Gagal mengambil riwayat absensi" });
  }
};

export const exportAttendanceCSV = async (req: AuthRequest, res: Response) => {
  try {
    const history = await attendanceService.getAttendanceHistory();

    const mappedData = history.map((att) => ({
      Tanggal: att.date.toISOString().split("T")[0],
      Nama: att.user.name,
      Status: att.status,
      Departemen: att.user.department?.name || "-",
    }));

    const fields = ["Tanggal", "Nama", "Status", "Departemen"];
    const csv = convertToCSV(mappedData, fields);

    res.header("Content-Type", "text/csv");
    res.attachment("rekap-absensi.csv");
    return res.send(csv);
  } catch (error) {
    res.status(500).json({ message: "Gagal ekspor CSV" });
  }
};
