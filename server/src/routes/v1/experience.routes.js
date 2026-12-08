import { Router } from "express";
import * as experienceController from "../../controllers/experience.controller.js";
import { protect } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import {
  createExperienceSchema,
  updateExperienceSchema,
} from "../../validators/experience.validator.js";

const router = Router();

router.get("/", experienceController.listExperiences);
router.post("/", protect, validate(createExperienceSchema), experienceController.createExperience);
router.put("/:id", protect, validate(updateExperienceSchema), experienceController.updateExperience);
router.delete("/:id", protect, experienceController.deleteExperience);

export default router;
