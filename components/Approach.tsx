export default function Approach() {
  return (
    <section className="relative w-full">
      <div className="content-column py-[var(--space-section-tight)]">

        {/* SECTION HEADER */}
        <div className="mb-16 max-w-[900px]">
          <h2 className="text-[clamp(1.8rem,3.2vw,2.4rem)] font-medium tracking-tight">
            A deliberate approach to system design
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
            Our approach prioritizes clarity before velocity identifying
            structural constraints, making trade-offs explicit, and designing
            systems that remain readable and governable as they evolve.
          </p>
        </div>

        {/* NARRATIVE */}
        <div className="max-w-[46rem]">
          <div className="space-y-6 text-neutral-300 text-[0.98rem] leading-relaxed">

            <p>
              Our work begins by slowing the system down just enough to see it
              clearly. Signal is separated from noise before momentum and
              implementation pressure take over.
            </p>

            <p>
              We identify what must remain stable, what can evolve safely, and
              where precision matters most. Assumptions are surfaced early.
              Dependencies are examined. Trade-offs are made explicit rather
              than deferred.
            </p>

            <p>
              Design decisions are constrained intentionally so growth follows
              predictable paths. Change is treated as a controlled operation,
              not a continuous disruption.
            </p>

            <p className="text-neutral-400">
              The result is technology that behaves predictably, supports clear
              ownership, and continues to serve the organization as scale,
              teams, and operating conditions change.
            </p>

          </div>

          {/* PROCESS SIGNALS */}
          <div className="mt-14 space-y-3 text-sm text-neutral-400">

            <div className="flex items-center gap-3 surface">
              <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
              <span className="interactive">
                Clarify constraints before accelerating
              </span>
            </div>

            <div className="flex items-center gap-3 surface">
              <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
              <span className="interactive">
                Make trade-offs visible and intentional
              </span>
            </div>

            <div className="flex items-center gap-3 surface">
              <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
              <span className="interactive">
                Design for long-term readability and ownership
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
