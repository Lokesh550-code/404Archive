import express from "express";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { accountStatusCheck } from "../../middlewares/accountStatus.middleware.js";
import { authorize } from "../../middlewares/authorize.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { createExhibitValidationSchema } from "./exhibit.validator.js";
import { createExhibitController } from "./exhibit.controller.js";

const router = express.Router();

router.post(
  "/:id",
  authenticate,
  accountStatusCheck,
  authorize(["admin", "moderator"]),
  validate(createExhibitValidationSchema, "body"),
  createExhibitController,
);

export default router;
