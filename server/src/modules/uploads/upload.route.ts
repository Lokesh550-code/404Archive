import express from "express";
import { accountStatusCheck } from "../../middlewares/accountStatus.middleware.js";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { upload } from "../../services/multer.service.js";
import {
  deleteAvatarController,
  uploadAvatarController,
} from "./upload.controller.js";

const router = express.Router();

router.post(
  "/avatar",
  authenticate,
  accountStatusCheck,
  upload.single("avatarImage"),
  uploadAvatarController,
);

router.delete(
  "/avatar",
  authenticate,
  accountStatusCheck,
  deleteAvatarController,
);

export default router;
