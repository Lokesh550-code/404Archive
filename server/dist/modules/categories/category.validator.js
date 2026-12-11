import * as z from "zod";
export const createCategoryValidator = z.strictObject({
    name: z
        .string()
        .trim()
        .toLowerCase()
        .min(5, "Name cannot be less than 5 characters")
        .max(128)
        .max(128, "Name cannot exceed more than 128 characters"),
    description: z
        .string()
        .trim()
        .min(25, "Description cannot be less than 25 characters")
        .max(600, "Description cannot exceed more than 600 characters")
        .optional(),
});
export const updateCategoryValidator = z.strictObject({
    name: z
        .string()
        .trim()
        .toLowerCase()
        .min(5, "Name cannot be less than 5 characters")
        .max(128)
        .max(128, "Name cannot exceed more than 128 characters")
        .optional(),
    description: z
        .string()
        .trim()
        .min(25, "Description cannot be less than 25 characters")
        .max(600, "Description cannot exceed more than 600 characters")
        .optional(),
    isActive: z.boolean().optional(),
});
