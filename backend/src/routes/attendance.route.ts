import { Router } from "express";
import * as attendanceController from "../controllers/attendance.controller.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = Router();
router.use(verifyToken); 

router.post("/check-in", attendanceController.submitAttendance);
router.get("/history", attendanceController.getHistory);

export default router;
