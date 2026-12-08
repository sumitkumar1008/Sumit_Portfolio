import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import App from "../App.jsx";
import * as adminService from "../services/admin.js";
import {
  fallbackExperiences,
  fallbackProfile,
  fallbackProjects,
  fallbackSkills,
} from "../data/fallbackData.js";

vi.mock("../services/portfolio.js", () => ({
  fetchProfile: vi.fn(async () => fallbackProfile),
  fetchProjects: vi.fn(async () => fallbackProjects),
  fetchProjectBySlug: vi.fn(async (slug) => fallbackProjects.find((p) => p.slug === slug)),
  fetchSkills: vi.fn(async () => fallbackSkills),
  fetchExperiences: vi.fn(async () => fallbackExperiences),
  fetchGithubStats: vi.fn(async () => ({
    username: "octocat",
    repos: 10,
    followers: 5,
    totalStars: 20,
    topLanguages: [],
    pinnedRepos: [],
    source: "fallback",
  })),
  submitMessage: vi.fn(async () => ({ _id: "m1" })),
}));

vi.mock("../services/admin.js", () => ({
  refreshSession: vi.fn(),
  loginAdmin: vi.fn(),
  logoutAdmin: vi.fn(async () => {}),
  fetchMessagesAdmin: vi.fn(async () => [
    {
      _id: "msg1",
      name: "Recruiter",
      email: "hr@acme.com",
      message: "Interested in scheduling an interview.",
      read: false,
    },
  ]),
  markMessageReadAdmin: vi.fn(async (id, read) => ({ _id: id, read })),
  deleteMessageAdmin: vi.fn(async () => {}),
  createProjectAdmin: vi.fn(async (p) => ({ ...p, _id: "p-new" })),
  updateProjectAdmin: vi.fn(async (id, p) => ({ _id: id, ...p })),
  deleteProjectAdmin: vi.fn(async () => {}),
  createSkillAdmin: vi.fn(async (s) => ({ ...s, _id: "s-new" })),
  deleteSkillAdmin: vi.fn(async () => {}),
  createExperienceAdmin: vi.fn(async (e) => ({ ...e, _id: "e-new" })),
  deleteExperienceAdmin: vi.fn(async () => {}),
  updateProfileAdmin: vi.fn(async (p) => p),
  uploadImageAdmin: vi.fn(async () => ({ url: "https://example.com/img.png", publicId: "img1" })),
  uploadResumeAdmin: vi.fn(async () => ({
    url: "https://res.cloudinary.com/demo/raw/upload/resume.pdf",
    publicId: "portfolio/resumes/resume.pdf",
  })),
}));

describe("Admin Dashboard & Auth", () => {
  beforeEach(() => {
    sessionStorage.setItem("portfolio-boot-seen", "1");
    vi.clearAllMocks();
  });

  it("redirects unauthenticated /admin requests to /admin/login", async () => {
    adminService.refreshSession.mockRejectedValueOnce(new Error("No session"));
    window.history.pushState({}, "", "/admin");

    render(<App />);
    await waitFor(() => {
      expect(screen.getByText("// admin-login")).toBeInTheDocument();
    });
  });

  it("logs in admin and displays Dashboard Overview and Messages inbox", async () => {
    adminService.refreshSession.mockRejectedValueOnce(new Error("No session"));
    adminService.loginAdmin.mockResolvedValueOnce({
      accessToken: "jwt-access-token",
      user: { id: "u1", email: "admin@example.com", role: "admin" },
    });

    const user = userEvent.setup();
    window.history.pushState({}, "", "/admin/login");
    render(<App />);

    await waitFor(() => {
      expect(screen.getByLabelText("Email", { selector: "input" })).toBeInTheDocument();
    });

    await user.type(screen.getByLabelText("Email", { selector: "input" }), "admin@example.com");
    await user.type(screen.getByLabelText("Password"), "strong_admin_password_123");
    await user.click(screen.getByRole("button", { name: /Sign in/i }));

    await waitFor(() => {
      expect(screen.getByText("// admin-dashboard")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("tab", { name: /messages/i }));
    await waitFor(() => {
      expect(screen.getByText(/Interested in scheduling an interview/i)).toBeInTheDocument();
    });

    await user.click(screen.getByRole("tab", { name: /^education$/i }));
    await waitFor(() => {
      expect(screen.getByText("Add Education")).toBeInTheDocument();
      expect(screen.getByText(/B\.Tech in CSE \(Artificial Intelligence\)/i)).toBeInTheDocument();
    });

    await user.click(screen.getByRole("tab", { name: /^profile$/i }));
    await waitFor(() => {
      expect(screen.getByText("Profile Settings")).toBeInTheDocument();
      expect(screen.getByLabelText("Resume URL")).toHaveValue("/resume.pdf");
    });

    const pdfFile = new File(["%PDF-1.4 resume"], "resume.pdf", { type: "application/pdf" });
    await user.upload(screen.getByLabelText("Upload Resume PDF"), pdfFile);
    await waitFor(() => {
      expect(adminService.uploadResumeAdmin).toHaveBeenCalledWith(pdfFile);
      expect(adminService.updateProfileAdmin).toHaveBeenCalledWith(
        expect.objectContaining({
          resumeUrl: "https://res.cloudinary.com/demo/raw/upload/resume.pdf",
        })
      );
    });

    await user.click(screen.getByRole("tab", { name: /^projects$/i }));
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /Edit Cygnet: Productivity/i })
      ).toBeInTheDocument();
    });
    await user.click(screen.getByRole("button", { name: /Edit Cygnet: Productivity/i }));
    await waitFor(() => {
      expect(screen.getByLabelText("Edit live URL")).toBeInTheDocument();
    });
    await user.type(screen.getByLabelText("Edit live URL"), "https://cygnet.example.com");
    await user.click(screen.getByRole("button", { name: /Save project details/i }));
    await waitFor(() => {
      expect(adminService.updateProjectAdmin).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({ liveUrl: "https://cygnet.example.com" })
      );
    });
  });
});
