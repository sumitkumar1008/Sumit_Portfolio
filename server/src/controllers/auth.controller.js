import { env } from "../config/env.js";
import * as authService from "../services/auth.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const refreshCookieOptions = () => ({
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 7 * 24 * 3600 * 1000,
  path: "/api/v1/auth",
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const result = await authService.login(email, password);
  res.cookie("rt", result.refreshToken, refreshCookieOptions());
  res.json({
    success: true,
    data: { accessToken: result.accessToken, user: result.user },
  });
});

export const refresh = asyncHandler(async (req, res) => {
  const token = req.cookies?.rt;
  const result = await authService.refresh(token);
  res.cookie("rt", result.refreshToken, refreshCookieOptions());
  res.json({
    success: true,
    data: { accessToken: result.accessToken, user: result.user },
  });
});

export const logout = asyncHandler(async (req, res) => {
  if (req.userId) {
    await authService.logout(req.userId);
  }
  const clearOpts = { ...refreshCookieOptions() };
  delete clearOpts.maxAge;
  res.clearCookie("rt", clearOpts);
  res.json({ success: true, message: "Logged out" });
});
