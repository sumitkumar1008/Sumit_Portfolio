import { motion, useMotionValue, useSpring } from "framer-motion";
import { canHoverFine } from "../../utils/motion.js";

export default function MagneticButton({
  children,
  onClick,
  type = "button",
  className = "",
  disabled = false,
}) {
  const x = useSpring(useMotionValue(0), { stiffness: 150, damping: 14 });
  const y = useSpring(useMotionValue(0), { stiffness: 150, damping: 14 });
  const enabled = canHoverFine();

  const move = (e) => {
    if (!enabled || disabled) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      type={type}
      disabled={disabled}
      style={enabled ? { x, y } : undefined}
      onMouseMove={move}
      onMouseLeave={reset}
      onClick={onClick}
      whileTap={{ scale: 0.96 }}
      className={
        className ||
        "inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-black"
      }
    >
      {children}
    </motion.button>
  );
}
