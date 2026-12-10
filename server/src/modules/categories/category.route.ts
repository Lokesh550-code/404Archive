import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware.js";
import { createCategoryValidator } from "./category.validator.js";
import {
  createCategoryController,
  deleteCategoryController,
  getCategoriesController,
  getCategoryController,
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

export default router;
