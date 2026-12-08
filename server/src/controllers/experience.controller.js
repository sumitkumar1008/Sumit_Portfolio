import * as experienceService from "../services/experience.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listExperiences = asyncHandler(async (_req, res) => {
  const items = await experienceService.listExperiences();
  res.json({ success: true, data: items });
});

export const createExperience = asyncHandler(async (req, res) => {
  const created = await experienceService.createExperience(req.body);
  res.status(201).json({ success: true, data: created });
});

export const updateExperience = asyncHandler(async (req, res) => {
  const updated = await experienceService.updateExperience(String(req.params.id), req.body);
  res.json({ success: true, data: updated });
});

export const deleteExperience = asyncHandler(async (req, res) => {
  await experienceService.deleteExperience(String(req.params.id));
  res.json({ success: true, message: "Experience deleted" });
});
