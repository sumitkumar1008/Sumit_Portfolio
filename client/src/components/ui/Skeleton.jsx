export default function Skeleton({ className = "h-6 w-full" }) {
  return (
    <div
      className={`animate-pulse rounded-md bg-[var(--border)]/50 ${className}`}
      aria-hidden="true"
    />
  );
}
