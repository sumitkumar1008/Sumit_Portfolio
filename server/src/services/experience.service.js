import Experience from "../models/Experience.js";
import { createHttpError } from "../middleware/error.js";

export const listExperiences = async () => {
  return Experience.find().sort({ order: 1, createdAt: -1 }).lean();
};

export const createExperience = async (data) => {
  return Experience.create(data);
};

export const updateExperience = async (id, data) => {
  const updated = await Experience.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  }).lean();
  if (!updated) {
    throw createHttpError(404, "Experience entry not found");
  }
  return updated;
};

export const deleteExperience = async (id) => {
  const deleted = await Experience.findByIdAndDelete(id).lean();
  if (!deleted) {
    throw createHttpError(404, "Experience entry not found");
  }
  return deleted;
};
