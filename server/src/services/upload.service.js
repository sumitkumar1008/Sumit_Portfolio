import cloudinary from "../config/cloudinary.js";
import { env } from "../config/env.js";
import { createHttpError } from "../middleware/error.js";

const uploadBufferToCloudinary = (buffer, options, failureMessage) => {
  if (!env.CLOUDINARY_CLOUD_NAME || !env.CLOUDINARY_API_KEY || !env.CLOUDINARY_API_SECRET) {
    throw createHttpError(503, "Cloudinary is not configured");
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(options, (error, result) => {
      if (error || !result) {
        return reject(createHttpError(502, failureMessage));
      }
      resolve({ url: result.secure_url, publicId: result.public_id });
    });
    stream.end(buffer);
  });
};

export const uploadImageBuffer = (buffer, folder = "portfolio") =>
  uploadBufferToCloudinary(buffer, { folder, resource_type: "image" }, "Image upload failed");

export const uploadResumeBuffer = (buffer) =>
  uploadBufferToCloudinary(
    buffer,
    {
      folder: "portfolio/resumes",
      resource_type: "raw",
      public_id: `resume-${Date.now()}.pdf`,
    },
    "Resume upload failed"
  );
