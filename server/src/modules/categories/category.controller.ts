import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import {
  createCategory,
  deleteCategory,
  getCategories,
  getCategory,
  updateCategory,
} from "./category.service.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { ApiError } from "../../utils/ApiError.js";

export const createCategoryController = asyncHandler(
  async (req: Request, res: Response) => {
    const { name, description } = res.locals.validatedData;

    const category = await createCategory(name, description);

    res
      .status(201)
      .json(new ApiResponse(201, "Category created successfully", category));
  },
);

export const getCategoriesController = asyncHandler(
  async (req: Request, res: Response) => {
    const categories = await getCategories();

    res
      .status(200)
      .json(
        new ApiResponse(200, "Categories fetched successfully", categories),
      );
  },
);

export const getCategoryController = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params ?? {};

    if (!id || typeof id !== "string") {
      throw new ApiError(400, "Invalid category id");
    }

    const category = await getCategory(id);

    res
      .status(200)
      .json(new ApiResponse(200, "Fetched category sucessfully", category));
  },
);

export const deleteCategoryController = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params ?? {};

    if (!id || typeof id !== "string") {
      throw new ApiError(400, "Invalid category id");
    }

    const category = await deleteCategory(id);

    res
      .status(200)
      .json(new ApiResponse(200, "Category deleted successfully", category));
  },
);

export const updateCategoryController = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    if (typeof id !== "string") {
      throw new ApiError(400, "Invalid or missing category Id");
    }
    const updateCategoryObject = res.locals.validatedData ?? {};

    if (!updateCategoryObject) {
      throw new ApiError(400, "Invalid update fields");
    }

    const updatedCategory = await updateCategory(id, updateCategoryObject);

    res
      .status(200)
      .json(
        new ApiResponse(200, "Category updated successfully", updatedCategory),
      );
  },
);
