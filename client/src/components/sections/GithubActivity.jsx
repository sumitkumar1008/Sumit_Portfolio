import { FiAward, FiExternalLink, FiGitCommit, FiStar, FiUsers } from "react-icons/fi";
import Badge from "../ui/Badge.jsx";
import PopCard from "../ui/PopCard.jsx";
import AnimatedCounter from "../ui/AnimatedCounter.jsx";
import { useTheme } from "../../hooks/useTheme.js";

const CREDENTIALS = [
  {
    title: "Bharti Airtel — Software Development Intern Certificate",
    url: "https://drive.google.com/file/d/10Ykcz3tI87nj5qP9ySWmkjeZjp_MtRxQ/view?usp=sharing",
  },
  {
    title: "IBM — AI & ML Virtual Internship (Python, TensorFlow)",
    url: "https://drive.google.com/file/d/1fSR1cooydqfC5p3HINqw67gnUGebJbkV/view",
  },
  {
    title: "Accenture — Developer & Technology Job Simulation",
    url: "https://drive.google.com/file/d/1bFdqz0bFmDCSXvi4IR5txeUww82DtyI4/view",
  },
  {
    title: "TCS — Collaborative Research Initiative",
    url: "https://drive.google.com/file/d/1nI6boLi-q7RzP-EsbE9otwUJInqtE38k/view",
  },
];

export default function GithubActivity({ stats, profile }) {
  const { theme } = useTheme();
  const isDev = theme === "developer";

  return (
    <section id="github" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[var(--text)] sm:text-2xl">
            {isDev ? "// github-and-achievements" : "GitHub & Credentials"}
          </h2>
          {isDev && (
            <p className="mt-1 text-sm text-[var(--muted)]">
              GET /api/v1/github/stats -&gt; 200 OK (cache: {stats.source}, ttl=3600s)
            </p>
          )}
        </div>
        {profile.socials?.github && (
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-semibold text-[var(--accent)] hover:underline"
          >
            @{stats.username} on GitHub
          </a>
        )}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <PopCard>
          <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
            <FiGitCommit className="h-4 w-4 text-[var(--accent)]" />
            Public repositories
          </div>
          <div className="mt-2 text-2xl font-bold text-[var(--text)]">
            <AnimatedCounter to={stats.repos || 0} />
          </div>
        </PopCard>
        <PopCard>
          <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
            <FiStar className="h-4 w-4 text-[var(--accent)]" />
            Total stars
          </div>
          <div className="mt-2 text-2xl font-bold text-[var(--text)]">
            <AnimatedCounter to={stats.totalStars || 0} />
          </div>
        </PopCard>
        <PopCard>
          <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
            <FiUsers className="h-4 w-4 text-[var(--accent)]" />
            Followers
          </div>
          <div className="mt-2 text-2xl font-bold text-[var(--text)]">
            <AnimatedCounter to={stats.followers || 0} />
          </div>
        </PopCard>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h3 className="text-xs font-semibold text-[var(--accent)]">
            {isDev ? "pinned_repos.json" : "Pinned repositories"}
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {(stats.pinnedRepos || []).map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3.5 transition-colors hover:border-[var(--accent)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--text)]">{repo.name}</span>
                  <span className="text-xs text-[var(--muted)]">★ {repo.stars}</span>
                </div>
                <p className="mt-1.5 line-clamp-2 font-sans text-xs text-[var(--muted)]">
                  {repo.description}
                </p>
                <div className="mt-2">
                  <Badge>{repo.language}</Badge>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h3 className="text-xs font-semibold text-[var(--accent)]">Top languages</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {(stats.topLanguages || []).map((lang) => (
                <Badge key={lang.name} variant="accent">
                  {lang.name} ({lang.count})
                </Badge>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h3 className="flex items-center gap-2 text-xs font-semibold text-[var(--accent)]">
              <FiAward className="h-4 w-4" />
              {isDev ? "verified_certs.log" : "Credentials & Certifications"}
            </h3>
            <ul className="mt-3 space-y-2 font-sans text-xs text-[var(--muted)]">
              {CREDENTIALS.map((cred) => (
                <li key={cred.title} className="flex items-start justify-between gap-2">
                  <span>
                    {isDev ? "[VERIFIED] " : "• "}
                    {cred.title}
                  </span>
                  <a
                    href={cred.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 text-[var(--accent)] hover:underline"
                  >
                    Verify
                    <FiExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
