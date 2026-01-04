"use client";

import { useEffect, useState } from "react";

export default function Chatbot() {
  const [open, setOpen] = useState(false);

  // Auto-close on scroll
  useEffect(() => {
    if (!open) return;

    const close = () => setOpen(false);
    window.addEventListener("scroll", close);

    return () => window.removeEventListener("scroll", close);
  }, [open]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Toggle Button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Open assistant"
        className="
          glass
          h-12 w-12
          rounded-full
          flex items-center justify-center
          text-neutral-100
          hover:border-white/20
          transition
        "
      >
        {/* Minimal premium glyph */}
        <span className="text-lg leading-none tracking-tight">••</span>
      </button>

      {/* Panel */}
      {open && (
        <div
          onMouseLeave={() => setOpen(false)}
          className="
            absolute bottom-16 right-0
            w-64
            glass
            rounded-xl
            p-4
            text-sm
            text-neutral-300
          "
        >
          <p className="text-neutral-200 font-medium mb-1">
            NTEKX Assistant
          </p>
          <p className="text-neutral-400">
            Coming soon.
          </p>
        </div>
      )}
    </div>
  );
}
