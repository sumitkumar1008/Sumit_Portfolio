import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { runTerminalCommand } from "../components/terminal/commands.js";
import BootSequence from "../components/terminal/BootSequence.jsx";
import Terminal from "../components/terminal/Terminal.jsx";
import { ThemeProvider } from "../context/ThemeContext.jsx";
import {
  fallbackExperiences,
  fallbackProfile,
  fallbackProjects,
  fallbackSkills,
} from "../data/fallbackData.js";

vi.mock("../services/portfolio.js", () => ({
  fetchProfile: vi.fn(async () => fallbackProfile),
  fetchProjects: vi.fn(async () => fallbackProjects),
  fetchSkills: vi.fn(async () => fallbackSkills),
  fetchExperiences: vi.fn(async () => fallbackExperiences),
}));

describe("Coder Touches & Terminal", () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it("executes terminal commands including help, skills, theme, and sudo hire-me", () => {
    const setTheme = vi.fn();
    const onJump = vi.fn();
    const onClose = vi.fn();

    const ctx = {
      profile: fallbackProfile,
      projects: fallbackProjects,
      skills: fallbackSkills,
      experiences: fallbackExperiences,
      setTheme,
      onJump,
      onClose,
    };

    const helpLines = runTerminalCommand("help", ctx);
    expect(helpLines.join("\n")).toContain("sudo hire-me");

    const skillLines = runTerminalCommand("skills", ctx);
    expect(skillLines.join("\n")).toContain("JavaScript");

    const themeLines = runTerminalCommand("theme developer", ctx);
    expect(setTheme).toHaveBeenCalledWith("developer");
    expect(themeLines[0]).toContain("developer");

    const sudoLines = runTerminalCommand("sudo hire-me", ctx);
    expect(onJump).toHaveBeenCalledWith("contact");
    expect(onClose).toHaveBeenCalled();
    expect(sudoLines[0]).toContain("Opening #contact");
  });

  it("renders skippable BootSequence once per session", async () => {
    const user = userEvent.setup();
    render(<BootSequence />);

    const skipBtn = screen.getByRole("button", { name: /Skip/i });
    expect(skipBtn).toBeInTheDocument();
    await user.click(skipBtn);
    expect(screen.queryByRole("button", { name: /Skip/i })).not.toBeInTheDocument();
    expect(sessionStorage.getItem("portfolio-boot-seen")).toBe("1");
  });

  it("allows interactive command entry in Terminal dialog", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <MemoryRouter>
          <Terminal open={true} onClose={vi.fn()} />
        </MemoryRouter>
      </ThemeProvider>
    );

    const input = screen.getByLabelText("Terminal command input");
    await user.type(input, "projects{enter}");
    await waitFor(() => {
      expect(screen.getByText(/Cygnet/i)).toBeInTheDocument();
    });
  });
});
