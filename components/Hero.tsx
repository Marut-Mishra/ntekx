export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden">

      {/* CONTENT */}
      <div
        className="
          relative
          content-column
          pt-[clamp(6rem,12vh,10rem)]
          pb-[clamp(6rem,12vh,10rem)]
        "
      >
        {/* WIDER COLUMN FOR HERO */}
        <div className="max-w-[1100px]">

          {/* HEADLINE — HARD LOCKED TO 2 LINES */}
          <h1
            className="
              font-medium
              tracking-tight
              leading-[1.05]
              text-[clamp(3rem,5.4vw,5.2rem)]
            "
          >
            <span className="block whitespace-nowrap">
              Engineering digital systems
            </span>
            <span className="block whitespace-nowrap">
              that resist entropy by design.
            </span>
          </h1>

          {/* BODY */}
          <p
            className="
              mt-8
              text-[1.05rem]
              leading-[1.8]
              text-[var(--text-muted)]
              max-w-[60ch]
            "
          >
            NTEKX is a digital engineering studio focused on building systems
            that remain stable and intelligible as they scale. We design
            platforms, architectures, and infrastructures with long-term
            clarity in mind, reducing complexity rather than accumulating it.
            <br /><br />
            Every system we build is structured to evolve deliberately,
            maintain performance under pressure, and resist the gradual
            erosion that undermines most digital products over time.
          </p>

        </div>
      </div>

    </section>
  );
}
