import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiArrowLeft, FiExternalLink, FiGithub } from "react-icons/fi";
import { useProject } from "../hooks/usePortfolio.js";
import CaseStudy from "../components/projects/CaseStudy.jsx";
import ProjectVisuals from "../components/projects/ProjectVisuals.jsx";
import Badge from "../components/ui/Badge.jsx";
import Skeleton from "../components/ui/Skeleton.jsx";

export default function ProjectDetails() {
  const { slug = "" } = useParams();
  const { data: project, loading, error } = useProject(slug);

  if (loading && !project) {
    return (
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-16 sm:px-6">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-48 w-full rounded-xl" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-[var(--text)]">Project not found</h1>
        <p className="mt-2 font-sans text-sm text-[var(--muted)]">
          No case study matched the requested slug.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-black"
        >
          <FiArrowLeft className="h-3.5 w-3.5" />
          Back home
        </Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{project.title} — Case Study</title>
        <meta name="description" content={project.summary} />
      </Helmet>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)] hover:text-[var(--accent)]"
        >
          <FiArrowLeft className="h-3.5 w-3.5" />
          Back to projects
        </Link>

        <header className="mt-6 border-b border-[var(--border)] pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
            <Badge variant="accent">{project.category}</Badge>
            <span>{project.role}</span>
            {project.duration && <span>• {project.duration}</span>}
          </div>

          <h1 className="mt-3 text-2xl font-bold text-[var(--text)] sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-3 font-sans text-base text-[var(--muted)]">{project.summary}</p>

          {project.metrics && project.metrics.length > 0 && (
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5"
                >
                  <div className="text-lg font-bold text-[var(--accent2)]">{m.value}</div>
                  <div className="text-xs text-[var(--muted)]">{m.label}</div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            {(project.techStack || []).map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-black"
              >
                <FiExternalLink className="h-3.5 w-3.5" />
                Live demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--text)] hover:border-[var(--accent)]"
              >
                <FiGithub className="h-3.5 w-3.5" />
                View repository
              </a>
            )}
          </div>
        </header>

        <div className="mt-8">
          <ProjectVisuals images={project.images} title={project.title} />
          <CaseStudy project={project} />
        </div>
      </article>
    </>
  );
}
