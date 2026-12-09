import request from "supertest";
import { describe, it, expect, beforeAll, afterAll, beforeEach, vi } from "vitest";
import { setupTestDB, teardownTestDB, clearTestDB } from "./testDb.js";
import { env } from "../config/env.js";
import { seedDatabase } from "../utils/seed.js";
import { clearGithubCache } from "../services/github.service.js";
import * as mailUtil from "../utils/sendEmail.js";
import app from "../app.js";

let accessToken = "";

beforeAll(async () => {
  await setupTestDB();
});

afterAll(async () => {
  await teardownTestDB();
});

beforeEach(async () => {
  await clearTestDB();
  clearGithubCache();
  await seedDatabase();
  const res = await request(app)
    .post("/api/v1/auth/login")
    .send({ email: env.ADMIN_EMAIL, password: env.ADMIN_PASSWORD });
  accessToken = res.body.data.accessToken;
});

describe("Swagger & Seeded Public/Protected APIs", () => {
  it("serves Swagger UI docs at /api/docs/", async () => {
    const res = await request(app).get("/api/docs/");
    expect(res.status).toBe(200);
    expect(res.text).toContain("swagger-ui");
  });

  it("reads and updates profile", async () => {
    const getRes = await request(app).get("/api/v1/profile");
    expect(getRes.status).toBe(200);
    expect(getRes.body.data.name).toBe("Sumit Kumar");

    const unauthPut = await request(app)
      .put("/api/v1/profile")
      .send({ name: "Hacker", headline: "Test", pitch: "Test" });
    expect(unauthPut.status).toBe(401);

    const authPut = await request(app)
      .put("/api/v1/profile")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({
        name: "Aarav Sen Updated",
        headline: "Full Stack Developer | MERN",
        pitch: "Updated pitch",
        openToWork: true,
      });
    expect(authPut.status).toBe(200);
    expect(authPut.body.data.name).toBe("Aarav Sen Updated");
    expect(authPut.body.data.quickFacts.length).toBeGreaterThan(0);
    expect(authPut.body.data.socials.github).toBeTruthy();
  });

  it("supports projects filtering, slug lookup, and admin CRUD", async () => {
    const listRes = await request(app).get("/api/v1/projects?featured=true");
    expect(listRes.status).toBe(200);
    expect(listRes.body.data.length).toBe(3);

    const backendRes = await request(app).get("/api/v1/projects?category=backend");
    expect(backendRes.status).toBe(200);
    expect(backendRes.body.data.length).toBe(1);

    const slugRes = await request(app).get("/api/v1/projects/cygnet-analytics-dashboard");
    expect(slugRes.status).toBe(200);
    expect(slugRes.body.data.title).toContain("Cygnet");

    const missingRes = await request(app).get("/api/v1/projects/does-not-exist");
    expect(missingRes.status).toBe(404);

    const createRes = await request(app)
      .post("/api/v1/projects")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({
        title: "New Test App",
        slug: "new-test-app",
        summary: "A test summary",
        category: "other",
        featured: false,
        order: 4,
      });
    expect(createRes.status).toBe(201);
    const createdId = createRes.body.data._id;

    const updateRes = await request(app)
      .put(`/api/v1/projects/${createdId}`)
      .set("Authorization", `Bearer ${accessToken}`)
      .send({ title: "Updated Test App" });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.data.title).toBe("Updated Test App");

    const deleteRes = await request(app)
      .delete(`/api/v1/projects/${createdId}`)
      .set("Authorization", `Bearer ${accessToken}`);
    expect(deleteRes.status).toBe(200);
  });

  it("supports skills and experience CRUD", async () => {
    const skillsRes = await request(app).get("/api/v1/skills");
    expect(skillsRes.status).toBe(200);
    expect(skillsRes.body.data.length).toBeGreaterThan(5);

    const skillCreate = await request(app)
      .post("/api/v1/skills")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({ name: "GraphQL", category: "Backend", proficiency: "learning", order: 10 });
    expect(skillCreate.status).toBe(201);

    const skillDel = await request(app)
      .delete(`/api/v1/skills/${skillCreate.body.data._id}`)
      .set("Authorization", `Bearer ${accessToken}`);
    expect(skillDel.status).toBe(200);

    const expRes = await request(app).get("/api/v1/experience");
    expect(expRes.status).toBe(200);
    expect(expRes.body.data.length).toBe(4);

    const expCreate = await request(app)
      .post("/api/v1/experience")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({
        role: "Software Engineer",
        company: "Acme Corp",
        type: "job",
        startDate: "Jan 2026",
        current: true,
      });
    expect(expCreate.status).toBe(201);

    const expUpdate = await request(app)
      .put(`/api/v1/experience/${expCreate.body.data._id}`)
      .set("Authorization", `Bearer ${accessToken}`)
      .send({ location: "Remote" });
    expect(expUpdate.status).toBe(200);
    expect(expUpdate.body.data.location).toBe("Remote");

    const expDel = await request(app)
      .delete(`/api/v1/experience/${expCreate.body.data._id}`)
      .set("Authorization", `Bearer ${accessToken}`);
    expect(expDel.status).toBe(200);
  });

  it("handles contact messages submission, email dispatch, and admin inbox management", async () => {
    const emailSpy = vi.spyOn(mailUtil, "sendContactEmails");

    const badMsg = await request(app)
      .post("/api/v1/messages")
      .send({ name: "A", email: "bad", message: "short" });
    expect(badMsg.status).toBe(400);

    const createMsg = await request(app).post("/api/v1/messages").send({
      name: "Recruiter Jane",
      email: "jane@company.com",
      message: "We would love to schedule a technical interview with you.",
    });
    expect(createMsg.status).toBe(201);
    const msgId = createMsg.body.data._id;

    expect(emailSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Recruiter Jane",
        email: "jane@company.com",
        message: "We would love to schedule a technical interview with you.",
        ownerEmail: "sumitkr0810@gmail.com",
      })
    );
    emailSpy.mockRestore();

    const unauthInbox = await request(app).get("/api/v1/messages");
    expect(unauthInbox.status).toBe(401);

    const inbox = await request(app)
      .get("/api/v1/messages")
      .set("Authorization", `Bearer ${accessToken}`);
    expect(inbox.status).toBe(200);
    expect(inbox.body.data.length).toBe(1);
    expect(inbox.body.data[0].read).toBe(false);

    const markRead = await request(app)
      .patch(`/api/v1/messages/${msgId}`)
      .set("Authorization", `Bearer ${accessToken}`)
      .send({ read: true });
    expect(markRead.status).toBe(200);
    expect(markRead.body.data.read).toBe(true);

    const delMsg = await request(app)
      .delete(`/api/v1/messages/${msgId}`)
      .set("Authorization", `Bearer ${accessToken}`);
    expect(delMsg.status).toBe(200);
  });

  it("caches GitHub stats and falls back gracefully on upstream errors", async () => {
    const fetchMock = vi.spyOn(global, "fetch").mockImplementation(async (url) => {
      const target = String(url);
      if (target.endsWith("/repos?sort=updated&per_page=30")) {
        return {
          ok: true,
          json: async () => [
            {
              name: "repo-one",
              description: "Test repo",
              stargazers_count: 15,
              language: "JavaScript",
              html_url: "https://github.com/octocat/repo-one",
              fork: false,
            },
          ],
        };
      }
      return {
        ok: true,
        json: async () => ({ public_repos: 12, followers: 30 }),
      };
    });

    const first = await request(app).get("/api/v1/github/stats");
    expect(first.status).toBe(200);
    expect(first.body.data.repos).toBe(12);
    expect(first.body.data.source).toBe("github");

    const second = await request(app).get("/api/v1/github/stats");
    expect(second.status).toBe(200);
    expect(second.body.data.source).toBe("cache");
    expect(fetchMock).toHaveBeenCalledTimes(2);

    clearGithubCache();
    fetchMock.mockRejectedValueOnce(new Error("Network down"));
    const fallbackRes = await request(app).get("/api/v1/github/stats");
    expect(fallbackRes.status).toBe(200);
    expect(fallbackRes.body.data.source).toBe("fallback");

    fetchMock.mockRestore();
  });

  it("validates upload authentication and file presence", async () => {
    const unauth = await request(app).post("/api/v1/upload");
    expect(unauth.status).toBe(401);

    const missingFile = await request(app)
      .post("/api/v1/upload")
      .set("Authorization", `Bearer ${accessToken}`);
    expect(missingFile.status).toBe(400);

    const unauthResume = await request(app).post("/api/v1/upload/resume");
    expect(unauthResume.status).toBe(401);

    const missingResume = await request(app)
      .post("/api/v1/upload/resume")
      .set("Authorization", `Bearer ${accessToken}`);
    expect(missingResume.status).toBe(400);

    const badResume = await request(app)
      .post("/api/v1/upload/resume")
      .set("Authorization", `Bearer ${accessToken}`)
      .attach("resume", Buffer.from("not a pdf"), {
        filename: "notes.txt",
        contentType: "text/plain",
      });
    expect(badResume.status).toBe(400);

    const pdfBytes = Buffer.from("%PDF-1.4\n%test-resume\n");
    const okResume = await request(app)
      .post("/api/v1/upload/resume")
      .set("Authorization", `Bearer ${accessToken}`)
      .attach("resume", pdfBytes, {
        filename: "Sumit_Resume.pdf",
        contentType: "application/pdf",
      });
    expect(okResume.status).toBe(201);
    expect(okResume.body.data.url).toMatch(/^\/api\/v1\/profile\/resume\?v=\d+$/);

    const dlResume = await request(app).get(okResume.body.data.url);
    expect(dlResume.status).toBe(200);
    expect(dlResume.headers["content-type"]).toContain("application/pdf");
    expect(dlResume.headers["content-disposition"]).toContain("Sumit_Resume.pdf");

    const viewResume = await request(app).get(`${okResume.body.data.url}&view=1`);
    expect(viewResume.status).toBe(200);
    expect(viewResume.headers["content-disposition"]).toContain("inline");
  });
});
