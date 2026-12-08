import { useTheme } from "../../hooks/useTheme.js";

export default function AboutSection({ profile }) {
  const { theme } = useTheme();
  const isDev = theme === "developer";
  const initials = (profile.name || "SK")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <h2 className="text-xl font-bold text-[var(--text)] sm:text-2xl">
        {isDev ? "// about-me" : "About Me"}
      </h2>
      {isDev && (
        <p className="mt-1 text-sm text-[var(--muted)]">cat README.md | head -n 5</p>
      )}

      <div className="mt-6 grid items-center gap-8 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:grid-cols-[120px_1fr]">
        {profile.avatar ? (
          <img
            src={profile.avatar}
            alt={profile.name}
            loading="lazy"
            className="h-28 w-28 rounded-xl border border-[var(--border)] object-cover"
          />
        ) : (
          <div
            className="flex h-28 w-28 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] text-2xl font-bold text-[var(--accent)]"
            aria-label={profile.name}
          >
            {initials}
          </div>
        )}

        <div>
          {isDev && (
            <div className="mb-2 font-mono text-xs text-[var(--accent)]">
              # {profile.name} — README.md
            </div>
          )}
          <p className="max-w-2xl font-sans text-sm leading-relaxed text-[var(--text)] sm:text-base">
            {isDev ? `> ${profile.bio}` : profile.bio}
          </p>
          {profile.location && (
            <p className="mt-3 text-xs text-[var(--muted)]">
              {isDev ? `location: "${profile.location}"` : profile.location}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
