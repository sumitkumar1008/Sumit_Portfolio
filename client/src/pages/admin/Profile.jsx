import { useEffect, useState } from "react";
import { FiExternalLink, FiFileText, FiUpload } from "react-icons/fi";
import { toast } from "sonner";
import { fetchProfile } from "../../services/portfolio.js";
import { updateProfileAdmin, uploadResumeAdmin } from "../../services/admin.js";
import { resolveResumeUrl } from "../../services/api.js";

export default function ProfilePanel() {
  const [form, setForm] = useState({
    name: "",
    headline: "",
    pitch: "",
    bio: "",
    avatar: "",
    resumeUrl: "/resume.pdf",
    location: "",
    availability: "",
    email: "",
    openToWork: true,
    socials: { github: "", linkedin: "", x: "", leetcode: "" },
    quickFacts: [],
    roles: [],
  });
  const [uploadingResume, setUploadingResume] = useState(false);

  useEffect(() => {
    fetchProfile()
      .then((p) => {
        if (p) {
          setForm({
            name: p.name || "",
            headline: p.headline || "",
            pitch: p.pitch || "",
            bio: p.bio || "",
            avatar: p.avatar || "",
            resumeUrl: p.resumeUrl || "/resume.pdf",
            location: p.location || "",
            availability: p.availability || "",
            email: p.email || "",
            openToWork: Boolean(p.openToWork),
            socials: {
              github: p.socials?.github || "",
              linkedin: p.socials?.linkedin || "",
              x: p.socials?.x || "",
              leetcode: p.socials?.leetcode || "",
            },
            quickFacts: Array.isArray(p.quickFacts) ? p.quickFacts : [],
            roles: Array.isArray(p.roles) ? p.roles : [],
          });
        }
      })
      .catch(() => {});
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await updateProfileAdmin(form);
      window.dispatchEvent(new Event("portfolio:profile-updated"));
      toast.success("Profile updated");
    } catch {
      toast.error("Failed to save profile");
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setUploadingResume(true);
    try {
      const uploaded = await uploadResumeAdmin(file);
      const nextForm = { ...form, resumeUrl: uploaded.url };
      setForm(nextForm);
      await updateProfileAdmin(nextForm);
      window.dispatchEvent(new Event("portfolio:profile-updated"));
      toast.success("Resume uploaded and saved to profile");
    } catch {
      toast.error("Resume upload failed. Please choose a valid PDF file (max 10 MB).");
    } finally {
      setUploadingResume(false);
    }
  };

  return (
    <form
      onSubmit={handleSave}
      className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
    >
      <h2 className="text-sm font-semibold text-[var(--accent)]">Profile Settings</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <input
          type="text"
          required
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
        />
        <input
          type="email"
          placeholder="Contact email"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
        />
      </div>
      <input
        type="text"
        required
        placeholder="Headline"
        value={form.headline}
        onChange={(e) => setForm((f) => ({ ...f, headline: e.target.value }))}
        className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
      />
      <input
        type="text"
        required
        placeholder="Value pitch"
        value={form.pitch}
        onChange={(e) => setForm((f) => ({ ...f, pitch: e.target.value }))}
        className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
      />
      <input
        type="url"
        placeholder="Avatar / Profile Photo URL"
        value={form.avatar}
        onChange={(e) => setForm((f) => ({ ...f, avatar: e.target.value }))}
        className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <input
          type="url"
          placeholder="GitHub URL"
          value={form.socials.github}
          onChange={(e) =>
            setForm((f) => ({ ...f, socials: { ...f.socials, github: e.target.value } }))
          }
          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
        />
        <input
          type="url"
          placeholder="LinkedIn URL"
          value={form.socials.linkedin}
          onChange={(e) =>
            setForm((f) => ({ ...f, socials: { ...f.socials, linkedin: e.target.value } }))
          }
          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
        />
      </div>

      <div className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text)]">
            <FiFileText className="h-4 w-4 text-[var(--accent)]" />
            <span>Resume (PDF)</span>
          </div>
          {form.resumeUrl && (
            <a
              href={resolveResumeUrl(form.resumeUrl, { view: true })}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs text-[var(--accent)] hover:underline"
            >
              View current resume
              <FiExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            type="text"
            aria-label="Resume URL"
            placeholder="Resume URL (e.g. /resume.pdf or uploaded PDF link)"
            value={form.resumeUrl}
            onChange={(e) => setForm((f) => ({ ...f, resumeUrl: e.target.value }))}
            className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--text)]"
          />
          <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--accent)]/50 bg-[var(--accent)]/10 px-3.5 py-2 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent)]/20">
            <FiUpload className="h-3.5 w-3.5" />
            <span>{uploadingResume ? "Uploading..." : "Upload Resume (PDF)"}</span>
            <input
              type="file"
              accept="application/pdf,.pdf"
              aria-label="Upload Resume PDF"
              disabled={uploadingResume}
              onChange={handleResumeUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      <textarea
        rows={4}
        placeholder="Short About bio (<120 words)"
        value={form.bio}
        onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
        className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]"
      />
      <label className="flex items-center gap-2 text-xs text-[var(--text)]">
        <input
          type="checkbox"
          checked={form.openToWork}
          onChange={(e) => setForm((f) => ({ ...f, openToWork: e.target.checked }))}
        />
        Open to work
      </label>
      <button
        type="submit"
        className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-black"
      >
        Save changes
      </button>
    </form>
  );
}
