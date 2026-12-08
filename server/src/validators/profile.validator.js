import { z } from "zod";

export const updateProfileSchema = z.object({
  body: z.object({
    name: z.string().min(1).max(100),
    headline: z.string().min(1).max(200),
    pitch: z.string().min(1).max(400),
    bio: z.string().max(2000).optional().default(""),
    avatar: z.string().optional().default(""),
    resumeUrl: z.string().optional().default("/resume.pdf"),
    email: z.string().email().or(z.literal("")).optional().default(""),
    location: z.string().max(120).optional().default(""),
    availability: z.string().max(200).optional().default(""),
    openToWork: z.boolean().optional().default(true),
    quickFacts: z
      .array(z.object({ label: z.string().min(1), value: z.string().min(1) }))
      .optional()
      .default([]),
    socials: z
      .object({
        github: z.string().optional().default(""),
        linkedin: z.string().optional().default(""),
        x: z.string().optional().default(""),
        leetcode: z.string().optional().default(""),
      })
      .optional()
      .default({ github: "", linkedin: "", x: "", leetcode: "" }),
    roles: z.array(z.string()).optional().default([]),
  }),
});
