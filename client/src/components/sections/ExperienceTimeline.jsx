import { FiExternalLink } from "react-icons/fi";
import { useTheme } from "../../hooks/useTheme.js";
import Badge from "../ui/Badge.jsx";

const COMMIT_HASHES = ["9f3a2c1", "4b7d10e", "1c8e5a4", "7a2f9b3", "3d9c0e2"];

export default function ExperienceTimeline({ experiences }) {
  const { theme } = useTheme();
  const isDev = theme === "developer";

  const workEntries = (experiences || [])
    .filter((exp) => exp.type !== "education")
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <h2 className="text-xl font-bold text-[var(--text)] sm:text-2xl">
        {isDev ? "/* experience */" : "Experience"}
      </h2>
      {isDev && <p className="mt-1 text-sm text-[var(--muted)]">git log --stat --internships</p>}

      <div
        className={`relative mt-8 space-y-6 ${
          isDev ? "border-l-2 border-[var(--border)] pl-4 sm:pl-6" : ""
        }`}
      >
        {workEntries.map((exp, idx) => {
          const hash = COMMIT_HASHES[idx % COMMIT_HASHES.length];
          return (
            <article
              key={exp._id}
              className="relative rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5"
            >
              {isDev && (
                <span
                  className="absolute -left-[23px] top-6 h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-[var(--bg)] sm:-left-[31px]"
                  aria-hidden="true"
                />
              )}

              {isDev && (
                <div className="mb-2 space-y-1 border-b border-[var(--border)] pb-2 font-mono text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-[var(--accent)]">
                      commit {hash}{" "}
                      {idx === 0 && (
                        <span className="text-[var(--accent2)]">(HEAD -&gt; main)</span>
                      )}
                    </div>
                    <Badge variant="default">{exp.type}</Badge>
                  </div>
                  <div className="text-[11px] text-[var(--muted)]">
                    Author: Sumit Kumar &lt;sumitkr0810@gmail.com&gt; | Date: {exp.startDate} –{" "}
                    {exp.current ? "Present" : exp.endDate}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-[var(--text)]">
                    {exp.role} — {exp.company}
                  </h3>
                  <span className="text-xs text-[var(--muted)]">
                    {exp.startDate} – {exp.current ? "Present" : exp.endDate}
                    {exp.location ? ` · ${exp.location}` : ""}
                  </span>
                </div>

                {exp.certificateUrl && (
                  <a
                    href={exp.certificateUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-2.5 py-1 text-xs font-medium text-[var(--accent)] hover:underline"
                  >
                    Certificate
                    <FiExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>

              <ul className="mt-3 space-y-1.5 font-sans text-sm text-[var(--muted)]">
                {(exp.bullets || []).map((bullet, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[var(--accent2)]">{isDev ? "+" : "•"}</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {exp.techUsed && exp.techUsed.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.techUsed.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
