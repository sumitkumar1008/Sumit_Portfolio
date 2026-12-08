import { z } from "zod";

const skillBody = z.object({
  name: z.string().min(1).max(80),
  category: z.string().min(1).max(80),
  proficiency: z.enum(["daily", "comfortable", "learning"]).default("comfortable"),
  icon: z.string().optional().default(""),
  order: z.coerce.number().int().optional().default(0),
});

export const createSkillSchema = z.object({ body: skillBody });
export const updateSkillSchema = z.object({ body: skillBody.partial() });
