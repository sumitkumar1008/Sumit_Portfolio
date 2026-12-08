export default function MetricBadge({ label, value, tone = "success" }) {
  return (
    <div className="inline-flex overflow-hidden rounded-md border border-[var(--border)] text-[11px]">
      <span className="bg-[var(--surface)] px-2 py-0.5 text-[var(--muted)]">{label}</span>
      <span
        className={`px-2 py-0.5 font-semibold text-black ${
          tone === "success" ? "bg-[var(--accent2)]" : "bg-[var(--accent)]"
        }`}
      >
        {value}
      </span>
    </div>
  );
}
