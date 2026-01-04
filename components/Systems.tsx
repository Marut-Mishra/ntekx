import SystemStack from "./systems/SystemStack";

export default function Systems() {
  return (
    <section className="relative w-full">
      <div className="content-column py-[var(--space-section)]">

        {/* SECTION HEADER */}
        <div className="mb-16 max-w-[1100px]">
          <h2 className="text-[clamp(1.8rem,3.2vw,2.4rem)] font-medium tracking-tight">
            Systems, not features
          </h2>

          <p
            className="
              mt-4
              text-[1.05rem]
              leading-[1.6]
              text-[var(--text-muted)]
              max-w-[80ch]
            "
          >
            We design digital systems as durable structures from architecture
            and interfaces to operational, data, and control layers
            engineered to remain intelligible as they evolve.
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="system-grid">

          {/* LEFT — Narrative Plane */}
          <div className="content-editorial">
            <div className="space-y-6 text-[1rem] leading-relaxed text-neutral-300">

              <p>
                Most digital systems do not fail dramatically. They decay quietly.
                Clarity gives way to exceptions, workarounds, and undocumented
                assumptions that accumulate over time.
              </p>

              <p>
                As organizations grow, decisions compound. Dependencies entangle.
                Ownership blurs. Without deliberate structure, complexity
                outpaces understanding and systems become increasingly fragile.
              </p>

              <p>
                We approach system design as an architectural discipline.
                Boundaries are explicit. Responsibilities are constrained.
                Change is anticipated rather than absorbed reactively.
              </p>

              <p className="text-neutral-400">
                The result is systems that remain comprehensible under pressure,
                adaptable without erosion, and resilient as scale,
                teams, and operational demands increase.
              </p>

            </div>
          </div>

          {/* RIGHT — Structural Plane */}
          <SystemStack />

        </div>
      </div>
    </section>
  );
}
