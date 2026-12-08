export const COMMAND_LIST = [
  "help",
  "about",
  "skills",
  "projects",
  "experience",
  "contact",
  "resume",
  "theme",
  "sudo hire-me",
  "clear",
];

export function runTerminalCommand(rawInput, context) {
  const input = rawInput.trim();
  const cmd = input.toLowerCase();
  const { profile, projects, skills, experiences, setTheme, onJump, onClose } = context;

  if (!cmd) return [];

  if (cmd === "help") {
    return [
      "Available commands:",
      "  help          List available commands",
      "  about         Who I am and what I build",
      "  skills        List core technologies by proficiency",
      "  projects      Show featured projects",
      "  experience    Show recent roles & education",
      "  contact       Jump to contact section",
      "  resume        Trigger resume PDF download",
      "  theme <mode>  Switch theme (dark_mode | developer)",
      "  sudo hire-me  Fast-track to contact",
      "  clear         Clear terminal output",
    ];
  }

  if (cmd === "about") {
    return [
      `${profile.name} — ${profile.headline}`,
      profile.bio,
      `Location: ${profile.location} | ${profile.availability}`,
    ];
  }

  if (cmd === "skills") {
    const grouped = skills.reduce((acc, s) => {
      acc[s.category] = acc[s.category] || [];
      acc[s.category].push(`${s.name} (${s.proficiency})`);
      return acc;
    }, {});
    return Object.entries(grouped).map(([cat, list]) => `${cat}: ${list.join(", ")}`);
  }

  if (cmd === "projects") {
    return projects.map(
      (p, i) => `${i + 1}. ${p.title} [${p.category}] — ${p.summary} (/projects/${p.slug})`
    );
  }

  if (cmd === "experience") {
    return experiences.map(
      (e) => `* ${e.role} @ ${e.company} (${e.startDate} - ${e.current ? "Present" : e.endDate})`
    );
  }

  if (cmd === "contact") {
    onJump?.("contact");
    return [`Email: ${profile.email}`, "Scrolled to #contact section."];
  }

  if (cmd === "resume") {
    const a = document.createElement("a");
    a.href = profile.resumeUrl || "/resume.pdf";
    a.download = "resume.pdf";
    a.click();
    return [`Downloading ${profile.resumeUrl || "/resume.pdf"}...`];
  }

  if (cmd === "theme" || cmd.startsWith("theme ")) {
    const mode = cmd.split(/\s+/)[1];
    if (["dark", "dark_mode", "developer"].includes(mode)) {
      const target = mode === "dark_mode" ? "dark" : mode;
      setTheme?.(target);
      return [`Theme switched to "${mode}".`];
    }
    return ["Usage: theme <dark_mode|developer>"];
  }

  if (cmd === "sudo hire-me") {
    onJump?.("contact");
    onClose?.();
    return ["[sudo] password accepted. Opening #contact section..."];
  }

  return [`Command not found: "${input}". Type "help" for commands.`];
}
