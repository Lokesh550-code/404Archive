import mongoose from "mongoose";
import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { getMeSubmission } from "./submission.service.js";
import { ApiError } from "../../utils/ApiError.js";
import { ApiResponse } from "../../utils/ApiResponse.js";

export const getMeSubmissionController = asyncHandler(
  async (req: Request, res: Response) => {
    const { sub } = req.user ?? {};

    if (typeof sub !== "string") {
      throw new ApiError(400, "Invalid user id");
    }

    if (!mongoose.isValidObjectId(sub)) {
      throw new ApiError(400, "Invalid user id");
    }

    const submissions = await getMeSubmission(sub);

    res
      .status(200)
      .json(
        new ApiResponse(200, "Fetched submissions successfully", submissions),
      );
  },
);
