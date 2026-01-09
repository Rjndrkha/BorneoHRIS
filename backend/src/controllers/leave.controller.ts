import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware.js";
import * as leaveService from "../services/leave.service.js";

export const requestLeave = async (req: AuthRequest, res: Response) => {
  try {
    const formattedData = {
      startDate: new Date(req.body.startDate),
      endDate: new Date(req.body.endDate),
      reason: req.body.reason,
    };

    const checkLeaveRequest = await leaveService.CheckExistingPendingLeave(
      req.user!.id
    );

    if (checkLeaveRequest) {
      return res.status(400).json({
        message:
          "Tidak Dapat mengajukan cuti kembali karena masih ada pengajuan cuti yang tertunda.",
      });
    }

    const data = await leaveService.createLeaveRequest(
      req.user!.id,
      formattedData
    );
    res.status(201).json({ message: "Pengajuan cuti berhasil dikirim", data });
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: error });
  }
};

export const approveLeave = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // APPROVED atau REJECTED
    const data = await leaveService.updateLeaveStatus(id, status);
    res.json({ message: `Cuti telah di-${status}`, data });
  } catch (error) {
    res.status(400).json({ message: "Gagal memproses cuti" });
  }
};

export const getAllLeaves = async (req: AuthRequest, res: Response) => {
  const role = req.user!.role;
  const data = await leaveService.getLeaves(
    role === "KARYAWAN" ? req.user!.id : undefined
  );
  res.json(data);
};
