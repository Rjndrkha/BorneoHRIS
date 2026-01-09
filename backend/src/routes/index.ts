import { Router } from "express";
import authRoutes from "./auth.route.js";
import employeeRoutes from "./employee.routes.js";
import departmentRoutes from "./department.route.js";
import attendanceRoutes from "./attendance.route.js";
import leaveRoutes from "./leave.route.js";
import dashboardRoutes from "./dashboard.route.js";
import positionRoutes from "./position.route.js";

const router = Router();

router.use("/auth", authRoutes);

router.use("/employees", employeeRoutes);
router.use("/departments", departmentRoutes);
router.use("/positions", positionRoutes);

router.use("/attendance", attendanceRoutes);
router.use("/leaves", leaveRoutes);

router.use("/dashboard", dashboardRoutes);

export default router;
