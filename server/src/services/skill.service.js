import Skill from "../models/Skill.js";
import { createHttpError } from "../middleware/error.js";

export const listSkills = async () => {
  return Skill.find().sort({ category: 1, order: 1, name: 1 }).lean();
};

export const createSkill = async (data) => {
  return Skill.create(data);
};

export const updateSkill = async (id, data) => {
  const updated = await Skill.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  }).lean();
  if (!updated) {
    throw createHttpError(404, "Skill not found");
  }
  return updated;
};

export const deleteSkill = async (id) => {
  const deleted = await Skill.findByIdAndDelete(id).lean();
  if (!deleted) {
    throw createHttpError(404, "Skill not found");
  }
  return deleted;
};
