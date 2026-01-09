import { Router } from "express";
import { authorizeRole, verifyToken } from "middleware/auth.middleware.js";
import {
  getDepartments,
  addDepartment,
} from "../controllers/department.controller.js";

const router = Router();

// Proteksi HR Only
router.use(verifyToken, authorizeRole(["HR_ADMIN"]));

router.get("/", getDepartments);
router.post("/", addDepartment);

export default router;
