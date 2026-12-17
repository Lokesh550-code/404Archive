import express from "express";
import { authenticate } from "../../middlewares/auth.middleware.js";
import {
  createSubmisionController,
  getMeSubmissionController,
  getSubmissionController,
} from "./submission.controller.js";
import { accountStatusCheck } from "../../middlewares/accountStatus.middleware.js";
import { upload } from "../../services/multer.service.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { createSubmisionValidationSchema } from "./submission.validator.js";

const router = express.Router();

router.get("/me", authenticate, getMeSubmissionController);
router.get("/:id", authenticate, getSubmissionController);
router.post(
  "/",
  authenticate,
  accountStatusCheck,
  upload.single("previewImage"),
  validate(createSubmisionValidationSchema, "body"),
  createSubmisionController,
);

export default router;
