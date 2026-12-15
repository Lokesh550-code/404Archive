import * as z from "zod";
export const updateMeValidator = z.strictObject({
    username: z.string().trim().toLowerCase().optional(),
});
