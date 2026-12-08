import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import App from "../App.jsx";
import {
  fallbackExperiences,
  fallbackGithubStats,
  fallbackProfile,
  fallbackProjects,
  fallbackSkills,
} from "../data/fallbackData.js";

vi.mock("../services/admin.js", () => ({
  refreshSession: vi.fn(async () => null),
  loginAdmin: vi.fn(),
  logoutAdmin: vi.fn(async () => { }),
}));

vi.mock("../services/portfolio.js", () => ({
  fetchProfile: vi.fn(async () => fallbackProfile),
  fetchProjects: vi.fn(async (params) =>
    params?.category
      ? fallbackProjects.filter((p) => p.category === params.category)
      : fallbackProjects
  ),
  fetchProjectBySlug: vi.fn(async (slug) => fallbackProjects.find((p) => p.slug === slug)),
  fetchSkills: vi.fn(async () => fallbackSkills),
  fetchExperiences: vi.fn(async () => fallbackExperiences),
  fetchGithubStats: vi.fn(async () => fallbackGithubStats),
  submitMessage: vi.fn(async () => ({ _id: "m1" })),
}));

describe("Portfolio Core Frontend (MERN)", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.setItem("portfolio-boot-seen", "1");
    window.history.pushState({}, "", "/");
  });

  it("renders clean recruiter-friendly UI in dark_mode by default without subheadings or terminal clutter", async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(screen.getByText(/Profile Summary/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Projects" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Experience" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Tech Stack" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Engineering Highlights" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Education" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Contact" })).toBeInTheDocument();

    expect(screen.queryByRole("button", { name: /Open interactive terminal/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/HEAD -> main/i)).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Selected full stack, real-time, and backend systems/i)
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/Cached on the backend for 1 hour/i)).not.toBeInTheDocument();

    expect(
      within(document.getElementById("experience")).getByText(/Bharti Airtel/i)
    ).toBeInTheDocument();
    expect(
      within(document.getElementById("experience")).getByText(/Pinnacle Lab/i)
    ).toBeInTheDocument();
    expect(
      within(document.getElementById("education")).getByText(/Techno India University/i)
    ).toBeInTheDocument();

    const orderedIds = Array.from(document.querySelectorAll("main section[id]")).map((el) => el.id);
    expect(orderedIds).toEqual([
      "projects",
      "experience",
      "stack",
      "highlights",
      "github",
      "education",
      "about",
      "contact",
    ]);

    const avatar = screen.getByAltText("Sumit Kumar");
    expect(avatar).toHaveAttribute(
      "src",
      "https://res.cloudinary.com/drxoionjq/image/upload/v1796709688/photo_2026-12-08_11-31-08_uvishm.jpg"
    );
    expect(
      screen.getByAltText("Cygnet: Productivity & Performance Analytics Dashboard preview")
    ).toHaveAttribute(
      "src",
      "https://res.cloudinary.com/drxoionjq/image/upload/v1796720838/portfolio/cygnet/1.png"
    );

    const quickView = screen.getByLabelText("Recruiter Quick View");
    const viewResumeBtn = within(quickView).getByRole("button", { name: /View resume/i });
    await user.click(viewResumeBtn);
    expect(screen.getByRole("dialog", { name: /Resume preview/i })).toBeInTheDocument();
    expect(screen.getByTitle("Resume PDF preview")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Close resume preview/i }));
    expect(screen.queryByRole("dialog", { name: /Resume preview/i })).not.toBeInTheDocument();

    expect(screen.queryByText(/9279949270/)).not.toBeInTheDocument();

    const footer = document.querySelector("footer");
    expect(within(footer).getByText(/Let's connect and build together\./i)).toBeInTheDocument();
    expect(within(footer).queryByText(/Resume/i)).not.toBeInTheDocument();
    expect(within(footer).getByRole("link", { name: "GitHub" }).querySelector("img")).toHaveAttribute(
      "src",
      "https://img.icons8.com/ios-filled/50/FFFFFF/github.png"
    );
    expect(
      within(footer).getByRole("link", { name: "LinkedIn" }).querySelector("img")
    ).toHaveAttribute("src", "https://img.icons8.com/color/48/linkedin.png");
    const emailLink = within(footer).getByRole("link", { name: "Email" });
    expect(emailLink).toHaveAttribute("href", "mailto:sumitkr0810@gmail.com");
    expect(emailLink.querySelector("img")).toHaveAttribute(
      "src",
      "https://img.icons8.com/fluency/48/gmail-new.png"
    );
  });

  it("switches into developer mode with git-log experience, package.json stack, code headings, and floating terminal", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.queryByRole("button", { name: /^Light$/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^developer$/i }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("developer");

    expect(screen.getByText(/const dev = "Sumit Kumar";/i)).toBeInTheDocument();
    expect(screen.getByText(/recruiter\.quickview/i)).toBeInTheDocument();
    expect(screen.getByText(/"open_to_work"/i)).toBeInTheDocument();
    expect(screen.getByText("// projects")).toBeInTheDocument();
    expect(screen.getByText(/ls -la \.\/projects/i)).toBeInTheDocument();
    expect(screen.getByText("/* experience */")).toBeInTheDocument();
    expect(screen.getByText(/HEAD -> main/i)).toBeInTheDocument();
    expect(screen.getByText(/"sumit-kumar-stack"/i)).toBeInTheDocument();
    expect(screen.getByText(/\[LOG #01\]/i)).toBeInTheDocument();
    expect(screen.getByText(/GET \/api\/v1\/github\/stats/i)).toBeInTheDocument();
    expect(screen.getByText(/cat education\.yaml/i)).toBeInTheDocument();
    expect(screen.getByText(/cat README\.md/i)).toBeInTheDocument();
    expect(screen.getByText(/curl -X POST \/api\/v1\/messages/i)).toBeInTheDocument();

    const termBtn = screen.getByRole("button", { name: /Open interactive terminal/i });
    expect(termBtn).toHaveTextContent("Terminal");
    await user.click(termBtn);
    await waitFor(() => {
      expect(
        screen.getByRole("dialog", { name: /Interactive developer terminal/i })
      ).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /^dark_mode$/i }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(
      screen.queryByRole("button", { name: /Open interactive terminal/i })
    ).not.toBeInTheDocument();
  });

  it("shows View more link to GitHub instead of category tabs in Projects", async () => {
    render(<App />);
    const projectsSection = document.getElementById("projects");

    expect(
      within(projectsSection).queryByRole("tablist", { name: /Filter projects by category/i })
    ).not.toBeInTheDocument();

    const viewMore = within(projectsSection).getByRole("link", { name: /View more/i });
    expect(viewMore).toHaveAttribute("href", "https://github.com/sumitkumar1008");
    expect(viewMore).toHaveAttribute("target", "_blank");
  });

  it("validates contact form inputs via Zod and submits optional contact info cleanly", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /Send message/i }));
    await waitFor(() => {
      expect(screen.getByText(/Name must be at least 2 characters/i)).toBeInTheDocument();
    });

    await user.type(screen.getByLabelText("Name"), "Jane Doe");
    await user.type(screen.getByLabelText("Email", { selector: "input" }), "jane@company.com");
    await user.type(screen.getByLabelText(/Contact Number/i), "+91 9876543210");
    await user.type(
      screen.getByLabelText("Message"),
      "We would love to schedule an interview for our SDE role."
    );
    await user.click(screen.getByRole("button", { name: /Send message/i }));

    await waitFor(() => {
      const status = within(document.getElementById("contact")).getByRole("status");
      expect(status).toHaveTextContent(
        /Your email has been sent successfully\. I will contact you soon\./i
      );
    });
  });

  it("navigates to Project Case Study, renders Project Visuals cards with lightbox, and shows 404 for unknown routes", async () => {
    const user = userEvent.setup();
    window.history.pushState({}, "", "/projects/cygnet-analytics-dashboard");
    const projView = render(<App />);
    await waitFor(() => {
      expect(screen.getByText(/Project Visuals/i)).toBeInTheDocument();
      expect(screen.getByLabelText("Project visual cards")).toHaveClass("overflow-x-auto");
      expect(screen.getByRole("button", { name: /Scroll visuals right/i })).toBeInTheDocument();
      expect(screen.getByText(/Key Decisions/i)).toBeInTheDocument();
    });
    await user.click(screen.getByAltText(/Cygnet — Screen 1/i));
    await waitFor(() => {
      expect(screen.getByRole("dialog")).toBeInTheDocument();
    });
    projView.unmount();

    window.history.pushState({}, "", "/under-the-hood");
    render(<App />);
    await waitFor(() => {
      expect(screen.getByText(/Route not found/i)).toBeInTheDocument();
    });
  });
});
