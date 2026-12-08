import { FiBookOpen } from "react-icons/fi";
import { useTheme } from "../../hooks/useTheme.js";
import Badge from "../ui/Badge.jsx";
import PopCard from "../ui/PopCard.jsx";

export default function EducationSection({ experiences }) {
  const { theme } = useTheme();
  const isDev = theme === "developer";
  const educationEntries = (experiences || []).filter((exp) => exp.type === "education");

  if (educationEntries.length === 0) return null;

  return (
    <section id="education" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <h2 className="text-xl font-bold text-[var(--text)] sm:text-2xl">
        {isDev ? "// education" : "Education"}
      </h2>
      {isDev && (
        <p className="mt-1 text-sm text-[var(--muted)]">
          cat education.yaml --verified
        </p>
      )}

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {educationEntries.map((edu) => (
          <PopCard key={edu._id} className="flex flex-col justify-between">
            <div>
              {isDev && (
                <div className="mb-2 border-b border-[var(--border)] pb-2 font-mono text-[11px] text-[var(--muted)]">
                  record_type: <span className="text-[var(--accent)]">&quot;education&quot;</span>
                </div>
              )}
              <div className="flex items-center justify-between gap-2 text-xs text-[var(--muted)]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent)]">
                  <FiBookOpen className="h-3.5 w-3.5" />
                  {edu.startDate} – {edu.endDate || (edu.current ? "Present" : "")}
                </span>
                {edu.location && <span>{edu.location}</span>}
              </div>

              <h3 className="mt-2.5 text-base font-semibold text-[var(--text)]">
                {isDev ? `degree: "${edu.role}"` : edu.role}
              </h3>
              <p className="mt-1 text-xs font-medium text-[var(--accent2)]">
                {isDev ? `institution: "${edu.company}"` : edu.company}
              </p>

              <ul className="mt-3 space-y-1.5 font-sans text-sm text-[var(--muted)]">
                {(edu.bullets || []).map((bullet, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[var(--accent2)]">{isDev ? "-" : "•"}</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {edu.techUsed && edu.techUsed.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3">
                {edu.techUsed.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            )}
          </PopCard>
        ))}
      </div>
    </section>
  );
}
