import { useEffect, useState } from "react";
import { FiArrowUp, FiPlus, FiTrash2, FiUpload, FiX } from "react-icons/fi";

const toMetricsText = (metrics = []) =>
  metrics.map((m) => `${m.label}: ${m.value}`).join("\n");

const parseMetricsText = (text = "") =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const idx = line.indexOf(":");
      if (idx === -1) return { label: line, value: "-" };
      return {
        label: line.slice(0, idx).trim() || "Metric",
        value: line.slice(idx + 1).trim() || "-",
      };
    });

const toLines = (arr = []) => (Array.isArray(arr) ? arr.join("\n") : "");
const fromLines = (text = "") =>
  text
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

const createFormState = (project) => ({
  title: project.title || "",
  slug: project.slug || "",
  summary: project.summary || "",
  description: project.description || "",
  role: project.role || "Solo",
  duration: project.duration || "",
  category: project.category || "fullstack",
  featured: Boolean(project.featured),
  techStack: Array.isArray(project.techStack) ? project.techStack.join(", ") : "",
  featuresText: toLines(project.features),
  metricsText: toMetricsText(project.metrics),
  liveUrl: project.liveUrl || "",
  githubUrl: project.githubUrl || "",
  videoUrl: project.videoUrl || "",
  architectureImage: project.architectureImage || "",
  problem: project.caseStudy?.problem || "",
  solution: project.caseStudy?.solution || "",
  decisionsText: toLines(project.caseStudy?.decisions),
  challengesText: toLines(project.caseStudy?.challenges),
  result: project.caseStudy?.result || "",
  images: Array.isArray(project.images) ? project.images : [],
});

