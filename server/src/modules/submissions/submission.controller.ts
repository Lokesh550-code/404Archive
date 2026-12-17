import mongoose, { isValidObjectId } from "mongoose";
import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import {
  createSubmision,
  deleteSubmission,
  getMeSubmission,
  getSubmission,
  updateSubmission,
} from "./submission.service.js";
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

export const getSubmissionController = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params ?? {};

    if (typeof id !== "string") {
      throw new ApiError(400, "Invalid submission Id");
    }

    if (!mongoose.isValidObjectId(id)) {
      throw new ApiError(400, "Invalid submission id");
    }

    const submission = await getSubmission(id);

    res
      .status(200)
      .json(
        new ApiResponse(200, "Submission fetched successfully", submission),
      );
  },
);

export const createSubmisionController = asyncHandler(
  async (req: Request, res: Response) => {
    const data = res.locals.validatedData ?? {};
    if (!data) {
      throw new ApiError(400, "Invalid data");
    }
    const file = req.file;
    const { sub } = req.user ?? {};
    if (!sub) {
      throw new ApiError(400, "Invalid user Id");
    }

    const submission = await createSubmision(data, sub, file);

    res
      .status(200)
      .json(
        new ApiResponse(200, "Submission created successfully", submission),
      );
  },
);

export const deleteSubmissionController = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params ?? {};
    const { sub } = req.user ?? {};

    if (!id || typeof id !== "string" || !isValidObjectId(id)) {
      throw new ApiError(400, "Invalid submission id");
    }

    if (!sub || typeof sub !== "string" || !isValidObjectId(sub)) {
      throw new ApiError(400, "Invalid user id");
    }

    await deleteSubmission(id, sub);

    res
      .status(200)
      .json(new ApiResponse(200, "Submission deleted successfully"));
  },
);

export const updateSubmissionController = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params ?? {};
    const { sub } = req.user ?? {};

    const file = req.file;
    const data = res.locals.validatedData ?? {};

    if (!id || typeof id !== "string" || !isValidObjectId(id)) {
      throw new ApiError(400, "Invalid submission id");
    }

    if (!sub || typeof sub !== "string" || !isValidObjectId(sub)) {
      throw new ApiError(400, "Invalid user id");
    }

    if (!data) {
      throw new ApiError(400, "Invalid data fields");
    }

    const updatedSubmission = await updateSubmission(data, sub, id, file);

    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          "submission updatedSuccessfully",
          updatedSubmission,
        ),
      );
  },
);
