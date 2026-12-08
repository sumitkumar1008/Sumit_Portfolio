import { useEffect, useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import { toast } from "sonner";
import { fetchSkills } from "../../services/portfolio.js";
import { createSkillAdmin, deleteSkillAdmin } from "../../services/admin.js";

export default function SkillsPanel() {
  const [skills, setSkills] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Backend");
  const [proficiency, setProficiency] = useState("daily");

  const load = async () => {
    try {
      setSkills((await fetchSkills()) || []);
    } catch {
      toast.error("Failed to load skills");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createSkillAdmin({ name, category, proficiency, order: skills.length + 1 });
      toast.success("Skill added");
      setName("");
      load();
    } catch {
      toast.error("Failed to create skill");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteSkillAdmin(id);
      setSkills((prev) => prev.filter((s) => s._id !== id));
      toast.success("Skill deleted");
    } catch {
      toast.error("Failed to delete skill");
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleCreate}
        className="flex flex-wrap items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
      >
        <input
          type="text"
          required
          placeholder="Skill name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
        >
          <option value="Languages">Languages</option>
          <option value="Frontend">Frontend</option>
          <option value="Backend">Backend</option>
          <option value="Database">Database</option>
          <option value="DevOps/Tools">DevOps/Tools</option>
          <option value="Currently learning">Currently learning</option>
        </select>
        <select
          value={proficiency}
          onChange={(e) => setProficiency(e.target.value)}
          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
        >
          <option value="daily">Daily use</option>
          <option value="comfortable">Comfortable</option>
          <option value="learning">Learning</option>
        </select>
        <button
          type="submit"
          className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-black"
        >
          Add skill
        </button>
      </form>

      <div className="grid gap-2 sm:grid-cols-2">
        {skills.map((skill) => (
          <div
            key={skill._id}
            className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs"
          >
            <div>
              <span className="font-semibold text-[var(--text)]">{skill.name}</span>{" "}
              <span className="text-[var(--muted)]">
                ({skill.category} · {skill.proficiency})
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(skill._id)}
              className="rounded p-1 text-red-400 hover:bg-red-500/10"
            >
              <FiTrash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
