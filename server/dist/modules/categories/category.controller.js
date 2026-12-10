import { asyncHandler } from "../../utils/asyncHandler.js";
import { createCategory, deleteCategory, getCategories, getCategory, } from "./category.service.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { ApiError } from "../../utils/ApiError.js";
export const createCategoryController = asyncHandler(async (req, res) => {
    const { name, description } = res.locals.validatedData;
    const category = await createCategory(name, description);
    res
        .status(201)
        .json(new ApiResponse(201, "Category created successfully", category));
});
export const getCategoriesController = asyncHandler(async (req, res) => {
    const categories = await getCategories();
    res
        .status(200)
        .json(new ApiResponse(200, "Categories fetched successfully", categories));
});
export const getCategoryController = asyncHandler(async (req, res) => {
    const { id } = req.params ?? {};
    if (!id || typeof id !== "string") {
        throw new ApiError(400, "Invalid category id");
    }
    const category = await getCategory(id);
    res
        .status(200)
        .json(new ApiResponse(200, "Fetched category sucessfully", category));
});
export const deleteCategoryController = asyncHandler(async (req, res) => {
    const { id } = req.params ?? {};
    if (!id || typeof id !== "string") {
        throw new ApiError(400, "Invalid category id");
    }
    const category = await deleteCategory(id);
    res
        .status(200)
        .json(new ApiResponse(200, "Category deleted successfully", category));
});
