import { Types } from "mongoose";
import * as z from "zod";
const objectIdSchema = z
    .string()
    .refine(Types.ObjectId.isValid, "Invalid ObjectId")
    .transform((id) => new Types.ObjectId(id));
export const createExhibitValidationSchema = z.strictObject({
    categories: z.array(objectIdSchema).optional(),
    name: z
        .string()
        .min(5, "Website name cannot be less then 5 characters")
        .trim(),
});
export const updateExhibitStatusValidationSchema = z.strictObject({
    status: z.enum(["hidden", "published"]),
});
export const updateExhibitValidationSchema = z
    .strictObject({
    title: z
        .string()
        .trim()
        .min(5, "Title cannot be less than 5 characters")
        .max(128, "Title cannot exceed more than 128 characters")
        .optional(),
    description: z
        .string()
        .trim()
        .min(25, "Description cannot be less than 25 characters")
        .max(600, "Description cannot exceed more than 600 characters")
        .optional(),
    websiteName: z
        .string()
        .trim()
        .max(128, "Website name cannot exceed more than 128 characters")
        .min(5, "Website name cannot be less then 5 characters")
        .optional(),
    websiteURL: z.url({ protocol: /^https?$/ }).optional(),
    categories: z
        .array(objectIdSchema)
        .max(3, "At max 3 categories are allowed")
        .optional()
        .refine((arr) => new Set(arr).size === arr?.length, {
        message: "Duplicate categories are not allowed",
    }),
    status: z.enum(["hidden", "published"]).optional(),
})
    .refine((data) => data.categories !== undefined ||
    data.status !== undefined ||
    data.websiteURL !== undefined ||
    data.websiteName !== undefined ||
    data.description !== undefined ||
    data.title !== undefined, { message: "At least one field is required" });
