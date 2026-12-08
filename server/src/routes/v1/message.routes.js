import { Router } from "express";
import * as messageController from "../../controllers/message.controller.js";
import { protect } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { messageLimiter } from "../../middleware/rateLimit.js";
import { createMessageSchema, updateMessageSchema } from "../../validators/message.validator.js";

const router = Router();

router.post("/", messageLimiter, validate(createMessageSchema), messageController.createMessage);
router.get("/", protect, messageController.listMessages);
router.patch("/:id", protect, validate(updateMessageSchema), messageController.updateMessageRead);
router.delete("/:id", protect, messageController.deleteMessage);

export default router;
