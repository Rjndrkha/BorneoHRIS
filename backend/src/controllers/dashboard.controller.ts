import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware.js";
import * as dashboardService from "../services/dashboard.service.js";

export const getStats = async (req: AuthRequest, res: Response) => {
  try {
    const { id, role } = req.user!;
    
    if (role === "HR_ADMIN") {
      const data = await dashboardService.getHRDashboardStats();
      return res.json(data);
    } else {
      const data = await dashboardService.getEmployeeDashboardStats(id);
      return res.json(data);
    }
  } catch (error) {
    res.status(500).json({ message: "Gagal memuat data dashboard" });
  }
};
