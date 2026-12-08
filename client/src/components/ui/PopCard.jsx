import { motion } from "framer-motion";
import { SPRING } from "../../utils/motion.js";

export default function PopCard({ children, className = "" }) {
  return (
    <motion.div
      whileHover={{ scale: 1.025, y: -4 }}
      whileTap={{ scale: 0.99 }}
      transition={SPRING}
      className={`rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors duration-200 hover:border-[var(--accent)] ${className}`}
    >
      {children}
    </motion.div>
  );
}
