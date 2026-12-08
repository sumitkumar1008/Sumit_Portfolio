import { z } from "zod";

const experienceBody = z.object({
  role: z.string().min(1).max(150),
  company: z.string().min(1).max(150),
  type: z.enum(["job", "internship", "freelance", "education"]).default("job"),
  startDate: z.string().min(1).max(40),
  endDate: z.string().max(40).optional().default(""),
  current: z.boolean().optional().default(false),
  location: z.string().max(120).optional().default(""),
  bullets: z.array(z.string()).optional().default([]),
  techUsed: z.array(z.string()).optional().default([]),
  certificateUrl: z.string().optional().default(""),
  order: z.coerce.number().int().optional().default(0),
});

export const createExperienceSchema = z.object({ body: experienceBody });
export const updateExperienceSchema = z.object({ body: experienceBody.partial() });
