import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware.js";
import {
  deleteMeController,
  getMeController,
  updatedMeController,
} from "./user.controller.js";
import { accountStatusCheck } from "../../middlewares/accountStatus.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { upload } from "../../services/multer.service.js";
import { updateMeValidator } from "./user.validator.js";

const router = Router();

router.get("/me", authenticate, getMeController);
router.delete("/me", authenticate, deleteMeController);
router.patch(
  "/me",
  authenticate,
  accountStatusCheck,
  upload.single("avatarImage"),
  validate(updateMeValidator, "body"),
  updatedMeController,
);

export default router;
