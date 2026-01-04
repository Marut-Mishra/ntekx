export default function Insights() {
  return (
    <section className="relative w-full">
      <div className="content-column py-[var(--space-section-tight)]">

        {/* SECTION HEADER */}
        <div className="mb-16 max-w-[900px]">
          <h2 className="text-[clamp(1.8rem,3.2vw,2.4rem)] font-medium tracking-tight">
            Insights from long-lived systems
          </h2>

          <p
            className="
              mt-4
              text-[1.05rem]
              leading-[1.6]
              text-[var(--text-muted)]
              max-w-[72ch]
            "
          >
            Short reflections on system design, architecture, and long-term
            engineering decisions shaped by experience, not trends or tooling
            cycles.
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="system-grid">

          {/* LEFT — EDITORIAL LIST */}
          <div className="content-editorial">
            <ul className="space-y-10">

              <li className="surface">
                <p className="text-neutral-200 text-[1rem] font-medium interactive">
                  Systems are designed, not grown.
                </p>
                <p className="mt-3 text-sm text-neutral-400 leading-relaxed max-w-[46ch]">
                  Products that scale gracefully are shaped intentionally from
                  the beginning. Growth exposes structure, it does not create it.
                </p>
              </li>

              <li className="surface">
                <p className="text-neutral-200 text-[1rem] font-medium interactive">
                  Architecture outlives frameworks.
                </p>
                <p className="mt-3 text-sm text-neutral-400 leading-relaxed max-w-[46ch]">
                  Tools change quickly. The decisions that matter most define
                  boundaries, ownership, and how complexity is permitted
                  to accumulate.
                </p>
              </li>

              <li className="surface">
                <p className="text-neutral-200 text-[1rem] font-medium interactive">
                  Longevity reshapes every trade-off.
                </p>
                <p className="mt-3 text-sm text-neutral-400 leading-relaxed max-w-[46ch]">
                  When systems are expected to endure for years, short-term
                  convenience gives way to clarity, restraint, and long-term
                  coherence.
                </p>
              </li>

              <li className="surface">
                <p className="text-neutral-200 text-[1rem] font-medium interactive">
                  Complexity must be governed.
                </p>
                <p className="mt-3 text-sm text-neutral-400 leading-relaxed max-w-[46ch]">
                  Unchecked complexity compounds silently. Durable systems
                  constrain change so evolution remains intelligible
                  rather than chaotic.
                </p>
              </li>

            </ul>
          </div>

          {/* RIGHT — STRUCTURAL CONTEXT */}
          <div className="relative hidden md:block">

            {/* Vertical Divider */}
            <div className="absolute inset-y-0 left-0 w-px bg-[var(--border-subtle)]" />

            {/* Content */}
            <div className="pl-10 space-y-8 text-sm text-neutral-500 leading-relaxed">

              <div>
                <p className="text-neutral-400 font-medium">
                  Design precedes scale
                </p>
                <p className="mt-2">
                  Systems that scale predictably begin with explicit
                  structure rather than emergent patterns.
                </p>
              </div>

              <div>
                <p className="text-neutral-400 font-medium">
                  Structure governs behavior
                </p>
                <p className="mt-2">
                  Architecture shapes incentives, workflows, and failure
                  modes long before implementation details matter.
                </p>
              </div>

              <div>
                <p className="text-neutral-400 font-medium">
                  Longevity demands restraint
                </p>
                <p className="mt-2">
                  Systems designed to last favor clarity and constraint
                  over speed and short-term optimization.
                </p>
              </div>

              <div>
                <p className="text-neutral-400 font-medium">
                  Decisions compound over time
                </p>
                <p className="mt-2">
                  Early architectural choices echo for years, shaping
                  maintainability, ownership, and operational cost.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
