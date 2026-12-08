import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FiDownload, FiExternalLink, FiFileText, FiGithub, FiLinkedin, FiMail, FiX } from "react-icons/fi";
import { useTheme } from "../../hooks/useTheme.js";
import { resolveResumeUrl } from "../../services/api.js";

export default function QuickViewCard({ profile }) {
  const { theme } = useTheme();
  const isDev = theme === "developer";
  const [resumeOpen, setResumeOpen] = useState(false);
  const viewResumeHref = resolveResumeUrl(profile.resumeUrl, { view: true });
  const downloadResumeHref = resolveResumeUrl(profile.resumeUrl);

  useEffect(() => {
    if (!resumeOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setResumeOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [resumeOpen]);
  const facts =
    profile.quickFacts?.length > 0
      ? profile.quickFacts
      : [
        { label: "Role", value: "Full Stack Developer (MERN)" },
        { label: "Location", value: profile.location || "Kolkata, India · Remote OK" },
        { label: "Core stack", value: "React · Node · Express · Mongo" },
        { label: "Also", value: "Docker · Git · REST · JWT" },
      ];

  return (
    <aside
      aria-label="Recruiter Quick View"
      className="min-w-0 p-4 sm:p-5"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <span
          className={`text-xs font-semibold text-[var(--accent)] ${isDev ? "font-mono" : ""}`}
        >
          {isDev ? "recruiter.quickview" : "Profile Summary"}
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs text-[var(--accent2)]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent2)] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent2)]" />
          </span>
          {profile.openToWork ? "Open to work" : "Currently engaged"}
        </span>
      </div>

      {isDev ? (
        <pre className="max-w-full overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3 font-mono text-[11px] leading-relaxed text-[var(--text)] sm:text-xs">
          {JSON.stringify(
            {
              status: profile.openToWork ? "open_to_work" : "engaged",
              ...Object.fromEntries(
                facts.map((fact) => [
                  fact.label.toLowerCase().replace(/[^a-z0-9]+/g, "_"),
                  fact.value,
                ])
              ),
            },
            null,
            2
          )}
        </pre>
      ) : (
        <dl className="space-y-2.5 text-xs">
          {facts.map((fact) => (
            <div key={fact.label} className="grid grid-cols-1 gap-0.5 sm:grid-cols-[105px_1fr] sm:gap-2">
              <dt className="text-[var(--muted)]">{fact.label}</dt>
              <dd className="break-words font-medium text-[var(--text)]">{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
        <button
          type="button"
          onClick={() => setResumeOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-black transition-opacity hover:opacity-90"
        >
          <FiFileText className="h-3.5 w-3.5" />
          View resume
        </button>
        {profile.socials?.github && (
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs text-[var(--text)] hover:border-[var(--accent)]"
          >
            <FiGithub className="h-3.5 w-3.5" />
            GitHub
          </a>
        )}
        {profile.socials?.linkedin && (
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs text-[var(--text)] hover:border-[var(--accent)]"
          >
            <FiLinkedin className="h-3.5 w-3.5" />
            LinkedIn
          </a>
        )}
        {profile.email && (
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs text-[var(--text)] hover:border-[var(--accent)]"
          >
            <FiMail className="h-3.5 w-3.5" />
            Email
          </a>
        )}
      </div>

      {resumeOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Resume preview"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
            onClick={() => setResumeOpen(false)}
          >
            <div
              className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg)] px-4 py-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent)]">
                  <FiFileText className="h-4 w-4" />
                  <span>{profile.name || "Sumit Kumar"} — Resume</span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={downloadResumeHref}
                    download
                    className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs text-[var(--text)] hover:border-[var(--accent)]"
                  >
                    <FiDownload className="h-3.5 w-3.5" />
                    Download
                  </a>
                  <a
                    href={viewResumeHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs text-[var(--text)] hover:border-[var(--accent)]"
                  >
                    <FiExternalLink className="h-3.5 w-3.5" />
                    Open
                  </a>
                  <button
                    type="button"
                    onClick={() => setResumeOpen(false)}
                    aria-label="Close resume preview"
                    className="rounded-md p-1.5 text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
                  >
                    <FiX className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <iframe
                src={viewResumeHref}
                title="Resume PDF preview"
                className="h-[75vh] w-full bg-white"
              />
            </div>
          </div>,
          document.body
        )}
    </aside>
  );
}
