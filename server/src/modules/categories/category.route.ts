import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware.js";
import {
  createCategoryValidator,
  updateCategoryValidator,
} from "./category.validator.js";
import {
  createCategoryController,
  deleteCategoryController,
  getCategoriesController,
  getCategoryController,
  updateCategoryController,
} from "./category.controller.js";
import { authorize } from "../../middlewares/authorize.middleware.js";
import { authenticate } from "../../middlewares/auth.middleware.js";

const router = Router();

router.post(
  "/",
  authenticate,
  authorize(["admin"]),
  validate(createCategoryValidator, "body"),
  createCategoryController,
);

router.get("/", getCategoriesController);

router.get("/:id", getCategoryController);

router.delete(
  "/:id",
  authenticate,
  authorize(["admin"]),
  deleteCategoryController,
);

router.patch(
  "/:id",
  authenticate,
  authorize(["admin"]),
  validate(updateCategoryValidator, "body"),
  updateCategoryController,
);

export default router;
