import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { useTheme } from "../hooks/useTheme.js";
import {
  useExperiences,
  useGithubStats,
  useProfile,
  useProjects,
  useSkills,
} from "../hooks/usePortfolio.js";
import Hero from "../components/hero/Hero.jsx";
import ProjectCard from "../components/projects/ProjectCard.jsx";
import EngineeringHighlights from "../components/highlights/EngineeringHighlights.jsx";
import TechStack from "../components/sections/TechStack.jsx";
import ExperienceTimeline from "../components/sections/ExperienceTimeline.jsx";
import EducationSection from "../components/sections/EducationSection.jsx";
import GithubActivity from "../components/sections/GithubActivity.jsx";
import AboutSection from "../components/sections/AboutSection.jsx";
import ContactSection from "../components/sections/ContactSection.jsx";
import Skeleton from "../components/ui/Skeleton.jsx";
import TiltCard from "../components/ui/TiltCard.jsx";
import GlowBorder from "../components/ui/GlowBorder.jsx";
import { RevealGroup, RevealItem } from "../components/ui/Reveal.jsx";

export default function Home() {
  const { theme } = useTheme();
  const isDev = theme === "developer";

  const { data: profile, loading: loadingProfile } = useProfile();
  const { data: projects, loading: loadingProjects } = useProjects("all");
  const { data: skills } = useSkills();
  const { data: experiences } = useExperiences();
  const { data: githubStats } = useGithubStats();
  const githubProfileUrl = profile?.socials?.github || "https://github.com/sumitkumar1008";

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "Full Stack Developer (MERN)",
    description: profile.pitch,
    email: profile.email,
    sameAs: Object.values(profile.socials || {}).filter(Boolean),
  };

  return (
    <>
      <Helmet>
        <title>{profile.name} — Full Stack Developer (MERN)</title>
        <meta name="description" content={profile.pitch} />
        <meta property="og:title" content={`${profile.name} — Full Stack Developer (MERN)`} />
        <meta property="og:description" content={profile.pitch} />
        <meta property="og:image" content="/og-image.svg" />
        <script type="application/ld+json">{JSON.stringify(personSchema)}</script>
      </Helmet>

      <div>
        {loadingProfile && !profile ? (
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <Skeleton className="h-64 w-full rounded-xl" />
          </div>
        ) : (
          <Hero profile={profile} />
        )}

        <section id="projects" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-[var(--text)] sm:text-2xl">
                {isDev ? "// projects" : "Projects"}
              </h2>
              {isDev && (
                <p className="mt-1 text-sm text-[var(--muted)]">
                  ls -la ./projects --format=manifest
                </p>
              )}
            </div>
            <a
              href={githubProfileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FiGithub className="h-3.5 w-3.5" />
              {isDev ? "$ gh repo list" : "View more"}
              <FiArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {loadingProjects && projects.length === 0 ? (
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-72 w-full rounded-xl" />
              ))}
            </div>
          ) : (
            <RevealGroup className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <RevealItem key={project.slug || project._id} className="h-full">
                  <motion.div layout className="h-full">
                    <GlowBorder className="h-full">
                      <TiltCard className="h-full">
                        <ProjectCard project={project} />
                      </TiltCard>
                    </GlowBorder>
                  </motion.div>
                </RevealItem>
              ))}
            </RevealGroup>
          )}
        </section>

        <ExperienceTimeline experiences={experiences} />
        <TechStack skills={skills} />
        <EngineeringHighlights />
        <GithubActivity stats={githubStats} profile={profile} />
        <EducationSection experiences={experiences} />
        <AboutSection profile={profile} />
        <ContactSection profile={profile} />
      </div>
    </>
  );
}
