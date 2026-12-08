import { useEffect, useState } from "react";
import { useTheme } from "../../hooks/useTheme.js";
import Badge from "../ui/Badge.jsx";

const CATEGORY_ORDER = [
  "Languages",
  "Frontend",
  "Backend",
  "Database",
  "DevOps/Tools",
  "AI / LLM",
  "Core CS",
  "Currently learning",
];

const PROFICIENCY_LABEL = {
  daily: "Daily use",
  comfortable: "Comfortable",
  learning: "Learning",
};

const PROFICIENCY_VARIANT = {
  daily: "success",
  comfortable: "accent",
  learning: "default",
};

export default function TechStack({ skills }) {
  const { theme } = useTheme();
  const isDev = theme === "developer";
  const [view, setView] = useState(() => (isDev ? "json" : "grid"));

  useEffect(() => {
    setView(isDev ? "json" : "grid");
  }, [isDev]);

  const grouped = CATEGORY_ORDER.map((category) => ({
    category,
    items: skills.filter((s) => s.category === category),
  })).filter((g) => g.items.length > 0);

  const extraCategories = Array.from(
    new Set(skills.map((s) => s.category).filter((c) => !CATEGORY_ORDER.includes(c)))
  ).map((category) => ({
    category,
    items: skills.filter((s) => s.category === category),
  }));

  const allGroups = [...grouped, ...extraCategories];

  return (
    <section id="stack" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[var(--text)] sm:text-2xl">
            {isDev ? "// tech-stack" : "Tech Stack"}
          </h2>
          {isDev && <p className="mt-1 text-sm text-[var(--muted)]">cat package.json | dependencies</p>}
        </div>

        {isDev && (
          <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setView("json")}
              className={`rounded-md px-3 py-1 transition-colors ${view === "json"
                ? "bg-[var(--accent)] font-semibold text-black"
                : "text-[var(--muted)] hover:text-[var(--text)]"
                }`}
            >
              package.json
            </button>
            <button
              type="button"
              onClick={() => setView("grid")}
              className={`rounded-md px-3 py-1 transition-colors ${view === "grid"
                ? "bg-[var(--accent)] font-semibold text-black"
                : "text-[var(--muted)] hover:text-[var(--text)]"
                }`}
            >
              Grid
            </button>
          </div>
        )}
      </div>

      {view === "json" && isDev ? (
        <div className="mt-8 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
          <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg)]/60 px-4 py-2 font-mono text-[11px] text-[var(--muted)]">
            <span>package.json</span>
            <span>JSON · {skills.length} dependencies</span>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-[var(--text)]">
            {JSON.stringify(
              {
                name: "sumit-kumar-stack",
                version: "2.0.0",
                ...Object.fromEntries(
                  allGroups.map((g) => [
                    g.category.toLowerCase().replace(/[^a-z0-9]+/g, "_"),
                    Object.fromEntries(
                      g.items.map((s) => [s.name, PROFICIENCY_LABEL[s.proficiency]])
                    ),
                  ])
                ),
              },
              null,
              2
            )}
          </pre>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {allGroups.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <h3 className="text-xs font-semibold text-[var(--accent)]">{group.category}</h3>
              <ul className="mt-3 space-y-2.5">
                {group.items.map((skill) => (
                  <li
                    key={skill._id}
                    title={`Proficiency: ${PROFICIENCY_LABEL[skill.proficiency]}`}
                    className="flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="font-medium text-[var(--text)]">{skill.name}</span>
                    <Badge variant={PROFICIENCY_VARIANT[skill.proficiency]}>
                      {PROFICIENCY_LABEL[skill.proficiency]}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
