import { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from "react-icons/fi";
import PopCard from "../ui/PopCard.jsx";

export default function ProjectVisuals({ images = [], title }) {
  const [activeIdx, setActiveIdx] = useState(null);
  const trackRef = useRef(null);

  useEffect(() => {
    if (activeIdx === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight") setActiveIdx((idx) => (idx + 1) % images.length);
      if (e.key === "ArrowLeft") setActiveIdx((idx) => (idx - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIdx, images.length]);

  if (!images || images.length === 0) return null;

  const activeImage = activeIdx !== null ? images[activeIdx] : null;

  const scrollTrack = (direction) => {
    if (!trackRef.current) return;
    const amount = Math.max(trackRef.current.clientWidth * 0.75, 320);
    trackRef.current.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  return (
    <section className="mb-8 space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-sm font-semibold text-[var(--accent)]">Project Visuals</h2>

        {images.length > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll visuals left"
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--text)] transition-colors hover:border-[var(--accent)]"
            >
              <FiChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll visuals right"
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--text)] transition-colors hover:border-[var(--accent)]"
            >
              <FiChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <div
        ref={trackRef}
        aria-label="Project visual cards"
        className="visual-scroll flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 pt-1"
      >
        {images.map((img, idx) => (
          <PopCard
            key={`${img.url}-${idx}`}
            className="w-[85%] shrink-0 snap-start overflow-hidden p-3 sm:w-[400px]"
          >
            <button
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="group relative block w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg)] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            >
              <img
                src={img.url}
                alt={img.caption || `${title} visual ${idx + 1}`}
                loading="lazy"
                className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute right-2 top-2 rounded-md bg-black/70 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100">
                <FiMaximize2 className="h-3.5 w-3.5" />
              </span>
            </button>
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <p className="truncate text-xs font-medium text-[var(--text)]">
                {img.caption || `${title} — Screen ${idx + 1}`}
              </p>
              <span className="shrink-0 text-[11px] text-[var(--muted)]">
                {String(idx + 1).padStart(2, "0")}
              </span>
            </div>
          </PopCard>
        ))}
      </div>

      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.caption || `${title} visual preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveIdx(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="text-xs font-semibold text-[var(--text)]">
                {activeImage.caption || `${title} — Visual ${activeIdx + 1}`}
              </p>
              <button
                type="button"
                onClick={() => setActiveIdx(null)}
                aria-label="Close visual preview"
                className="rounded-md border border-[var(--border)] p-1.5 text-[var(--muted)] hover:text-[var(--text)]"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg)]">
              <img
                src={activeImage.url}
                alt={activeImage.caption || `${title} visual ${activeIdx + 1}`}
                className="max-h-[72vh] w-full object-contain"
              />
            </div>

            {images.length > 1 && (
              <div className="mt-3 flex items-center justify-between text-xs text-[var(--muted)]">
                <button
                  type="button"
                  onClick={() => setActiveIdx((activeIdx - 1 + images.length) % images.length)}
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] px-3 py-1.5 text-[var(--text)] hover:border-[var(--accent)]"
                >
                  <FiChevronLeft className="h-3.5 w-3.5" />
                  Previous
                </button>
                <span>
                  {activeIdx + 1} / {images.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIdx((activeIdx + 1) % images.length)}
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] px-3 py-1.5 text-[var(--text)] hover:border-[var(--accent)]"
                >
                  Next
                  <FiChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
