import { Router } from "express";
import * as leaveController from "../controllers/leave.controller.js";
import { verifyToken, authorizeRole } from "../middleware/auth.middleware.js";

const router = Router();

router.use(verifyToken);

router.get("/", leaveController.getAllLeaves);
router.post("/request", leaveController.requestLeave);

router.patch(
  "/:id/status",
  authorizeRole(["HR_ADMIN"]),
  leaveController.approveLeave
);

router.get(
  "/export",
  verifyToken,
  authorizeRole(["HR_ADMIN"]),
  leaveController.exportLeavesCSV
);

export default router;
