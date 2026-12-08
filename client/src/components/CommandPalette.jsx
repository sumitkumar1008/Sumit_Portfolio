import { useEffect } from "react";
import { Command } from "cmdk";
import { useNavigate } from "react-router-dom";
import { useProjects } from "../hooks/usePortfolio.js";
import { useTheme } from "../hooks/useTheme.js";

const SECTIONS = [
  { id: "projects", label: "Jump to Projects" },
  { id: "experience", label: "Jump to Experience" },
  { id: "stack", label: "Jump to Tech Stack" },
  { id: "highlights", label: "Jump to Engineering Highlights" },
  { id: "github", label: "Jump to GitHub Activity" },
  { id: "education", label: "Jump to Education" },
  { id: "about", label: "Jump to About Me" },
  { id: "contact", label: "Jump to Contact" },
];

export default function CommandPalette({ open, onClose, onOpenTerminal }) {
  const navigate = useNavigate();
  const { data: projects } = useProjects("all");
  const { setTheme } = useTheme();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const jumpTo = (id) => {
    onClose();
    navigate("/");
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  };

  const goRoute = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Command Palette" className="w-full">
          <Command.Input
            autoFocus
            placeholder="Jump to section, project, page, or theme..."
            className="w-full border-b border-[var(--border)] bg-transparent px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none"
          />
          <Command.List className="max-h-72 overflow-y-auto p-2 text-xs">
            <Command.Empty className="p-4 text-center text-[var(--muted)]">
              No matching commands.
            </Command.Empty>

            <Command.Group heading="Sections" className="px-2 py-1 text-[var(--muted)]">
              {SECTIONS.map((s) => (
                <Command.Item
                  key={s.id}
                  onSelect={() => jumpTo(s.id)}
                  className="cursor-pointer rounded-md px-3 py-2 text-[var(--text)] aria-selected:bg-[var(--accent)] aria-selected:text-black"
                >
                  {s.label}
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Tools" className="mt-2 px-2 py-1 text-[var(--muted)]">
              <Command.Item
                onSelect={() => {
                  onClose();
                  onOpenTerminal();
                }}
                className="cursor-pointer rounded-md px-3 py-2 text-[var(--text)] aria-selected:bg-[var(--accent)] aria-selected:text-black"
              >
                Toggle interactive terminal (Ctrl+`)
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Projects" className="mt-2 px-2 py-1 text-[var(--muted)]">
              {projects.map((p) => (
                <Command.Item
                  key={p._id}
                  onSelect={() => goRoute(`/projects/${p.slug}`)}
                  className="cursor-pointer rounded-md px-3 py-2 text-[var(--text)] aria-selected:bg-[var(--accent)] aria-selected:text-black"
                >
                  Case study: {p.title}
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Theme" className="mt-2 px-2 py-1 text-[var(--muted)]">
              {[
                { value: "dark", label: "dark_mode" },
                { value: "developer", label: "developer" },
              ].map((mode) => (
                <Command.Item
                  key={mode.value}
                  onSelect={() => {
                    setTheme(mode.value);
                    onClose();
                  }}
                  className="cursor-pointer rounded-md px-3 py-2 text-[var(--text)] aria-selected:bg-[var(--accent)] aria-selected:text-black"
                >
                  Switch theme: {mode.label}
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
