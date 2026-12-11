import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { deleteMeController, getMeController } from "./user.controller.js";

const router = Router();

router.get("/me", authenticate, getMeController);
router.delete("/me", authenticate, deleteMeController);

export default router;
