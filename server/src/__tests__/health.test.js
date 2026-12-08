import request from "supertest";
import { describe, it, expect } from "vitest";

process.env.NODE_ENV = "test";
process.env.MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/portfolio_test";
process.env.CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";
process.env.JWT_ACCESS_SECRET =
  process.env.JWT_ACCESS_SECRET || "test_access_secret_minimum_32_characters_long";
process.env.JWT_REFRESH_SECRET =
  process.env.JWT_REFRESH_SECRET || "test_refresh_secret_minimum_32_characters_long";
process.env.ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@example.com";
process.env.ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "strong_admin_password_123";

const { default: app } = await import("../app.js");

describe("Health endpoints for Render & Uptime Bots", () => {
  it("returns ok on GET /health, HEAD /health, and GET /api/v1/health", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
    expect(typeof res.body.uptime).toBe("number");
    expect(res.body.timestamp).toBeTruthy();

    const headRes = await request(app).head("/health");
    expect(headRes.status).toBe(200);

    const apiRes = await request(app).get("/api/v1/health");
    expect(apiRes.status).toBe(200);
    expect(apiRes.body.status).toBe("ok");
  });
});
