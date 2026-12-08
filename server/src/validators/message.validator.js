import { z } from "zod";

export const createMessageSchema = z.object({
  body: z.object({
    name: z.string().min(2, "Name must be at least 2 characters").max(80),
    email: z.string().email("Please enter a valid email address"),
    contact: z.string().max(40, "Contact info must be under 40 characters").optional().default(""),
    message: z.string().min(10, "Message must be at least 10 characters").max(2000),
  }),
});

export const updateMessageSchema = z.object({
  body: z.object({
    read: z.boolean(),
  }),
});
