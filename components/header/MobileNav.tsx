"use client";

import { useState } from "react";
import { useActiveSection } from "@/hooks/useActiveSection";

const SECTIONS = [
  "services",
  "systems",
  "approach",
  "insights",
  "connect",
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTIONS);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    el.scrollIntoView({ behavior: "smooth" });
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });

    el.addEventListener(
      "blur",
      () => el.removeAttribute("tabindex"),
      { once: true }
    );

    setOpen(false);
  };

  return (
    <>
      {/* TOGGLE */}
      <button
        onClick={() => setOpen(true)}
        className="
          md:hidden
          text-sm
          text-[var(--text-primary)]
        "
        aria-label="Open navigation"
      >
        Menu
      </button>

      {/* OVERLAY */}
      {open && (
        <div
          className="
            fixed inset-0 z-50
            bg-black/40 backdrop-blur-sm
          "
          onClick={() => setOpen(false)}
        />
      )}

      {/* SHEET */}
      <div
        className={`
          fixed z-50 inset-x-0 top-0
          bg-[var(--canvas-base)]
          border-b border-[var(--border-subtle)]
          transition-transform duration-300
          ${open ? "translate-y-0" : "-translate-y-full"}
        `}
      >
        <div className="content-column py-6 space-y-6">

          <div className="flex justify-between items-center">
            <span className="text-xs uppercase tracking-widest text-[var(--text-muted)]">
              Navigation
            </span>

            <button
              onClick={() => setOpen(false)}
              className="text-sm text-[var(--text-primary)]"
            >
              Close
            </button>
          </div>

          <nav className="space-y-4">
            {SECTIONS.map((id) => {
              const isActive = active === id;

              return (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`
                    block w-full text-left
                    text-lg
                    ${
                      isActive
                        ? "text-[var(--text-primary)]"
                        : "text-[var(--text-muted)]"
                    }
                  `}
                >
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </>
  );
}
