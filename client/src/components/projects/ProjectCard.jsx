import { Link } from "react-router-dom";
import { FiBookOpen, FiExternalLink, FiGithub, FiImage } from "react-icons/fi";
import Badge from "../ui/Badge.jsx";
import { useTheme } from "../../hooks/useTheme.js";

export default function ProjectCard({ project }) {
  const { theme } = useTheme();
  const isDev = theme === "developer";
  const coverImage = project.images?.[0]?.url || project.architectureImage || "";
  const visualCount = project.images?.length || 0;

  return (
    <article className="group flex h-full flex-col justify-between p-5">
      <div>
        {isDev && (
          <div className="mb-3 flex items-center justify-between border-b border-[var(--border)] pb-2 font-mono text-[11px] text-[var(--muted)]">
            <span className="truncate text-[var(--accent)]">./{project.slug}.json</span>
            <span>[{project.category}]</span>
          </div>
        )}
        {coverImage && (
          <Link
            to={`/projects/${project.slug}`}
            className="relative mb-4 block overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg)]"
          >
            <img
              src={coverImage}
              alt={`${project.title} preview`}
              loading="lazy"
              className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/75 via-transparent to-transparent p-2.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-white">
                <FiImage className="h-3.5 w-3.5" />
                {visualCount > 1 ? `${visualCount} visuals` : "View visuals"}
              </span>
              <span className="text-[11px] font-semibold text-[#58a6ff]">Open project →</span>
            </div>
          </Link>
        )}

        <div className="flex items-start justify-between gap-3">
          <span className="text-xs text-[var(--muted)]">
            {project.role} {project.duration ? `(${project.duration})` : ""}
          </span>
          <Badge variant="accent" className="capitalize">
            {project.category}
          </Badge>
        </div>

        <h3 className="mt-2.5 text-base font-semibold text-[var(--text)] group-hover:text-[var(--accent)]">
          <Link to={`/projects/${project.slug}`}>
            {isDev ? `print("${project.title}")` : project.title}
          </Link>
        </h3>

        <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--muted)]">
          {isDev ? `// ${project.summary}` : project.summary}
        </p>

        {project.metrics && project.metrics.length > 0 && (
          <div className="mt-4 grid grid-cols-3 gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5">
            {project.metrics.slice(0, 3).map((m) => (
              <div key={m.label}>
                <div className="text-xs font-bold text-[var(--accent2)]">{m.value}</div>
                <div className="text-[10px] text-[var(--muted)]">
                  {isDev ? `${m.label.toLowerCase()}:` : m.label}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 6).map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-4 text-xs">
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent)] hover:underline"
        >
          <FiBookOpen className="h-3.5 w-3.5" />
          {isDev ? "$ open case-study" : "Case study"}
        </Link>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--text)]"
          >
            <FiExternalLink className="h-3.5 w-3.5" />
            Live
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--text)]"
          >
            <FiGithub className="h-3.5 w-3.5" />
            Code
          </a>
        )}
      </div>
    </article>
  );
}
