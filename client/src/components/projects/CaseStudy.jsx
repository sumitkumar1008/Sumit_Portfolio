export default function CaseStudy({ project }) {
  const { caseStudy = {} } = project;

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <h2 className="text-sm font-semibold text-[var(--accent)]">Problem</h2>
        <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--text)]">
          {caseStudy.problem || project.description}
        </p>
      </section>

      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <h2 className="text-sm font-semibold text-[var(--accent)]">Architecture &amp; Flow</h2>
        <div className="mt-4 overflow-x-auto">
          {project.architectureImage ? (
            <img
              src={project.architectureImage}
              alt={`${project.title} architecture diagram`}
              className="max-h-80 rounded-lg border border-[var(--border)]"
            />
          ) : (
            <svg
              viewBox="0 0 720 150"
              className="w-full min-w-[540px] rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2"
              role="img"
              aria-label={`Architecture diagram for ${project.title}`}
            >
              <defs>
                <marker
                  id="arrow"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>
              {[
                { x: 20, label: "Client UI", sub: project.techStack[0] || "React" },
                { x: 200, label: "API Gateway", sub: "Express + Zod" },
                { x: 380, label: "Service Layer", sub: "Business Logic" },
                { x: 560, label: "Data Store", sub: "MongoDB / Cache" },
              ].map((node, i) => (
                <g key={node.label}>
                  <rect
                    x={node.x}
                    y="35"
                    width="140"
                    height="76"
                    rx="10"
                    fill="var(--surface)"
                    stroke="var(--border)"
                    strokeWidth="1.5"
                  />
                  <text
                    x={node.x + 70}
                    y="66"
                    textAnchor="middle"
                    fill="var(--text)"
                    fontSize="12"
                    fontWeight="600"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x + 70}
                    y="88"
                    textAnchor="middle"
                    fill="var(--accent)"
                    fontSize="10"
                  >
                    {node.sub}
                  </text>
                  {i < 3 && (
                    <line
                      x1={node.x + 142}
                      y1="73"
                      x2={node.x + 178}
                      y2="73"
                      stroke="var(--accent)"
                      strokeWidth="1.5"
                      markerEnd="url(#arrow)"
                    />
                  )}
                </g>
              ))}
            </svg>
          )}
        </div>
        {caseStudy.solution && (
          <p className="mt-4 font-sans text-sm leading-relaxed text-[var(--text)]">
            {caseStudy.solution}
          </p>
        )}
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-sm font-semibold text-[var(--accent)]">Key Decisions</h2>
          <ul className="mt-3 space-y-2 font-sans text-sm text-[var(--text)]">
            {(caseStudy.decisions || []).map((d, idx) => (
              <li key={idx} className="flex gap-2">
                <span className="text-[var(--accent2)]">•</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-sm font-semibold text-[var(--accent)]">Challenges Solved</h2>
          <ul className="mt-3 space-y-2 font-sans text-sm text-[var(--text)]">
            {(caseStudy.challenges || []).map((c, idx) => (
              <li key={idx} className="flex gap-2">
                <span className="text-[var(--accent2)]">•</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {caseStudy.result && (
        <section className="rounded-xl border border-[var(--accent2)]/40 bg-[var(--surface)] p-6">
          <h2 className="text-sm font-semibold text-[var(--accent2)]">Measured Result</h2>
          <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--text)]">
            {caseStudy.result}
          </p>
        </section>
      )}
    </div>
  );
}
