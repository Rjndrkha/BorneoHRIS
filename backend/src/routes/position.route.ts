import { Router } from "express";
import * as positionController from "../controllers/position.controller.js";
import { verifyToken, authorizeRole } from "../middleware/auth.middleware.js";

const router = Router();
router.use(verifyToken, authorizeRole(["HR_ADMIN"]));

router.get("/", positionController.getPositions);
router.post("/", positionController.addPosition);
router.delete("/:id", positionController.removePosition);

export default router;
