import { useEffect, useState } from "react";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { FiEdit2, FiMove, FiPlus, FiTrash2, FiUpload, FiX } from "react-icons/fi";
import { toast } from "sonner";
import { fetchProjects } from "../../services/portfolio.js";
import {
  createProjectAdmin,
  deleteProjectAdmin,
  updateProjectAdmin,
  uploadImageAdmin,
} from "../../services/admin.js";
import ProjectEditor from "./ProjectEditor.jsx";

function SortableProjectRow({ project, onDelete, onEdit, isSelected }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: project._id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center justify-between gap-3 rounded-lg border bg-[var(--bg)] p-3 ${
        isSelected ? "border-[var(--accent)]" : "border-[var(--border)]"
      }`}
    >
      <div className="flex items-center gap-3">
        <button
          type="button"
          {...attributes}
          {...listeners}
          aria-label={`Reorder ${project.title}`}
          className="cursor-grab text-[var(--muted)] hover:text-[var(--text)]"
        >
          <FiMove className="h-4 w-4" />
        </button>
        <div>
          <div className="text-xs font-semibold text-[var(--text)]">{project.title}</div>
          <div className="text-[11px] text-[var(--muted)]">
            /{project.slug} · {project.category} · {(project.images || []).length} visual(s)
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onEdit(project)}
          aria-label={`Edit ${project.title}`}
          className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-2 py-1 text-[11px] text-[var(--text)] hover:border-[var(--accent)]"
        >
          <FiEdit2 className="h-3 w-3" />
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(project._id)}
          aria-label={`Delete ${project.title}`}
          className="rounded p-1.5 text-red-400 hover:bg-red-500/10"
        >
          <FiTrash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default function ProjectsPanel() {
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [summary, setSummary] = useState("");
  const [category, setCategory] = useState("fullstack");
  const [techStack, setTechStack] = useState("React, Node.js, Express, MongoDB");
  const [newImages, setNewImages] = useState([]);
  const [manualUrl, setManualUrl] = useState("");
  const [manualCaption, setManualCaption] = useState("");
  const [uploading, setUploading] = useState(false);

  const [editingProject, setEditingProject] = useState(null);

  const sensors = useSensors(useSensor(PointerSensor));

  const notifyProjectsChanged = () => {
    window.dispatchEvent(new Event("portfolio:projects-updated"));
  };

  const load = async () => {
    try {
      const list = await fetchProjects();
      setProjects(list || []);
    } catch {
      toast.error("Failed to load projects");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const uploadImageFile = async (file) => {
    setUploading(true);
    try {
      const uploaded = await uploadImageAdmin(file);
      toast.success("Image uploaded to Cloudinary");
      return { url: uploaded.url, publicId: uploaded.publicId, caption: "" };
    } catch (err) {
      toast.error(err.response?.data?.message || "Image upload failed");
      return null;
    } finally {
      setUploading(false);
    }
  };

  const handleNewImageUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const imageObj = await uploadImageFile(file);
    if (imageObj) setNewImages((prev) => [...prev, imageObj]);
  };

  const addManualImageToNew = () => {
    if (!manualUrl.trim()) return;
    setNewImages((prev) => [
      ...prev,
      { url: manualUrl.trim(), publicId: "", caption: manualCaption.trim() },
    ]);
    setManualUrl("");
    setManualCaption("");
  };

  const handleSaveProject = async (id, payload) => {
    try {
      const updated = await updateProjectAdmin(id, payload);
      setProjects((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));
      setEditingProject(updated);
      notifyProjectsChanged();
      toast.success("Project details updated");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update project");
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createProjectAdmin({
        title,
        slug,
        summary,
        category,
        techStack: techStack
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        images: newImages,
        featured: true,
        order: projects.length + 1,
      });
      toast.success("Project created");
      setTitle("");
      setSlug("");
      setSummary("");
      setNewImages([]);
      notifyProjectsChanged();
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create project");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteProjectAdmin(id);
      toast.success("Project deleted");
      if (editingProject?._id === id) setEditingProject(null);
      setProjects((prev) => prev.filter((p) => p._id !== id));
      notifyProjectsChanged();
    } catch {
      toast.error("Failed to delete project");
    }
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = projects.findIndex((p) => p._id === active.id);
    const newIndex = projects.findIndex((p) => p._id === over.id);
    const reordered = arrayMove(projects, oldIndex, newIndex);
    setProjects(reordered);

    try {
      await Promise.all(
        reordered.map((proj, index) => updateProjectAdmin(proj._id, { order: index + 1 }))
      );
      notifyProjectsChanged();
      toast.success("Project order saved");
    } catch {
      toast.error("Failed to persist new order");
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleCreate}
        className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
      >
        <h2 className="text-sm font-semibold text-[var(--accent)]">Add Project</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="text"
            required
            placeholder="Project title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          />
          <input
            type="text"
            required
            placeholder="slug-like-this"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          />
        </div>
        <input
          type="text"
          required
          placeholder="One-line summary"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          >
            <option value="fullstack">fullstack</option>
            <option value="backend">backend</option>
            <option value="frontend">frontend</option>
            <option value="other">other</option>
          </select>
          <input
            type="text"
            placeholder="Comma-separated tech stack"
            value={techStack}
            onChange={(e) => setTechStack(e.target.value)}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
          />
        </div>

        <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text)] hover:border-[var(--accent)]">
              <FiUpload className="h-3.5 w-3.5" />
              <span>{uploading ? "Uploading..." : "Upload screenshot"}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleNewImageUpload}
                className="hidden"
              />
            </label>
            <input
              type="url"
              placeholder="Or paste image URL"
              value={manualUrl}
              onChange={(e) => setManualUrl(e.target.value)}
              className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text)]"
            />
            <input
              type="text"
              placeholder="Caption (optional)"
              value={manualCaption}
              onChange={(e) => setManualCaption(e.target.value)}
              className="w-40 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text)]"
            />
            <button
              type="button"
              onClick={addManualImageToNew}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-xs text-[var(--text)] hover:border-[var(--accent)]"
            >
              <FiPlus className="h-3.5 w-3.5" />
              Add URL
            </button>
          </div>
          {newImages.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {newImages.map((img, i) => (
                <div key={i} className="relative">
                  <img
                    src={img.url}
                    alt={img.caption || `Preview ${i + 1}`}
                    className="h-12 w-20 rounded border border-[var(--border)] object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setNewImages((prev) => prev.filter((_, idx) => idx !== i))}
                    className="absolute -right-1 -top-1 rounded-full bg-black/80 p-0.5 text-white"
                  >
                    <FiX className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-black"
        >
          Create project
        </button>
      </form>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="mb-3 text-sm font-semibold text-[var(--accent)]">
          Manage Projects (Drag to reorder)
        </h2>
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext
            items={projects.map((p) => p._id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-2">
              {projects.map((project) => (
                <SortableProjectRow
                  key={project._id}
                  project={project}
                  onDelete={handleDelete}
                  onEdit={setEditingProject}
                  isSelected={editingProject?._id === project._id}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>

      {editingProject && (
        <ProjectEditor
          project={editingProject}
          uploading={uploading}
          onUploadImage={uploadImageFile}
          onSave={handleSaveProject}
          onCancel={() => setEditingProject(null)}
        />
      )}
    </div>
  );
}
