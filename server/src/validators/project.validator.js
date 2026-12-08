import { z } from "zod";

const projectBody = z.object({
  title: z.string().min(1).max(150),
  slug: z
    .string()
    .min(1)
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only"),
  summary: z.string().min(1).max(300),
  description: z.string().optional().default(""),
  role: z.string().optional().default("Solo"),
  duration: z.string().optional().default(""),
  techStack: z.array(z.string()).optional().default([]),
  features: z.array(z.string()).optional().default([]),
  metrics: z
    .array(z.object({ label: z.string().min(1), value: z.string().min(1) }))
    .optional()
    .default([]),
  architectureImage: z.string().optional().default(""),
  images: z
    .array(
      z.object({
        url: z.string().min(1),
        publicId: z.string().optional().default(""),
        caption: z.string().optional().default(""),
      })
    )
    .optional()
    .default([]),
  liveUrl: z.string().optional().default(""),
  githubUrl: z.string().optional().default(""),
  videoUrl: z.string().optional().default(""),
  caseStudy: z
    .object({
      problem: z.string().optional().default(""),
      solution: z.string().optional().default(""),
      decisions: z.array(z.string()).optional().default([]),
      challenges: z.array(z.string()).optional().default([]),
      result: z.string().optional().default(""),
    })
    .optional()
    .default({ problem: "", solution: "", decisions: [], challenges: [], result: "" }),
  category: z.enum(["fullstack", "frontend", "backend", "other"]).optional().default("fullstack"),
  featured: z.boolean().optional().default(false),
  order: z.coerce.number().int().optional().default(0),
});

export const createProjectSchema = z.object({ body: projectBody });
export const updateProjectSchema = z.object({ body: projectBody.partial() });
