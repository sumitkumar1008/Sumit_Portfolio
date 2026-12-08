import multer from "multer";
import { createHttpError } from "./error.js";

const allowedMimeTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const allowedResumeMimeTypes = new Set(["application/pdf"]);

export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!allowedMimeTypes.has(file.mimetype)) {
      return cb(createHttpError(400, "Unsupported file type. Allowed: JPEG, PNG, WebP, AVIF"));
    }
    cb(null, true);
  },
});

export const uploadResume = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const isPdfExt = /\.pdf$/i.test(file.originalname || "");
    if (!allowedResumeMimeTypes.has(file.mimetype) && !(file.mimetype === "application/octet-stream" && isPdfExt)) {
      return cb(createHttpError(400, "Unsupported file type. Allowed: PDF"));
    }
    cb(null, true);
  },
});
