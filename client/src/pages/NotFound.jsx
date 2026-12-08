import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiArrowLeft } from "react-icons/fi";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 — Page Not Found</title>
      </Helmet>

      <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
        <p className="font-mono text-sm font-semibold text-[var(--accent)]">404</p>
        <h1 className="mt-2 text-2xl font-bold text-[var(--text)] sm:text-3xl">Route not found</h1>
        <p className="mt-3 font-sans text-sm text-[var(--muted)]">
          The page you requested does not exist or has moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-black"
        >
          <FiArrowLeft className="h-3.5 w-3.5" />
          Return home
        </Link>
      </div>
    </>
  );
}
