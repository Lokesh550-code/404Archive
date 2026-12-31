import express from "express";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { accountStatusCheck } from "../../middlewares/accountStatus.middleware.js";
import { authorize } from "../../middlewares/authorize.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import {
  createExhibitValidationSchema,
  updateExhibitStatusValidationSchema,
  updateExhibitValidationSchema,
} from "./exhibit.validator.js";
import {
  createExhibitController,
  updateExhibitController,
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

router.patch(
  "/:id",
  authenticate,
  accountStatusCheck,
  authorize(["admin", "moderator"]),
  validate(updateExhibitValidationSchema, "body"),
  updateExhibitController,
);

export default router;
