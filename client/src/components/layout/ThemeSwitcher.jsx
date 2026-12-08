import { FiMoon, FiTerminal } from "react-icons/fi";
import { useTheme } from "../../hooks/useTheme.js";

const OPTIONS = [
  { value: "dark", label: "dark_mode", Icon: FiMoon },
  { value: "developer", label: "developer", Icon: FiTerminal },
];

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5"
      role="group"
      aria-label="Color theme"
    >
      {OPTIONS.map(({ value, label, Icon }) => {
        const active = theme === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            aria-pressed={active}
            aria-label={label}
            title={`${label} theme`}
            className={`inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] sm:min-h-0 sm:py-1 ${
              active
                ? "bg-[var(--accent)] text-black font-semibold"
                : "text-[var(--muted)] hover:text-[var(--text)]"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
