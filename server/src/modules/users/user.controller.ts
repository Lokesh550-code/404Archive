import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { deleteMe, getMe, updateMe } from "./user.service.js";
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

export const updatedMeController = asyncHandler(
  async (req: Request, res: Response) => {
    const { username } = res.locals.validatedData ?? {};
    const { sub } = req.user ?? {};
    const avatarImage = req.file;

    if (typeof sub !== "string") {
      throw new ApiError(401, "Invalid userId");
    }

    if (username === undefined && !avatarImage) {
      throw new ApiError(400, "At least one field is required");
    }
    const updatedUser = await updateMe(sub, avatarImage, username);

    res
      .status(200)
      .json(
        new ApiResponse(200, "User profile updated successfully", updatedUser),
      );
  },
);
