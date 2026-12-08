import Project from "../models/Project.js";
import { createHttpError } from "../middleware/error.js";

export const listProjects = async (filters = {}) => {
  const query = {};
  if (filters.category && ["fullstack", "frontend", "backend", "other"].includes(filters.category)) {
    query.category = filters.category;
  }
  if (filters.featured === "true") {
    query.featured = true;
  } else if (filters.featured === "false") {
    query.featured = false;
  }
  return Project.find(query).sort({ order: 1, createdAt: -1 }).lean();
};

export const getProjectBySlug = async (slug) => {
  const project = await Project.findOne({ slug: slug.toLowerCase() }).lean();
  if (!project) {
    throw createHttpError(404, "Project not found");
  }
  return project;
};

export const createProject = async (data) => {
  return Project.create(data);
};

export const updateProject = async (id, data) => {
  const updated = await Project.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  }).lean();
  if (!updated) {
    throw createHttpError(404, "Project not found");
  }
  return updated;
};

export const deleteProject = async (id) => {
  const deleted = await Project.findByIdAndDelete(id).lean();
  if (!deleted) {
    throw createHttpError(404, "Project not found");
  }
  return deleted;
};
