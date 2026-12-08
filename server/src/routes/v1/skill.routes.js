import { Router } from "express";
import * as skillController from "../../controllers/skill.controller.js";
import { protect } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { createSkillSchema, updateSkillSchema } from "../../validators/skill.validator.js";

const router = Router();

router.get("/", skillController.listSkills);
router.post("/", protect, validate(createSkillSchema), skillController.createSkill);
router.put("/:id", protect, validate(updateSkillSchema), skillController.updateSkill);
router.delete("/:id", protect, skillController.deleteSkill);

export default router;
