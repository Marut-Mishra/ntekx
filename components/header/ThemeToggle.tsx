"use client";

import { useTheme } from "@/app/providers/theme-provider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="
        flex items-center gap-2
        h-6
        text-[10px] uppercase tracking-[0.22em]
        text-neutral-400 hover:text-neutral-200
        transition-colors
        select-none
      "
    >
      {/* Label */}
      <span className="leading-none">Mode</span>

      {/* Switch */}
      <span
        className="
          relative
          w-7 h-3.5
          rounded-full
          border border-white/15
          bg-white/5
          backdrop-blur
          flex items-center
        "
      >
        <span
          className={`
            absolute
            left-[2px]
            h-2.5 w-2.5
            rounded-full
            bg-white/80
            transition-transform duration-300
            ${isDark ? "translate-x-[12px]" : "translate-x-0"}
          `}
        />
      </span>
    </button>
  );
}
