import { Router } from "express";
import * as projectController from "../../controllers/project.controller.js";
import { protect } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { createProjectSchema, updateProjectSchema } from "../../validators/project.validator.js";

const router = Router();

router.get("/", projectController.listProjects);
router.get("/:slug", projectController.getProjectBySlug);
router.post("/", protect, validate(createProjectSchema), projectController.createProject);
router.put("/:id", protect, validate(updateProjectSchema), projectController.updateProject);
router.delete("/:id", protect, projectController.deleteProject);

export default router;
