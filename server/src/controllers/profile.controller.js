import * as profileService from "../services/profile.service.js";
import { env } from "../config/env.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { createHttpError } from "../middleware/error.js";

export const getProfile = asyncHandler(async (_req, res) => {
  const profile = await profileService.getProfile();
  res.json({ success: true, data: profile });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const updated = await profileService.upsertProfile(req.body);
  res.json({ success: true, data: updated });
});

export const getResume = asyncHandler(async (req, res) => {
  const profile = await profileService.getResumeFile();
  const file = profile?.resumeFile;

  if (file?.data) {
    const buffer = Buffer.isBuffer(file.data)
      ? file.data
      : Buffer.from(file.data.buffer || file.data);
    const filename = (file.filename || "Sumit_Kumar_Resume.pdf").replace(/"/g, "");
    const disposition = req.query.view === "1" ? "inline" : "attachment";
    res.removeHeader("X-Frame-Options");
    res.setHeader("Content-Security-Policy", `frame-ancestors 'self' ${env.CLIENT_URL}`);
    res.setHeader("Content-Type", file.contentType || "application/pdf");
    res.setHeader("Content-Disposition", `${disposition}; filename="${filename}"`);
    res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
    res.setHeader("Cache-Control", "no-cache");
    return res.send(buffer);
  }

  if (profile?.resumeUrl && !profile.resumeUrl.includes("/api/v1/profile/resume")) {
    return res.redirect(profile.resumeUrl);
  }

  throw createHttpError(404, "No uploaded resume found");
});
