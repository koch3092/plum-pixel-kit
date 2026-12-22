// Plum Pixel → Tailwind CSS 3 preset. Load tokens.css (every token is a --pp-* variable; and components/bundle.css if
// you use the pp-* classes) before your Tailwind output; this file only maps Tailwind names onto those variables,
// so every value still lives in tokens.json.
//   // tailwind.config.js
//   module.exports = { presets: [require("./plum-pixel/tailwind.preset.cjs")], content: ["./src/**/*.{ts,tsx}"] };
// Opacity modifiers (bg-primary/30) do not work on these variable colours in Tailwind 3: use the
// ready-made tokens (primary-soft, ink-muted, line, scrim) instead.
const v = (name) => `var(--pp-${name})`;
const pair = (name) => ({ DEFAULT: v(name), focus: v(`${name}-focus`), content: v(`${name}-content`) });

module.exports = {
  theme: {
    extend: {
      colors: {
        primary: { ...pair("primary"), soft: v("primary-soft") },
        secondary: pair("secondary"),
        accent: pair("accent"),
        neutral: pair("neutral"),
        "base-100": v("base-100"),
        "base-200": v("base-200"),
        "base-300": v("base-300"),
        "base-content": v("base-content"),
        ink: { muted: v("ink-muted"), subtle: v("ink-subtle"), faint: v("ink-faint") },
        line: v("line"),
        scrim: v("scrim"),
        info: { DEFAULT: v("info"), content: v("info-content") },
        success: { DEFAULT: v("success"), content: v("success-content") },
        warning: { DEFAULT: v("warning"), content: v("warning-content"), text: v("warning-text") },
        error: { DEFAULT: v("error"), content: v("error-content"), text: v("error-text") },
        cream: { DEFAULT: v("cream"), hover: v("cream-hover") },
        paper: { hover: v("paper-hover") },
        tray: v("tray"),
        avatar: { DEFAULT: v("avatar-bg"), ai: v("avatar-ai-bg") },
        tag: { red: v("tag-red"), blue: v("tag-blue"), orange: v("tag-orange"), green: v("tag-green"), purple: v("tag-purple") },
        chart: { teal: v("chart-teal") },
      },
      fontFamily: { sans: "var(--font-pp-sans)", mono: "var(--font-pp-mono)" },
      borderRadius: { btn: v("radius-btn"), box: v("radius-2xl") },
      borderWidth: { ink: v("border-ink") },
      boxShadow: { pixel: v("shadow-pixel"), "pixel-sm": v("shadow-pixel-sm") },
      // The phone layout: `mobile:` restyles for phones and iPads held upright (without tripping split-screen desktop windows).
      screens: {
        mobile: {
          raw: "(orientation: portrait) and (max-width: 1100px) and (pointer: coarse), (orientation: portrait) and (max-width: 639px)",
        },
      },
    },
  },
  // Touch screens keep :hover after a tap; hover styles only where there is a real pointer.
  future: { hoverOnlyWhenSupported: true },
};
