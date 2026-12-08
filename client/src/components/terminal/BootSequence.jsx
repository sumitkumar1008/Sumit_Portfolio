import { useEffect, useState } from "react";

const BOOT_LINES = [
  "> initializing portfolio.mern v2.0...",
  "> connecting express api + mongodb models...",
  "> mounting recruiter.quickview [ok]",
];

export default function BootSequence() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return !sessionStorage.getItem("portfolio-boot-seen");
  });

  useEffect(() => {
    if (!visible) return;
    sessionStorage.setItem("portfolio-boot-seen", "1");
    const timer = setTimeout(() => setVisible(false), 1800);
    return () => clearTimeout(timer);
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Portfolio boot sequence"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg)] p-6"
    >
      <div className="w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 font-mono text-xs">
        <div className="space-y-2 text-[var(--accent2)]">
          {BOOT_LINES.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--accent)]"
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
