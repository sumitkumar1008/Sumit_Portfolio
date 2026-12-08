export default function Badge({ children, variant = "default", className = "" }) {
  const styles =
    variant === "accent"
      ? "border-[var(--accent)]/40 bg-[var(--accent)]/10 text-[var(--accent)]"
      : variant === "success"
        ? "border-[var(--accent2)]/40 bg-[var(--accent2)]/10 text-[var(--accent2)]"
        : "border-[var(--border)] bg-[var(--bg)] text-[var(--muted)]";

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