export default function ProjectEditor({ project, uploading, onUploadImage, onSave, onCancel }) {
  const [form, setForm] = useState(() => createFormState(project));
  const [newImgUrl, setNewImgUrl] = useState("");
  const [newImgCaption, setNewImgCaption] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(createFormState(project));
  }, [project]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(project._id, {
        title: form.title.trim(),
        slug: form.slug.trim().toLowerCase(),
        summary: form.summary.trim(),
        description: form.description,
        role: form.role.trim() || "Solo",
        duration: form.duration.trim(),
        category: form.category,
        featured: Boolean(form.featured),
        techStack: form.techStack
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        features: fromLines(form.featuresText),
        metrics: parseMetricsText(form.metricsText),
        liveUrl: form.liveUrl.trim(),
        githubUrl: form.githubUrl.trim(),
        videoUrl: form.videoUrl.trim(),
        architectureImage: form.architectureImage.trim(),
        caseStudy: {
          problem: form.problem,
          solution: form.solution,
          decisions: fromLines(form.decisionsText),
          challenges: fromLines(form.challengesText),
          result: form.result,
        },
        images: form.images,
      });
    } finally {
      setSaving(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const uploaded = await onUploadImage(file);
    if (uploaded) {
      setForm((prev) => ({ ...prev, images: [...prev.images, uploaded] }));
    }
  };

  const addManualVisual = () => {
    if (!newImgUrl.trim()) return;
    setForm((prev) => ({
      ...prev,
      images: [
        ...prev.images,
        { url: newImgUrl.trim(), publicId: "", caption: newImgCaption.trim() },
      ],
    }));
    setNewImgUrl("");
    setNewImgCaption("");
  };

  const updateCaption = (idx, caption) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.map((img, i) => (i === idx ? { ...img, caption } : img)),
    }));
  };

  const makeCover = (idx) => {
    if (idx === 0) return;
    setForm((prev) => {
      const next = [...prev.images];
      const [picked] = next.splice(idx, 1);
      next.unshift(picked);
      return { ...prev, images: next };
    });
  };

  const removeVisual = (idx) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx),
    }));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-[var(--accent)] bg-[var(--surface)] p-5"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <h3 className="text-sm font-semibold text-[var(--accent)]">
          Edit Project: {project.title}
        </h3>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close project editor"
          className="rounded p-1 text-[var(--muted)] hover:text-[var(--text)]"
        >
          <FiX className="h-4 w-4" />
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs">
          <span className="text-[var(--muted)]">Title</span>
          <input
            type="text"
            required
            aria-label="Edit title"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          />
        </label>
        <label className="space-y-1 text-xs">
          <span className="text-[var(--muted)]">Slug</span>
          <input
            type="text"
            required
            aria-label="Edit slug"
            value={form.slug}
            onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          />
        </label>
      </div>

      <label className="block space-y-1 text-xs">
        <span className="text-[var(--muted)]">Summary</span>
        <input
          type="text"
          required
          aria-label="Edit summary"
          value={form.summary}
          onChange={(e) => setForm((f) => ({ ...f, summary: e.target.value }))}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
        />
      </label>

      <label className="block space-y-1 text-xs">
        <span className="text-[var(--muted)]">Full Description</span>
        <textarea
          rows={3}
          aria-label="Edit description"
          value={form.description}
          onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
        />
      </label>

      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs">
          <span className="text-[var(--muted)]">Role</span>
          <input
            type="text"
            aria-label="Edit role"
            value={form.role}
            onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          />
        </label>
        <label className="space-y-1 text-xs">
          <span className="text-[var(--muted)]">Duration</span>
          <input
            type="text"
            aria-label="Edit duration"
            value={form.duration}
            onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value }))}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          />
        </label>
        <label className="space-y-1 text-xs">
          <span className="text-[var(--muted)]">Category</span>
          <select
            aria-label="Edit category"
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          >
            <option value="fullstack">fullstack</option>
            <option value="backend">backend</option>
            <option value="frontend">frontend</option>
            <option value="other">other</option>
          </select>
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs">
          <span className="text-[var(--muted)]">Tech Stack (comma-separated)</span>
          <input
            type="text"
            aria-label="Edit tech stack"
            value={form.techStack}
            onChange={(e) => setForm((f) => ({ ...f, techStack: e.target.value }))}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          />
        </label>
        <label className="flex items-center gap-2 pt-5 text-xs text-[var(--text)]">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
          />
          Featured project
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs">
          <span className="text-[var(--muted)]">Live URL</span>
          <input
            type="text"
            aria-label="Edit live URL"
            placeholder="https://..."
            value={form.liveUrl}
            onChange={(e) => setForm((f) => ({ ...f, liveUrl: e.target.value }))}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          />
        </label>
        <label className="space-y-1 text-xs">
          <span className="text-[var(--muted)]">GitHub URL</span>
          <input
            type="text"
            aria-label="Edit GitHub URL"
            placeholder="https://github.com/..."
            value={form.githubUrl}
            onChange={(e) => setForm((f) => ({ ...f, githubUrl: e.target.value }))}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          />
        </label>
        <label className="space-y-1 text-xs">
          <span className="text-[var(--muted)]">Video URL (optional)</span>
          <input
            type="text"
            aria-label="Edit video URL"
            value={form.videoUrl}
            onChange={(e) => setForm((f) => ({ ...f, videoUrl: e.target.value }))}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          />
        </label>
        <label className="space-y-1 text-xs">
          <span className="text-[var(--muted)]">Architecture Image URL (optional)</span>
          <input
            type="text"
            aria-label="Edit architecture image URL"
            value={form.architectureImage}
            onChange={(e) => setForm((f) => ({ ...f, architectureImage: e.target.value }))}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          />
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs">
          <span className="text-[var(--muted)]">Key Features (one per line)</span>
          <textarea
            rows={4}
            aria-label="Edit features"
            value={form.featuresText}
            onChange={(e) => setForm((f) => ({ ...f, featuresText: e.target.value }))}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          />
        </label>
        <label className="space-y-1 text-xs">
          <span className="text-[var(--muted)]">Metrics (Label: Value, one per line)</span>
          <textarea
            rows={4}
            aria-label="Edit metrics"
            placeholder="Records: 1.1M"
            value={form.metricsText}
            onChange={(e) => setForm((f) => ({ ...f, metricsText: e.target.value }))}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          />
        </label>
      </div>

      <div className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4">
        <div className="text-xs font-semibold text-[var(--accent)]">Case Study</div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-1 text-xs">
            <span className="text-[var(--muted)]">Problem</span>
            <textarea
              rows={3}
              aria-label="Edit case study problem"
              value={form.problem}
              onChange={(e) => setForm((f) => ({ ...f, problem: e.target.value }))}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--text)]"
            />
          </label>
          <label className="space-y-1 text-xs">
            <span className="text-[var(--muted)]">Solution</span>
            <textarea
              rows={3}
              aria-label="Edit case study solution"
              value={form.solution}
              onChange={(e) => setForm((f) => ({ ...f, solution: e.target.value }))}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--text)]"
            />
          </label>
          <label className="space-y-1 text-xs">
            <span className="text-[var(--muted)]">Key Decisions (one per line)</span>
            <textarea
              rows={3}
              aria-label="Edit key decisions"
              value={form.decisionsText}
              onChange={(e) => setForm((f) => ({ ...f, decisionsText: e.target.value }))}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--text)]"
            />
          </label>
          <label className="space-y-1 text-xs">
            <span className="text-[var(--muted)]">Challenges (one per line)</span>
            <textarea
              rows={3}
              aria-label="Edit challenges"
              value={form.challengesText}
              onChange={(e) => setForm((f) => ({ ...f, challengesText: e.target.value }))}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--text)]"
            />
          </label>
        </div>
        <label className="block space-y-1 text-xs">
          <span className="text-[var(--muted)]">Measured Result</span>
          <textarea
            rows={2}
            aria-label="Edit result"
            value={form.result}
            onChange={(e) => setForm((f) => ({ ...f, result: e.target.value }))}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--text)]"
          />
        </label>
      </div>

      <div className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4">
        <div className="text-xs font-semibold text-[var(--accent)]">
          Project Visuals ({form.images.length})
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text)] hover:border-[var(--accent)]">
            <FiUpload className="h-3.5 w-3.5" />
            <span>{uploading ? "Uploading..." : "Upload Cloudinary image"}</span>
            <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
          </label>
          <input
            type="url"
            placeholder="Or paste image URL"
            value={newImgUrl}
            onChange={(e) => setNewImgUrl(e.target.value)}
            className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text)]"
          />
          <input
            type="text"
            placeholder="Caption"
            value={newImgCaption}
            onChange={(e) => setNewImgCaption(e.target.value)}
            className="w-40 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text)]"
          />
          <button
            type="button"
            onClick={addManualVisual}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)]"
          >
            <FiPlus className="h-3.5 w-3.5" />
            Add visual
          </button>
        </div>

        {form.images.length > 0 && (
          <div className="grid gap-3 sm:grid-cols-3">
            {form.images.map((img, idx) => (
              <div
                key={`${img.url}-${idx}`}
                className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2"
              >
                <div className="relative">
                  <img
                    src={img.url}
                    alt={img.caption || `Visual ${idx + 1}`}
                    className="aspect-video w-full rounded object-cover"
                  />
                  <div className="absolute right-1.5 top-1.5 flex gap-1">
                    {idx > 0 && (
                      <button
                        type="button"
                        onClick={() => makeCover(idx)}
                        title="Set as cover image"
                        className="rounded bg-black/75 p-1 text-[var(--accent)] hover:text-white"
                      >
                        <FiArrowUp className="h-3 w-3" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => removeVisual(idx)}
                      aria-label="Remove visual"
                      className="rounded bg-black/75 p-1 text-red-400 hover:text-red-300"
                    >
                      <FiTrash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>
                <input
                  type="text"
                  placeholder={`Caption ${idx + 1}`}
                  value={img.caption || ""}
                  onChange={(e) => updateCaption(idx, e.target.value)}
                  className="w-full rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-1 text-[11px] text-[var(--text)]"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          type="submit"
          disabled={saving || uploading}
          className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-black disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save project details"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-[var(--border)] px-4 py-2 text-xs text-[var(--muted)] hover:text-[var(--text)]"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
