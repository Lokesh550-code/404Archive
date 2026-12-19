import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { isValidObjectId } from "mongoose";
import { ApiError } from "../../utils/ApiError.js";
import { createExhibit } from "./exhibit.service.js";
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
