import { z } from "zod";

export const updateProfileSchema = z.object({
  body: z.object({
    name: z.string().min(1).max(100),
    headline: z.string().min(1).max(200),
    pitch: z.string().min(1).max(400),
    bio: z.string().max(2000).optional(),
    avatar: z.string().optional(),
    resumeUrl: z.string().optional(),
    email: z.string().email().or(z.literal("")).optional(),
    location: z.string().max(120).optional(),
    availability: z.string().max(200).optional(),
    openToWork: z.boolean().optional(),
    quickFacts: z
      .array(z.object({ label: z.string().min(1), value: z.string().min(1) }))
      .optional(),
    socials: z
      .object({
        github: z.string().optional(),
        linkedin: z.string().optional(),
        x: z.string().optional(),
        leetcode: z.string().optional(),
      })
      .optional(),
    roles: z.array(z.string()).optional(),
  }),
});
