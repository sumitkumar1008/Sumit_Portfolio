import * as skillService from "../services/skill.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listSkills = asyncHandler(async (_req, res) => {
  const skills = await skillService.listSkills();
  res.json({ success: true, data: skills });
});

export const createSkill = asyncHandler(async (req, res) => {
  const created = await skillService.createSkill(req.body);
  res.status(201).json({ success: true, data: created });
});

export const updateSkill = asyncHandler(async (req, res) => {
  const updated = await skillService.updateSkill(String(req.params.id), req.body);
  res.json({ success: true, data: updated });
});

export const deleteSkill = asyncHandler(async (req, res) => {
  await skillService.deleteSkill(String(req.params.id));
  res.json({ success: true, message: "Skill deleted" });
});
