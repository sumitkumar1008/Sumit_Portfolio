import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import User from "../models/User.js";
import { createHttpError } from "../middleware/error.js";

export const signAccess = (id) =>
  jwt.sign({ id }, env.JWT_ACCESS_SECRET, { expiresIn: "15m" });

export const signRefresh = (id) =>
  jwt.sign({ id }, env.JWT_REFRESH_SECRET, { expiresIn: "7d" });

export const login = async (email, password) => {
  const user = await User.findOne({ email: email.toLowerCase().trim() });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw createHttpError(401, "Invalid credentials");
  }

  const accessToken = signAccess(user.id);
  const refreshToken = signRefresh(user.id);
  user.refreshTokenHash = await bcrypt.hash(refreshToken, 10);
  await user.save();

  return {
    accessToken,
    refreshToken,
    user: { id: user.id, email: user.email, role: user.role },
  };
};

export const refresh = async (refreshToken) => {
  if (!refreshToken) {
    throw createHttpError(401, "Refresh token missing");
  }

  let payload;
  try {
    payload = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET);
  } catch {
    throw createHttpError(401, "Invalid or expired refresh token");
  }

  const user = await User.findById(payload.id);
  if (!user || !user.refreshTokenHash) {
    throw createHttpError(401, "Session revoked");
  }

  const valid = await bcrypt.compare(refreshToken, user.refreshTokenHash);
  if (!valid) {
    throw createHttpError(401, "Refresh token mismatch");
  }

  const accessToken = signAccess(user.id);
  const nextRefreshToken = signRefresh(user.id);
  user.refreshTokenHash = await bcrypt.hash(nextRefreshToken, 10);
  await user.save();

  return {
    accessToken,
    refreshToken: nextRefreshToken,
    user: { id: user.id, email: user.email, role: user.role },
  };
};

export const logout = async (userId) => {
  await User.findByIdAndUpdate(userId, { refreshTokenHash: null });
};
