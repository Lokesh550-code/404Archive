import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { createCategory } from "./category.service.js";
import { ApiResponse } from "../../utils/ApiResponse.js";

export const createCategoryController = asyncHandler(
  async (req: Request, res: Response) => {
    const { name, description } = res.locals.validatedData;

    const category = await createCategory(name, description);

    res
      .status(201)
      .json(new ApiResponse(201, "Category created successfully", category));
  },
);
