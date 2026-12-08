import * as projectService from "../services/project.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listProjects = asyncHandler(async (req, res) => {
  const projects = await projectService.listProjects({
    category: typeof req.query.category === "string" ? req.query.category : undefined,
    featured: typeof req.query.featured === "string" ? req.query.featured : undefined,
  });
  res.json({ success: true, data: projects });
});

export const getProjectBySlug = asyncHandler(async (req, res) => {
  const project = await projectService.getProjectBySlug(String(req.params.slug));
  res.json({ success: true, data: project });
});

export const createProject = asyncHandler(async (req, res) => {
  const created = await projectService.createProject(req.body);
  res.status(201).json({ success: true, data: created });
});

export const updateProject = asyncHandler(async (req, res) => {
  const updated = await projectService.updateProject(String(req.params.id), req.body);
  res.json({ success: true, data: updated });
});

export const deleteProject = asyncHandler(async (req, res) => {
  await projectService.deleteProject(String(req.params.id));
  res.json({ success: true, message: "Project deleted" });
});
