import { useEffect, useRef } from "react";
import { useTheme } from "../../hooks/useTheme.js";

const CODE_TOKENS = [
  "0",
  "1",
  "{}",
  "=>",
  "&&",
  "</>",
  "fn()",
  "const",
  "async",
  "git",
  "npm",
  "200",
  "API",
];

export default function HeroCanvas() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let visible = true;
    const pointer = { x: 0.5, y: 0.5 };
    const isDev = theme === "developer";
    let drops = [];

    const resetDrops = () => {
      const colWidth = 28;
      const cols = Math.max(1, Math.floor(canvas.width / colWidth));
      drops = Array.from({ length: cols }, (_, i) => ({
        y: (i * 37) % Math.max(canvas.height, 120),
        speed: 0.55 + (i % 4) * 0.25,
        tokenIdx: i % CODE_TOKENS.length,
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
      if (isDev) resetDrops();
    };
    resize();

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    const onMove = (e) => {
      pointer.x = e.clientX / Math.max(window.innerWidth, 1);
      pointer.y = e.clientY / Math.max(window.innerHeight, 1);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });

    const draw = () => {
      if (visible && canvas.width > 0 && canvas.height > 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const accent =
          getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() ||
          (isDev ? "#00ff41" : "#58a6ff");

        if (isDev) {
          // Subtle terminal grid
          ctx.strokeStyle = accent;
          ctx.globalAlpha = 0.06;
          ctx.lineWidth = 1;
          const grid = 40;
          const shiftX = (pointer.x - 0.5) * 8;
          const shiftY = (pointer.y - 0.5) * 8;
          for (let x = shiftX % grid; x < canvas.width; x += grid) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
          }
          for (let y = shiftY % grid; y < canvas.height; y += grid) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
          }

          // Falling coder syntax stream
          ctx.fillStyle = accent;
          ctx.font = '11px "JetBrains Mono", monospace';
          drops.forEach((drop, colIdx) => {
            const x = colIdx * 28 + 8;
            const token = CODE_TOKENS[(drop.tokenIdx + Math.floor(drop.y / 48)) % CODE_TOKENS.length];
            ctx.globalAlpha = 0.22;
            ctx.fillText(token, x, drop.y);
            ctx.globalAlpha = 0.08;
            ctx.fillText(CODE_TOKENS[(drop.tokenIdx + 3) % CODE_TOKENS.length], x, drop.y - 22);
            drop.y += drop.speed;
            if (drop.y > canvas.height + 24) {
              drop.y = -16;
            }
          });
          ctx.globalAlpha = 1;
        } else {
          ctx.fillStyle = accent;
          const gap = 34;
          const offsetX = (pointer.x - 0.5) * 14;
          const offsetY = (pointer.y - 0.5) * 14;

          ctx.globalAlpha = 0.16;
          for (let x = 16; x < canvas.width; x += gap) {
            for (let y = 16; y < canvas.height; y += gap) {
              ctx.beginPath();
              ctx.arc(x + offsetX, y + offsetY, 1.1, 0, Math.PI * 2);
              ctx.fill();
            }
          }
          ctx.globalAlpha = 1;
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${
        theme === "developer"
          ? "[mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]"
          : ""
      }`}
    />
  );
}
