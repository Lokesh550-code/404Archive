import express from "express";
import { authenticate } from "../../middlewares/auth.middleware.js";
import {
  getMeSubmissionController,
  getSubmissionController,
} from "./submission.controller.js";

const router = express.Router();

router.get("/me", authenticate, getMeSubmissionController);
router.get("/:id", authenticate, getSubmissionController);

export default router;
