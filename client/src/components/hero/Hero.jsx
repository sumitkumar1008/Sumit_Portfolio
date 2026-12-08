import { lazy, Suspense } from "react";
import { FiDownload, FiFolder, FiSend } from "react-icons/fi";
import { TypeAnimation } from "react-type-animation";
import { useTheme } from "../../hooks/useTheme.js";
import { resolveResumeUrl } from "../../services/api.js";
import QuickViewCard from "./QuickViewCard.jsx";
import TiltCard from "../ui/TiltCard.jsx";
import MagneticButton from "../ui/MagneticButton.jsx";

const HeroCanvas = lazy(() => import("./HeroCanvas.jsx"));

export default function Hero({ profile }) {
  const { theme } = useTheme();
  const isDev = theme === "developer";
  const rolesSequence =
    profile.roles && profile.roles.length > 0
      ? profile.roles.flatMap((role) => [role, 1800])
      : ["Full Stack Developer (MERN)", 1800, "REST API & Backend Engineer", 1800];

  const resumeHref = resolveResumeUrl(profile.resumeUrl);
  const isExternalResume = /^https?:\/\//i.test(profile.resumeUrl || "");

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden">
      <Suspense fallback={null}>
        <HeroCanvas />
      </Suspense>

      <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:pt-20">
        <div className="grid items-start gap-6 sm:gap-10 lg:grid-cols-[1.25fr_0.95fr]">
          <div className="min-w-0">
            {isDev && (
              <div className="mb-3 break-words font-mono text-[11px] text-[var(--muted)] sm:text-xs">
                <span className="text-[var(--accent2)]">sumit@portfolio</span>:~/workspace{" "}
                <span className="text-[var(--accent)]">(main*)</span> $ whoami
              </div>
            )}
            <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--muted)] sm:mb-5">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent2)]" />
              <span className="truncate">
                {isDev
                  ? "> building: AI-driven analytics & MERN apps"
                  : "Open to SDE & Full Stack roles"}
              </span>
            </div>

            <h1 className="break-words text-2xl font-bold tracking-tight text-[var(--text)] sm:text-5xl">
              {isDev ? `const dev = "${profile.name}";` : profile.name}
            </h1>

            <div className="mt-2.5 min-h-[1.75rem] text-sm font-medium text-[var(--accent)] sm:mt-3 sm:min-h-[2rem] sm:text-xl">
              {isDev && <span className="mr-2 text-[var(--muted)]">&gt;</span>}
              <TypeAnimation
                sequence={rolesSequence}
                wrapper="span"
                speed={45}
                repeat={Infinity}
              />
            </div>

            <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-[var(--muted)] sm:mt-4 sm:text-lg">
              {isDev ? `// ${profile.pitch}` : profile.pitch}
            </p>

            <p className="mt-3 text-xs text-[var(--muted)]">{profile.availability}</p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
              <MagneticButton
                onClick={() => scrollTo("projects")}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-black sm:px-5 sm:text-sm"
              >
                <FiFolder className="h-4 w-4" />
                View projects
              </MagneticButton>

              <a
                href={resumeHref}
                target={isExternalResume ? "_blank" : undefined}
                rel={isExternalResume ? "noreferrer" : undefined}
                download
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] sm:px-5 sm:text-sm"
              >
                <FiDownload className="h-4 w-4" />
                Download resume
              </a>

              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] sm:px-5 sm:text-sm"
              >
                <FiSend className="h-4 w-4" />
                Contact me
              </button>
            </div>
          </div>

          <TiltCard className="min-w-0">
            <QuickViewCard profile={profile} />
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
