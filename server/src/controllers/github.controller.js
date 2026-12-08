import * as githubService from "../services/github.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getStats = asyncHandler(async (req, res) => {
  const username = typeof req.query.username === "string" ? req.query.username : undefined;
  const stats = await githubService.getGithubStats(username);
  res.json({ success: true, data: stats });
});
