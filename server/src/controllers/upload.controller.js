import * as uploadService from "../services/upload.service.js";
import * as profileService from "../services/profile.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { createHttpError } from "../middleware/error.js";

export const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw createHttpError(400, "No image file provided");
  }
  const uploaded = await uploadService.uploadImageBuffer(req.file.buffer);
  res.status(201).json({ success: true, data: uploaded });
});

export const uploadResume = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw createHttpError(400, "No resume PDF provided");
  }
  const rawName = (req.file.originalname || "Sumit_Kumar_Resume.pdf").replace(/[^a-zA-Z0-9._-]/g, "_");
  const filename = /\.pdf$/i.test(rawName) ? rawName : `${rawName}.pdf`;

  const updatedProfile = await profileService.saveResumeFile({
    data: req.file.buffer,
    contentType: "application/pdf",
    filename,
  });

  // Optional backup mirror to Cloudinary; never blocks resume availability
  let publicId = "";
  try {
    const cloud = await uploadService.uploadResumeBuffer(req.file.buffer);
    publicId = cloud.publicId;
  } catch {
    publicId = "";
  }

  res.status(201).json({
    success: true,
    data: { url: updatedProfile.resumeUrl, publicId, filename },
  });
});
