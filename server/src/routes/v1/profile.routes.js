import { Router } from "express";
import * as profileController from "../../controllers/profile.controller.js";
import { protect } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { updateProfileSchema } from "../../validators/profile.validator.js";

const router = Router();

router.get("/", profileController.getProfile);
router.get("/resume", profileController.getResume);
router.put("/", protect, validate(updateProfileSchema), profileController.updateProfile);

export default router;
