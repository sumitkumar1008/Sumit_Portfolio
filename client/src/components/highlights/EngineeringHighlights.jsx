import { Link } from "react-router-dom";
import {
  FiBarChart2,
  FiCpu,
  FiDatabase,
  FiServer,
  FiTerminal,
  FiZap,
} from "react-icons/fi";
import MetricBadge from "./MetricBadge.jsx";
import PopCard from "../ui/PopCard.jsx";
import { useTheme } from "../../hooks/useTheme.js";

const apiDocsUrl = (import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1").replace(
  /\/api\/v1\/?$/,
  "/api/docs"
);

const HIGHLIGHTS = [
  {
    title: "MERN Analytics & Scale",
    Icon: FiBarChart2,
    summary:
      "Built role-based real-time dashboards over 1.1M records (600K plan + 500K pendency) across 13+ network domains with global filters, drill-downs, and Excel export.",
    evidence: "View Cygnet case study",
    to: "/projects/cygnet-analytics-dashboard",
    sectionId: null,
  },
  {
    title: "AI & LLM Integration",
    Icon: FiCpu,
    summary:
      "Integrated an AI chatbot for instant natural-language answers on operational dashboards, backed by prompt engineering and IBM AI & ML (Python, TensorFlow) training.",
    evidence: "View Cygnet case study",
    to: "/projects/cygnet-analytics-dashboard",
    sectionId: null,
  },
  {
    title: "Python & Flask Automation",
    Icon: FiZap,
    summary:
      "Automated multi-format data processing and MTTI/MTTA/MTTAck/MTTR/MTTr KPI calculations (200K+ records in 45–60s), tested in Postman and deployed on Render.",
    evidence: "View KPI Calculator",
    to: "/projects/kpi-calculator-automation",
    sectionId: null,
  },
  {
    title: "Database & Data Modeling",
    Icon: FiDatabase,
    summary:
      "Designed MongoDB, MySQL, and SQL queries powering lifecycle, aging, and region/circle/zone analytics plus NSTT cross-report linking (NAMO & Remedy).",
    evidence: "Explore database stack",
    to: null,
    sectionId: "stack",
  },
  {
    title: "Core CS & Problem Solving",
    Icon: FiTerminal,
    summary:
      "Applied C++, C, DSA, OOPs, DBMS, OS, and Computer Networks fundamentals (B.Tech CSE AI, CGPA 8.06) to rule-based classification and fast report processing.",
    evidence: "View education",
    to: null,
    sectionId: "education",
  },
  {
    title: "Production API & DevOps",
    Icon: FiServer,
    summary:
      "Versioned Express REST API (/api/v1), JWT auth with httpOnly refresh cookies, Swagger OpenAPI docs, Render deployment config, and GitHub Actions CI powering this portfolio.",
    evidence: "Open /api/docs",
    to: apiDocsUrl,
    external: true,
    sectionId: null,
  },
];

export default function EngineeringHighlights() {
  const { theme } = useTheme();
  const isDev = theme === "developer";

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="highlights" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[var(--text)] sm:text-2xl">
            {isDev ? "// engineering-highlights" : "Engineering Highlights"}
          </h2>
          {isDev && (
            <p className="mt-1 text-sm text-[var(--muted)]">
              tail -f ./runtime/highlights.log --level=INFO
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <MetricBadge label={isDev ? "analytics" : "Analytics"} value="1.1M records" tone="success" />
          <MetricBadge label={isDev ? "kpi batch" : "KPI Batch"} value="200K+ in 45–60s" tone="success" />
          <MetricBadge label={isDev ? "domains" : "Domains"} value="13+ network" tone="accent" />
          <MetricBadge label={isDev ? "cgpa" : "CGPA"} value="8.06" tone="accent" />
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {HIGHLIGHTS.map(({ title, Icon, summary, evidence, to, external, sectionId }, idx) => (
          <PopCard key={title} className="flex flex-col justify-between">
            <div>
              {isDev && (
                <div className="mb-2 font-mono text-[11px] text-[var(--muted)]">
                  <span className="text-[var(--accent2)]">[LOG #{String(idx + 1).padStart(2, "0")}]</span>{" "}
                  status=OK
                </div>
              )}
              <div className="flex items-center gap-2.5 text-[var(--accent)]">
                <Icon className="h-4 w-4" />
                <h3 className="text-sm font-semibold text-[var(--text)]">
                  {isDev ? `logger.info("${title}")` : title}
                </h3>
              </div>
              <p className="mt-2.5 font-sans text-sm leading-relaxed text-[var(--muted)]">
                {isDev ? `// ${summary}` : summary}
              </p>
            </div>
            <div className="mt-4 border-t border-[var(--border)] pt-3">
              {sectionId ? (
                <button
                  type="button"
                  onClick={() => scrollToSection(sectionId)}
                  className="text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  {isDev ? `$ ${evidence.toLowerCase()}` : evidence}
                </button>
              ) : external ? (
                <a
                  href={to}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  {isDev ? `$ ${evidence.toLowerCase()}` : evidence}
                </a>
              ) : (
                <Link
                  to={to}
                  className="text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  {isDev ? `$ ${evidence.toLowerCase()}` : evidence}
                </Link>
              )}
            </div>
          </PopCard>
        ))}
      </div>
    </section>
  );
}
