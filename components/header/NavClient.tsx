"use client";

import { useEffect } from "react";
import { useActiveSection } from "@/hooks/useActiveSection";

const SECTIONS = [
  "services",
  "systems",
  "approach",
  "insights",
  "connect",
];

export default function NavClient() {
  const active = useActiveSection(SECTIONS);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    // Smooth scroll (header offset handled via scroll-margin-top)
    el.scrollIntoView({ behavior: "smooth" });

    // Accessibility: move focus to section
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });

    // Cleanup tabindex after focus leaves
    el.addEventListener(
      "blur",
      () => el.removeAttribute("tabindex"),
      { once: true }
    );
  };

  /* Keyboard navigation between sections (non-intrusive) */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Do not interfere with typing or form controls
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      if (!active) return;

      const index = SECTIONS.indexOf(active);
      if (index === -1) return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollToSection(SECTIONS[(index + 1) % SECTIONS.length]);
      }

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollToSection(
          SECTIONS[(index - 1 + SECTIONS.length) % SECTIONS.length]
        );
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <nav
      className="
        flex items-center gap-8
        text-sm leading-none
        transition-colors duration-200
      "
      aria-label="Primary navigation"
    >
      {SECTIONS.map((id) => {
        const isActive = active === id;

        return (
          <button
            key={id}
            type="button"
            onClick={() => scrollToSection(id)}
            className={`
              relative
              transition-colors duration-200
              focus:outline-none
              ${
                isActive
                  ? "text-[var(--text-primary)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }
            `}
            aria-current={isActive ? "true" : undefined}
          >
            {id.charAt(0).toUpperCase() + id.slice(1)}

            {isActive && (
              <span
                className="
                  absolute
                  -bottom-2
                  left-1/2
                  h-px
                  w-4
                  -translate-x-1/2
                  bg-[var(--text-primary)]/60
                "
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}
