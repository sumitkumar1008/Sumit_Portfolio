import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { FiLogOut } from "react-icons/fi";
import { useAuth } from "../../hooks/useAuth.js";
import { fetchExperiences, fetchProjects, fetchSkills } from "../../services/portfolio.js";
import { fetchMessagesAdmin } from "../../services/admin.js";
import ProjectsPanel from "./Projects.jsx";
import ExperiencePanel from "./Experience.jsx";
import SkillsPanel from "./Skills.jsx";
import ProfilePanel from "./Profile.jsx";
import MessagesPanel from "./Messages.jsx";

const TABS = ["overview", "projects", "experience", "education", "skills", "profile", "messages"];

export default function Dashboard() {
  const [tab, setTab] = useState("overview");
  const [counts, setCounts] = useState({
    projects: 0,
    skills: 0,
    experience: 0,
    education: 0,
    unread: 0,
    totalMsgs: 0,
  });
  const { user, logout } = useAuth();

  useEffect(() => {
    Promise.allSettled([
      fetchProjects(),
      fetchSkills(),
      fetchExperiences(),
      fetchMessagesAdmin(),
    ]).then(([proj, sk, exp, msgs]) => {
      const msgList = msgs.status === "fulfilled" ? msgs.value || [] : [];
      const expList = exp.status === "fulfilled" ? exp.value || [] : [];
      setCounts({
        projects: proj.status === "fulfilled" ? (proj.value || []).length : 0,
        skills: sk.status === "fulfilled" ? (sk.value || []).length : 0,
        experience: expList.filter((e) => e.type !== "education").length,
        education: expList.filter((e) => e.type === "education").length,
        unread: msgList.filter((m) => !m.read).length,
        totalMsgs: msgList.length,
      });
    });
  }, [tab]);

  return (
    <>
      <Helmet>
        <title>Admin Dashboard</title>
      </Helmet>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
          <div>
            <h1 className="text-xl font-bold text-[var(--text)]">{"// admin-dashboard"}</h1>
            <p className="mt-1 text-xs text-[var(--muted)]">Signed in as {user?.email || "admin"}</p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text)] hover:border-[var(--accent)]"
          >
            <FiLogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Admin sections">
          {TABS.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={tab === item}
              onClick={() => setTab(item)}
              className={`rounded-lg border px-3 py-1.5 text-xs capitalize transition-colors ${
                tab === item
                  ? "border-[var(--accent)] bg-[var(--accent)] font-semibold text-black"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)]"
              }`}
            >
              {item}
              {item === "messages" && counts.unread > 0 ? ` (${counts.unread})` : ""}
            </button>
          ))}
        </div>

        <div className="mt-8">
          {tab === "overview" && (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                  <div className="text-xs text-[var(--muted)]">Projects</div>
                  <div className="mt-2 text-2xl font-bold text-[var(--text)]">{counts.projects}</div>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                  <div className="text-xs text-[var(--muted)]">Skills</div>
                  <div className="mt-2 text-2xl font-bold text-[var(--text)]">{counts.skills}</div>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                  <div className="text-xs text-[var(--muted)]">Experience entries</div>
                  <div className="mt-2 text-2xl font-bold text-[var(--text)]">{counts.experience}</div>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                  <div className="text-xs text-[var(--muted)]">Education entries</div>
                  <div className="mt-2 text-2xl font-bold text-[var(--text)]">{counts.education}</div>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                  <div className="text-xs text-[var(--muted)]">Unread / Total messages</div>
                  <div className="mt-2 text-2xl font-bold text-[var(--accent2)]">
                    {counts.unread} / {counts.totalMsgs}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <div>
                  <div className="text-xs font-semibold text-[var(--text)]">Resume &amp; Profile</div>
                  <div className="mt-1 text-xs text-[var(--muted)]">
                    Upload a new PDF resume or update your bio, availability, and avatar URL.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setTab("profile")}
                  className="rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-black"
                >
                  Upload / Update Resume
                </button>
              </div>
            </div>
          )}

          {tab === "projects" && <ProjectsPanel />}
          {tab === "experience" && <ExperiencePanel mode="work" />}
          {tab === "education" && <ExperiencePanel mode="education" />}
          {tab === "skills" && <SkillsPanel />}
          {tab === "profile" && <ProfilePanel />}
          {tab === "messages" && <MessagesPanel />}
        </div>
      </div>
    </>
  );
}
