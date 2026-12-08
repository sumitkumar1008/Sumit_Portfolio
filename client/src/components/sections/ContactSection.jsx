import { useState } from "react";
import { z } from "zod";
import { FiCheck, FiCheckCircle, FiCopy, FiMail, FiSend } from "react-icons/fi";
import { toast } from "sonner";
import { submitMessage } from "../../services/portfolio.js";
import { resolveResumeUrl } from "../../services/api.js";
import { useTheme } from "../../hooks/useTheme.js";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().email("Enter a valid email address"),
  contact: z.string().max(40, "Contact info must be under 40 characters").optional().default(""),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
});

export default function ContactSection({ profile }) {
  const { theme } = useTheme();
  const isDev = theme === "developer";
  const resumeHref = resolveResumeUrl(profile.resumeUrl);
  const isExternalResume = /^https?:\/\//i.test(profile.resumeUrl || "");
  const [form, setForm] = useState({ name: "", email: "", contact: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to copy email");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse({
      ...form,
      contact: form.contact.trim(),
    });
    if (!parsed.success) {
      const flat = parsed.error.flatten().fieldErrors;
      setErrors({
        name: flat.name?.[0],
        email: flat.email?.[0],
        contact: flat.contact?.[0],
        message: flat.message?.[0],
      });
      return;
    }

    setErrors({});
    setSent(false);
    setSubmitting(true);
    try {
      await submitMessage(parsed.data);
      toast.success("Your email has been sent successfully. I will contact you soon.");
      setSent(true);
      setForm({ name: "", email: "", contact: "", message: "" });
    } catch {
      toast.error("Could not reach API server. Please email directly instead.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6">
      <h2 className="text-xl font-bold text-[var(--text)] sm:text-2xl">
        {isDev ? "// contact" : "Contact"}
      </h2>
      {isDev && (
        <p className="mt-1 text-sm text-[var(--muted)]">
          curl -X POST /api/v1/messages -H &quot;Content-Type: application/json&quot;
        </p>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent)]">
            <FiMail className="h-4 w-4" />
            {isDev ? ".env.contact" : "Direct contact"}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5">
            <a
              href={`mailto:${profile.email}`}
              className="text-xs font-medium text-[var(--text)] hover:text-[var(--accent)]"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] px-2 py-1 text-[11px] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
            >
              {copied ? (
                <>
                  <FiCheck className="h-3 w-3 text-[var(--accent2)]" />
                  Copied
                </>
              ) : (
                <>
                  <FiCopy className="h-3 w-3" />
                  Copy
                </>
              )}
            </button>
          </div>

          <div className="space-y-2 pt-2 text-xs text-[var(--muted)]">
            <p>{profile.availability}</p>
            <div className="flex flex-wrap gap-4 pt-2">
              {profile.socials?.github && (
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--accent)] hover:underline"
                >
                  GitHub
                </a>
              )}
              {profile.socials?.linkedin && (
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--accent)] hover:underline"
                >
                  LinkedIn
                </a>
              )}
              <a
                href={resumeHref}
                target={isExternalResume ? "_blank" : undefined}
                rel={isExternalResume ? "noreferrer" : undefined}
                download
                className="text-[var(--accent)] hover:underline"
              >
                Download resume
              </a>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
        >
          <div>
            <label htmlFor="contact-name" className="block text-xs font-medium text-[var(--text)]">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              placeholder="Jane Doe"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
            />
            {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-xs font-medium text-[var(--text)]">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              placeholder="jane@company.com"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
            />
            {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="contact-info" className="block text-xs font-medium text-[var(--text)]">
              Contact Number <span className="text-[var(--muted)]">(Optional)</span>
            </label>
            <input
              id="contact-info"
              type="text"
              placeholder="Phone, WhatsApp, or preferred handle"
              value={form.contact}
              onChange={(e) => setForm((f) => ({ ...f, contact: e.target.value }))}
              className="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
            />
            {errors.contact && <p className="mt-1 text-xs text-red-400">{errors.contact}</p>}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-medium text-[var(--text)]"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              placeholder="Tell me about the role, team, or project..."
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              className="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
            />
            {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
          </div>

          {sent && (
            <div
              role="status"
              className="flex items-center gap-2 rounded-lg border border-[var(--accent2)]/40 bg-[var(--accent2)]/10 px-3.5 py-2.5 text-xs font-medium text-[var(--accent2)]"
            >
              <FiCheckCircle className="h-4 w-4 shrink-0" />
              <span>Your email has been sent successfully. I will contact you soon.</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-black transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            <FiSend className="h-4 w-4" />
            {submitting
              ? isDev
                ? "POSTing..."
                : "Sending..."
              : isDev
                ? "$ send --payload"
                : "Send message"}
          </button>
        </form>
      </div>
    </section>
  );
}
