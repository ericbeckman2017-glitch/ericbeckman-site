/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#f6f5f1",
        ink: "#1a1a1a",
        muted: "#6b6b68",
        hairline: "#d9d7d1",
        accent: "#b94a2e",
      },
      fontFamily: {
        serif: ['Newsreader', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        prose: "720px",
        wide: "960px",
      },
      letterSpacing: {
        tightest: "-0.035em",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
