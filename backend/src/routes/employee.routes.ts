import { Router } from "express";
import { authorizeRole, verifyToken } from "../middleware/auth.middleware.js";
import * as employeeController from "../controllers/employee.controller.js";

const router = Router();

router.use(verifyToken, authorizeRole(["HR_ADMIN"]));

router.get("/", employeeController.getEmployees);
router.post("/", employeeController.addEmployee);
router.put("/:id", employeeController.editEmployee);
router.delete("/:id", employeeController.removeEmployee);

router.get("/export", employeeController.exportEmployeesCSV);

export default router;
