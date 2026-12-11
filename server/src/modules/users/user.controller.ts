import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { deleteMe, getMe } from "./user.service.js";
import { ApiError } from "../../utils/ApiError.js";
import { ApiResponse } from "../../utils/ApiResponse.js";

export const getMeController = asyncHandler(
  async (req: Request, res: Response) => {
    const { sub } = req.user ?? {};

    if (typeof sub !== "string") {
      throw new ApiError(401, "Invalid userId");
    }

    const user = await getMe(sub);

    res
      .status(200)
      .json(new ApiResponse(200, "User fetched successfully", user));
  },
);

export const deleteMeController = asyncHandler(
  async (req: Request, res: Response) => {
    const { sub } = req.user ?? {};

    if (typeof sub !== "string") {
      throw new ApiError(401, "Invalid userId");
    }

    const user = await deleteMe(sub);

    res
      .status(200)
      .json(new ApiResponse(200, "User deleted successfully", user));
  },
);
