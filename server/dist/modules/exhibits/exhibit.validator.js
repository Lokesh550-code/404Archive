import { Types } from "mongoose";
import * as z from "zod";
const objectIdSchema = z
    .string()
    .refine(Types.ObjectId.isValid, "Invalid ObjectId")
    .transform((id) => new Types.ObjectId(id));
export const createExhibitValidationSchema = z.strictObject({
    categories: z.array(objectIdSchema).optional(),
    name: z.string().trim(),
});
export const updateExhibitStatusValidationSchema = z.strictObject({
    status: z.enum(["hidden", "published"]),
});
