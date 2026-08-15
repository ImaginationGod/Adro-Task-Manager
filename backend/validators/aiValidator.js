import { z } from "zod";

export const breakdownSchema = z.object({
    title: z
        .string()
        .trim()
        .min(1, "Task title is required")
        .max(200),

    description: z
        .string()
        .trim()
        .max(2000)
        .optional()
        .default("")
});