/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--paper) / <alpha-value>)",
        "paper-2": "rgb(var(--paper-2) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        rule: "rgb(var(--rule) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        slab: "rgb(var(--slab) / <alpha-value>)",
        "on-slab": "rgb(var(--on-slab) / <alpha-value>)",
      },
      fontFamily: {
        sans: ['"Inter Tight"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "Menlo", "monospace"],
      },
      fontSize: {
        display: [
          "clamp(2.75rem, 7.2vw, 6.5rem)",
          { lineHeight: "0.95", letterSpacing: "-0.035em" },
        ],
        headline: [
          "clamp(1.875rem, 4vw, 3.25rem)",
          { lineHeight: "1.02", letterSpacing: "-0.03em" },
        ],
      },
      maxWidth: {
        page: "1320px",
      },
      keyframes: {
        blink: { "0%, 49%": { opacity: "1" }, "50%, 100%": { opacity: "0" } },
      },
      animation: {
        blink: "blink 1.1s steps(1) infinite",
      },
    },
  },
  plugins: [],
};
