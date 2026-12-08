import { useEffect, useRef, useState } from "react";
import { FiTerminal, FiX } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../hooks/useTheme.js";
import { useExperiences, useProfile, useProjects, useSkills } from "../../hooks/usePortfolio.js";
import { runTerminalCommand } from "./commands.js";

export default function Terminal({ open, onClose }) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    { type: "out", text: 'Portfolio shell ready. Type "help" for available commands.' },
  ]);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  const navigate = useNavigate();
  const { setTheme } = useTheme();
  const { data: profile } = useProfile();
  const { data: projects } = useProjects("all");
  const { data: skills } = useSkills();
  const { data: experiences } = useExperiences();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  if (!open) return null;

  const jumpTo = (sectionId) => {
    navigate("/");
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const lines = runTerminalCommand(trimmed, {
      profile,
      projects,
      skills,
      experiences,
      setTheme,
      onJump: jumpTo,
      onClose,
    });

    setHistory((prev) => [
      ...prev,
      { type: "cmd", text: `$ ${trimmed}` },
      ...lines.map((line) => ({ type: "out", text: line })),
    ]);
    setCmdHistory((prev) => [trimmed, ...prev]);
    setHistIdx(-1);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      onClose();
      return;
    }
    if (e.key === "ArrowUp" && cmdHistory.length > 0) {
      e.preventDefault();
      const nextIdx = Math.min(histIdx + 1, cmdHistory.length - 1);
      setHistIdx(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIdx = histIdx - 1;
      if (nextIdx < 0) {
        setHistIdx(-1);
        setInput("");
      } else {
        setHistIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-label="Interactive developer terminal"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-4 py-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent)]">
            <FiTerminal className="h-3.5 w-3.5" />
            <span>sumit@portfolio:~</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal"
            className="rounded p-1 text-[var(--muted)] hover:text-[var(--text)]"
          >
            <FiX className="h-4 w-4" />
          </button>
        </div>

        <div
          ref={scrollRef}
          className="h-64 space-y-1.5 overflow-y-auto p-3.5 font-mono text-xs leading-relaxed sm:h-80 sm:p-4"
        >
          {history.map((item, idx) => (
            <div
              key={idx}
              className={
                item.type === "cmd"
                  ? "font-semibold text-[var(--accent)]"
                  : "whitespace-pre-wrap text-[var(--text)]"
              }
            >
              {item.text}
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2.5"
        >
          <span className="text-xs font-semibold text-[var(--accent2)]">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command (try: help, skills, sudo hire-me)..."
            aria-label="Terminal command input"
            className="w-full bg-transparent font-mono text-xs text-[var(--text)] focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
