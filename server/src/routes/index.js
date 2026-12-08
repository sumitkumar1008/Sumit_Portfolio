import { Router } from "express";
import authRoutes from "./v1/auth.routes.js";
import profileRoutes from "./v1/profile.routes.js";
import projectRoutes from "./v1/project.routes.js";
import skillRoutes from "./v1/skill.routes.js";
import experienceRoutes from "./v1/experience.routes.js";
import messageRoutes from "./v1/message.routes.js";
import githubRoutes from "./v1/github.routes.js";
import uploadRoutes from "./v1/upload.routes.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/profile", profileRoutes);
router.use("/projects", projectRoutes);
router.use("/skills", skillRoutes);
router.use("/experience", experienceRoutes);
router.use("/messages", messageRoutes);
router.use("/github", githubRoutes);
router.use("/upload", uploadRoutes);

export default router;
