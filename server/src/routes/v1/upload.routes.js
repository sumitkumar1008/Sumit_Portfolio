import { Router } from "express";
import * as uploadController from "../../controllers/upload.controller.js";
import { protect } from "../../middleware/auth.js";
import { upload, uploadResume } from "../../middleware/upload.js";

const router = Router();

router.post("/", protect, upload.single("image"), uploadController.uploadImage);
router.post("/resume", protect, uploadResume.single("resume"), uploadController.uploadResume);

export default router;
