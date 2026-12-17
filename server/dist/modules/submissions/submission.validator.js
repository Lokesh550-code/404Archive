import * as z from "zod";
export const createSubmisionValidationSchema = z.strictObject({
    title: z
        .string()
        .trim()
        .toLowerCase()
        .min(5, "Title must be at least 5 characters long")
        .max(128, "Title must be at less than 128 characters long"),
    description: z
        .string()
        .trim()
        .min(25, "Description must be at least 25 characters long")
        .max(600, "Description must be less than 600 characters long"),
    websiteURL: z.url(),
    recomendedCategories: z.array(z.string()).optional(),
});
export const updatedSubmissionValidationSchema = z.strictObject({
    title: z
        .string()
        .trim()
        .toLowerCase()
        .min(5, "Title must be at least 5 characters long")
        .max(128, "Title must be at less than 128 characters long")
        .optional(),
    description: z
        .string()
        .trim()
        .min(25, "Description must be at least 25 characters long")
        .max(600, "Description must be less than 600 characters long")
        .optional(),
});
