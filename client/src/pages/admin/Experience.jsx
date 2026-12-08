import { useEffect, useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import { toast } from "sonner";
import { fetchExperiences } from "../../services/portfolio.js";
import { createExperienceAdmin, deleteExperienceAdmin } from "../../services/admin.js";

export default function ExperiencePanel({ mode = "work" }) {
  const isEducation = mode === "education";
  const [items, setItems] = useState([]);
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [type, setType] = useState(isEducation ? "education" : "job");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [location, setLocation] = useState("");
  const [certificateUrl, setCertificateUrl] = useState("");
  const [techUsed, setTechUsed] = useState("");
  const [bullets, setBullets] = useState("");

  const load = async () => {
    try {
      const all = (await fetchExperiences()) || [];
      setItems(
        all.filter((exp) => (isEducation ? exp.type === "education" : exp.type !== "education"))
      );
    } catch {
      toast.error(isEducation ? "Failed to load education entries" : "Failed to load experience entries");
    }
  };

  useEffect(() => {
    setType(isEducation ? "education" : "job");
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEducation]);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createExperienceAdmin({
        role,
        company,
        type: isEducation ? "education" : type,
        startDate,
        endDate,
        location,
        certificateUrl: isEducation ? "" : certificateUrl,
        techUsed: techUsed
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        bullets: bullets
          .split("\n")
          .map((b) => b.trim())
          .filter(Boolean),
        order: items.length + 1,
      });
      toast.success(isEducation ? "Education added" : "Experience added");
      setRole("");
      setCompany("");
      setStartDate("");
      setEndDate("");
      setLocation("");
      setCertificateUrl("");
      setTechUsed("");
      setBullets("");
      load();
    } catch {
      toast.error(isEducation ? "Failed to create education entry" : "Failed to create experience");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteExperienceAdmin(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
      toast.success("Deleted");
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleCreate}
        className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
      >
        <h2 className="text-sm font-semibold text-[var(--accent)]">
          {isEducation ? "Add Education" : "Add Experience"}
        </h2>
        <div className={`grid gap-3 ${isEducation ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
          <input
            type="text"
            required
            placeholder={isEducation ? "Degree / Program (e.g. B.Tech in CSE)" : "Role"}
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          />
          <input
            type="text"
            required
            placeholder={isEducation ? "University / School" : "Company"}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          />
          {!isEducation && (
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
            >
              <option value="job">job</option>
              <option value="internship">internship</option>
              <option value="freelance">freelance</option>
            </select>
          )}
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            required
            placeholder={isEducation ? "Start Year (e.g. 2023)" : "Start Date (e.g. Jun 2025)"}
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          />
          <input
            type="text"
            placeholder={isEducation ? "End Year (e.g. 2027)" : "End Date (e.g. Dec 2025)"}
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          />
          <input
            type="text"
            placeholder="Location (e.g. Kolkata, India)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          />
        </div>
        <div className={`grid gap-3 ${isEducation ? "" : "sm:grid-cols-2"}`}>
          <input
            type="text"
            placeholder={
              isEducation ? "Coursework / Subjects (comma-separated)" : "Tech used (comma-separated)"
            }
            value={techUsed}
            onChange={(e) => setTechUsed(e.target.value)}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          />
          {!isEducation && (
            <input
              type="url"
              placeholder="Certificate URL (optional)"
              value={certificateUrl}
              onChange={(e) => setCertificateUrl(e.target.value)}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
            />
          )}
        </div>
        <textarea
          rows={3}
          placeholder={
            isEducation ? "Highlights / CGPA / Marks (one per line)" : "Bullets (one per line)"
          }
          value={bullets}
          onChange={(e) => setBullets(e.target.value)}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
        />
        <button
          type="submit"
          className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-black"
        >
          {isEducation ? "Add education" : "Add entry"}
        </button>
      </form>

      <div className="space-y-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
        {items.length === 0 ? (
          <p className="text-xs text-[var(--muted)]">
            {isEducation ? "No education entries yet." : "No experience entries yet."}
          </p>
        ) : (
          items.map((exp) => (
            <div
              key={exp._id}
              className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3 text-xs"
            >
              <div>
                <div className="font-semibold text-[var(--text)]">
                  {exp.role} @ {exp.company}
                </div>
                <div className="text-[var(--muted)]">
                  {exp.startDate} – {exp.current ? "Present" : exp.endDate} ({exp.type})
                </div>
              </div>
              <button
                type="button"
                aria-label={`Delete ${exp.role}`}
                onClick={() => handleDelete(exp._id)}
                className="rounded p-1.5 text-red-400 hover:bg-red-500/10"
              >
                <FiTrash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
