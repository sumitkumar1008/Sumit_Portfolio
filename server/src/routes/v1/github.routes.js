import { Router } from "express";
import * as githubController from "../../controllers/github.controller.js";

const router = Router();

router.get("/stats", githubController.getStats);

export default router;
