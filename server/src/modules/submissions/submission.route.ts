import express from "express";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { getMeSubmissionController } from "./submission.controller.js";

const router = express.Router();

router.get("/me", authenticate, getMeSubmissionController);

export default router;
