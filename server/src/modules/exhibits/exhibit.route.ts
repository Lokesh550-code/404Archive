import express from "express";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { accountStatusCheck } from "../../middlewares/accountStatus.middleware.js";
import { authorize } from "../../middlewares/authorize.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import {
  createExhibitValidationSchema,
  updateExhibitStatusValidationSchema,
} from "./exhibit.validator.js";
import {
  createExhibitController,
  updateExhibitStatusController,
} from "./exhibit.controller.js";

const router = express.Router();

router.post(
  "/:id",
  authenticate,
  accountStatusCheck,
  authorize(["admin", "moderator"]),
  validate(createExhibitValidationSchema, "body"),
  createExhibitController,
);

router.patch(
  "/:id/status",
  authenticate,
  accountStatusCheck,
  authorize(["admin", "moderator"]),
  validate(updateExhibitStatusValidationSchema, "body"),
  updateExhibitStatusController,
);

export default router;
