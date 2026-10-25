import { useEffect, useState } from "react";

const ThemeToggle = () => {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "light",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // storage unavailable (private mode) — theme still applies for this visit
    }
  }, [theme]);

  const next = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme`}
      className="group flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted hover:text-ink transition-colors"
    >
      <span
        aria-hidden
        className="relative inline-block h-3 w-3 rounded-full border border-current overflow-hidden"
      >
        <span
          className={`absolute inset-y-0 left-0 w-1/2 bg-current transition-transform duration-300 ${
            theme === "dark" ? "translate-x-full" : ""
          }`}
        />
      </span>
      {theme}
    </button>
  );
};
export default ThemeToggle;
