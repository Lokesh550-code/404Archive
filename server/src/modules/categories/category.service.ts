import { categoryModel } from "../../models/category.model.js";
import { categoryUpdate } from "../../types/categoryUpdate.js";
import { ApiError } from "../../utils/ApiError.js";

export const createCategory = async (name: string, description?: string) => {
  const slug = name
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9\s-]/g, " ")
    .replace(/[\s-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (slug === "") {
    throw new ApiError(400, "Invalid slug");
  }

  const category = await categoryModel.create({
    name,
    description,
    slug,
  });

  return category;
};

export const getCategories = async () => {
  const categories = await categoryModel.find();

  return categories;
};

export const getCategory = async (id: string) => {
  const category = await categoryModel.findById(id);

  if (!category) {
    throw new ApiError(404, "Category not found");
  }

  return category;
};

export const deleteCategory = async (id: string) => {
  const category = await categoryModel.deleteOne({ _id: id });

  if (!category) {
    throw new ApiError(404, "Category not found");
  }

  return category;
};

export const updateCategory = async (id: string, update: categoryUpdate) => {
  const updatedCategory = await categoryModel.findOneAndUpdate(
    { _id: id },
    { $set: update },
    { new: true },
  );

  if (!updatedCategory) {
    throw new ApiError(500, "Unable to update category. Try again  later");
  }

  return updatedCategory;
};
