import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { canHoverFine } from "../../utils/motion.js";

export default function TiltCard({ children, className = "" }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mx}px ${my}px, rgba(88,166,255,0.14), transparent 70%)`;

  const enabled = canHoverFine();

  const onMove = (e) => {
    if (!enabled) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={enabled ? { rotateX, rotateY, transformPerspective: 900 } : undefined}
      whileHover={enabled ? { scale: 1.02 } : undefined}
      className={`relative rounded-xl border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      {enabled && (
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-xl"
          style={{ background: spotlight }}
        />
      )}
      <div className="relative h-full">{children}</div>
    </motion.div>
  );
}
