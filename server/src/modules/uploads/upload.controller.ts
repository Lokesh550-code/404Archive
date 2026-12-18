import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiError } from "../../utils/ApiError.js";
import { deleteAvatar, uploadAvatar } from "./upload.service.js";
import { ApiResponse } from "../../utils/ApiResponse.js";

export const uploadAvatarController = asyncHandler(
  async (req: Request, res: Response) => {
    const avatarImage = req.file;
    const { sub } = req.user ?? {};

    if (!avatarImage) {
      throw new ApiError(400, "Invalid exhibit image");
    }

    if (!sub) {
      throw new ApiError(400, "Invalid user Id");
    }

    const updatedUser = await uploadAvatar(avatarImage, sub);

    res
      .status(201)
      .json(new ApiResponse(201, "Image uploaded successfully", updatedUser));
  },
);

export const deleteAvatarController = asyncHandler(
  async (req: Request, res: Response) => {
    const { sub } = req.user ?? {};

    if (!sub) {
      throw new ApiError(400, "Invalid user id");
    }

    if (typeof sub !== "string") {
      throw new ApiError(400, "Invalid user id");
    }

    const user = await deleteAvatar(sub);

    res
      .status(200)
      .json(new ApiResponse(200, "Avatar deleted successfully", user));
  },
);
