import { useEffect } from "react";
import { useProfile } from "../../hooks/usePortfolio.js";

const ICON_LINKS = {
  github: "https://img.icons8.com/ios-filled/50/FFFFFF/github.png",
  linkedin: "https://img.icons8.com/color/48/linkedin.png",
  gmail: "https://img.icons8.com/fluency/48/gmail-new.png",
};

export default function Footer() {
  const { data: profile } = useProfile();
  const githubUrl = profile?.socials?.github || "https://github.com/sumitkumar1008";
  const linkedinUrl = profile?.socials?.linkedin || "https://www.linkedin.com/in/sumitkr1008";
  const email = profile?.email || "sumitkr0810@gmail.com";

  useEffect(() => {
    console.log(
      "%c\n  ___  ___ ___ ___ \n | _ )/ __| _ \\ __|\n | _ \\\\__ \\  _/ _| \n |___/|___/_| |___|\n\nLooking under the hood? Run `sudo hire-me` in the terminal.\n",
      "color: #58a6ff; font-family: monospace; font-size: 12px;"
    );
  }, []);

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]/40 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="text-sm font-semibold text-[var(--text)]">
            {profile?.name || "Sumit Kumar"}
          </p>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Let&apos;s connect and build together.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)]"
          >
            <img src={ICON_LINKS.github} alt="" className="h-5 w-5 object-contain" loading="lazy" />
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)]"
          >
            <img src={ICON_LINKS.linkedin} alt="" className="h-5 w-5 object-contain" loading="lazy" />
          </a>
          <a
            href={`mailto:${email}`}
            aria-label="Email"
            title="Email"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)]"
          >
            <img src={ICON_LINKS.gmail} alt="" className="h-5 w-5 object-contain" loading="lazy" />
          </a>
        </div>
      </div>
    </footer>
  );
}
