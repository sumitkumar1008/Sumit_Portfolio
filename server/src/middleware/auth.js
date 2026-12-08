import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const protect = (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.split(" ")[1] : null;
  if (!token) {
    return res.status(401).json({ success: false, message: "Not authorized" });
  }
  try {
    req.user = jwt.verify(token, env.JWT_ACCESS_SECRET);
    req.userId = req.user.id;
    next();
  } catch {
    res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

export const requireAuth = protect;
