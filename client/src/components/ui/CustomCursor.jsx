import { useEffect, useState } from "react";
import { canHoverFine } from "../../utils/motion.js";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!canHoverFine()) return;
    setEnabled(true);

    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY });
    const onOver = (e) => {
      const target = e.target;
      if (target && target.closest("a, button, [role='button'], input, textarea")) {
        setActive(true);
      } else {
        setActive(false);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 h-2 w-2 rounded-full bg-[var(--accent)]"
        style={{
          transform: `translate3d(${pos.x - 4}px, ${pos.y - 4}px, 0)`,
        }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-50 rounded-full border border-[var(--accent)]/60 transition-transform duration-150 ${
          active ? "h-9 w-9" : "h-6 w-6"
        }`}
        style={{
          transform: `translate3d(${pos.x - (active ? 18 : 12)}px, ${pos.y - (active ? 18 : 12)}px, 0)`,
        }}
      />
    </>
  );
}
