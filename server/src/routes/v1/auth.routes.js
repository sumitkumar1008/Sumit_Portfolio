import { Router } from "express";
import * as authController from "../../controllers/auth.controller.js";
import { validate } from "../../middleware/validate.js";
import { protect } from "../../middleware/auth.js";
import { authLimiter } from "../../middleware/rateLimit.js";
import { loginSchema } from "../../validators/auth.validator.js";

const router = Router();

router.post("/login", authLimiter, validate(loginSchema), authController.login);
router.post("/refresh", authController.refresh);
router.post("/logout", protect, authController.logout);

export default router;
