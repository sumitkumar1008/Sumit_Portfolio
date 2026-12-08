import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Toaster, toast } from "sonner";
import { FiTerminal } from "react-icons/fi";
import Lenis from "lenis";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { useTheme } from "./hooks/useTheme.js";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import Home from "./pages/Home.jsx";
import PrivateRoute from "./components/PrivateRoute.jsx";
import Skeleton from "./components/ui/Skeleton.jsx";
import ScrollProgress from "./components/ui/ScrollProgress.jsx";
import CustomCursor from "./components/ui/CustomCursor.jsx";
import BootSequence from "./components/terminal/BootSequence.jsx";
import { DURATION } from "./utils/motion.js";

const ProjectDetails = lazy(() => import("./pages/ProjectDetails.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));
const AdminLogin = lazy(() => import("./pages/admin/Login.jsx"));
const AdminDashboard = lazy(() => import("./pages/admin/Dashboard.jsx"));
const Terminal = lazy(() => import("./components/terminal/Terminal.jsx"));
const CommandPalette = lazy(() => import("./components/CommandPalette.jsx"));

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

function PageLoader() {
  return (
    <div className="mx-auto max-w-5xl space-y-4 px-4 py-16 sm:px-6">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-48 w-full rounded-xl" />
    </div>
  );
}

function AppRoutes() {
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const isDev = theme === "developer";
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    if (!isDev) setTerminalOpen(false);
  }, [isDev]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (navigator.webdriver || /jsdom/i.test(navigator.userAgent)) return;

    const lenis = new Lenis({ duration: 1.1 });
    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    let konamiIdx = 0;

    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
        return;
      }
      if (e.ctrlKey && e.key === "`" && isDev) {
        e.preventDefault();
        setTerminalOpen((v) => !v);
        return;
      }

      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === KONAMI[konamiIdx]) {
        konamiIdx += 1;
        if (konamiIdx === KONAMI.length) {
          konamiIdx = 0;
          setTheme("developer");
          toast.success("Konami code accepted: developer mode enabled.");
        }
      } else {
        konamiIdx = 0;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDev, setTheme]);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <ScrollProgress />
      <CustomCursor />
      {isDev && <BootSequence />}
      <Navbar />

      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: DURATION.fast }}
            >
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/projects/:slug" element={<ProjectDetails />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route
                  path="/admin"
                  element={
                    <PrivateRoute>
                      <AdminDashboard />
                    </PrivateRoute>
                  }
                />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </main>

      <Footer />

      {isDev && (
        <button
          type="button"
          onClick={() => setTerminalOpen((v) => !v)}
          aria-label="Open interactive terminal"
          title="Interactive terminal (Ctrl+`)"
          className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-xs font-semibold text-[var(--accent)] shadow-lg transition-transform hover:-translate-y-0.5 hover:border-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] sm:bottom-5 sm:right-5 sm:px-4 sm:py-3"
        >
          <FiTerminal className="h-4 w-4 shrink-0" />
          <span>Terminal</span>
        </button>
      )}

      <Suspense fallback={null}>
        {isDev && terminalOpen && (
          <Terminal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
        )}
        {paletteOpen && (
          <CommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            onOpenTerminal={() => {
              setTheme("developer");
              setTerminalOpen(true);
            }}
          />
        )}
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <AuthProvider>
          <MotionConfig reducedMotion="user">
            <BrowserRouter>
              <AppRoutes />
              <Toaster position="bottom-right" richColors />
            </BrowserRouter>
          </MotionConfig>
        </AuthProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}
