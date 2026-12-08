import request from "supertest";
import bcrypt from "bcryptjs";
import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import { setupTestDB, teardownTestDB, clearTestDB } from "./testDb.js";
import { env } from "../config/env.js";
import User from "../models/User.js";
import app from "../app.js";

beforeAll(async () => {
  await setupTestDB();
});

afterAll(async () => {
  await teardownTestDB();
});

beforeEach(async () => {
  await clearTestDB();
  const passwordHash = await bcrypt.hash(env.ADMIN_PASSWORD, 10);
  await User.create({
    email: env.ADMIN_EMAIL,
    passwordHash,
    role: "admin",
  });
});

describe("Auth API (/api/v1/auth)", () => {
  it("logs in admin, sets httpOnly refresh cookie, refreshes token, and logs out", async () => {
    const loginRes = await request(app)
      .post("/api/v1/auth/login")
      .send({ email: env.ADMIN_EMAIL, password: env.ADMIN_PASSWORD });

    expect(loginRes.status).toBe(200);
    expect(loginRes.body.success).toBe(true);
    expect(loginRes.body.data.accessToken).toBeTruthy();

    const cookies = loginRes.headers["set-cookie"];
    expect(cookies).toBeDefined();
    expect(cookies.some((c) => c.startsWith("rt=") && c.includes("HttpOnly"))).toBe(true);

    const refreshRes = await request(app).post("/api/v1/auth/refresh").set("Cookie", cookies);
    expect(refreshRes.status).toBe(200);
    expect(refreshRes.body.data.accessToken).toBeTruthy();

    const nextCookies = refreshRes.headers["set-cookie"];
    const logoutRes = await request(app)
      .post("/api/v1/auth/logout")
      .set("Authorization", `Bearer ${refreshRes.body.data.accessToken}`);
    expect(logoutRes.status).toBe(200);

    const postLogoutRefresh = await request(app)
      .post("/api/v1/auth/refresh")
      .set("Cookie", nextCookies);
    expect(postLogoutRefresh.status).toBe(401);
  });

  it("rejects invalid credentials with 401 and consistent error shape", async () => {
    const res = await request(app)
      .post("/api/v1/auth/login")
      .send({ email: env.ADMIN_EMAIL, password: "wrong_password" });

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toBeTruthy();
  });

  it("validates login payload via Zod", async () => {
    const res = await request(app)
      .post("/api/v1/auth/login")
      .send({ email: "not-an-email", password: "123" });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toBe("Validation failed");
  });
});
