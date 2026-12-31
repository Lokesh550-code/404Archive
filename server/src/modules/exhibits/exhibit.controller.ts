import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { isValidObjectId } from "mongoose";
import { ApiError } from "../../utils/ApiError.js";
import {
  createExhibit,
  updateExhibit,
  updateExhibitStatus,
} from "./exhibit.service.js";
import { ApiResponse } from "../../utils/ApiResponse.js";

export const createExhibitController = asyncHandler(
  async (req: Request, res: Response) => {
    const { sub } = req.user ?? {};
    const { id } = req.params;
    const { categories, name } = res.locals.validatedData;

    if (!sub || typeof sub !== "string") {
      throw new ApiError(400, "Invalid user id");
    }

    if (!id || typeof id !== "string") {
      throw new ApiError(400, "Invalid submission id");
    }

    const exhibit = await createExhibit(sub, id, name, categories);

    res
      .status(201)
      .json(new ApiResponse(201, "Exhibit creation successfully", exhibit));
  },
);

export const updateExhibitStatusController = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params ?? {};
    const { status } = res.locals.validatedData ?? {};

    if (!id || typeof id !== "string") {
      throw new ApiError(400, "Invalid exhibit id");
    }

    if (!status) {
      throw new ApiError(400, "Invalid status");
    }

    const updatedExhibit = await updateExhibitStatus(id, status);

    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          "Exhibit status updated successfully",
          updatedExhibit,
        ),
      );
  },
);

export const updateExhibitController = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params ?? {};
    const data = res.locals.validatedData ?? {};

    if (!id || typeof id !== "string") {
      throw new ApiError(400, "Invalid exhibit id");
    }

    if (!data) {
      throw new ApiError(400, "Invalid data");
    }

    const updatedExhibit = await updateExhibit(data, id);

    res
      .status(200)
      .json(
        new ApiResponse(200, "Exhibit updated successfully", updatedExhibit),
      );
  },
);
