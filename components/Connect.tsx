"use client";

export default function Connect() {
  const handleEmailClick = () => {
    // Try opening default mail client
    window.location.href = "mailto:contact@ntekx.com";

    // Always copy as fallback
    if (navigator.clipboard) {
      navigator.clipboard.writeText("contact@ntekx.com");
    }
  };

  return (
    <section className="relative w-full">
      <div className="content-column py-[var(--space-section-tight)]">

        {/* SECTION HEADER */}
        <div className="mb-16 max-w-[900px]">
          <h2 className="text-[clamp(1.8rem,3.2vw,2.4rem)] font-medium tracking-tight">
            Let’s talk when structure matters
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
            We work with teams and organizations navigating complexity at scale,
            where clarity, restraint, and long-term responsibility take
            precedence over speed or surface-level optimization.
          </p>
        </div>

        {/* NARRATIVE */}
        <div
          className="
            max-w-[44rem]
            space-y-7
            text-[var(--text-primary)]
            leading-relaxed
          "
        >
          <p>
            NTEKX works where digital systems are expected to become quieter,
            not louder — where structure outlives trends, and decisions are made
            with long-term consequences in mind.
          </p>

          <p>
            We partner with organizations whose platforms have grown fragmented,
            fragile, or difficult to evolve with confidence, restoring coherence
            through deliberate architecture and disciplined system design.
          </p>

          <p className="text-[var(--text-muted)]">
            When technology is shaped with intent and restraint, progress becomes
            predictable — and trust follows naturally.
          </p>

          {/* CLOSING LINE */}
          <p className="pt-6 italic text-[var(--text-muted)]">
            Witness how technology evolves when built with intent.
          </p>

          {/* CONTACT — PRIMARY ACTION */}
          <div className="pt-6">
            <button
              onClick={handleEmailClick}
              className="
                group
                relative
                inline-flex
                items-center
                gap-2
                text-sm
                text-[var(--text-primary)]
                cursor-pointer
              "
              aria-label="Contact NTEKX via email"
            >
              <span
                className="
                  relative
                  after:absolute
                  after:left-0
                  after:-bottom-1
                  after:h-px
                  after:w-full
                  after:origin-left
                  after:scale-x-0
                  after:bg-[var(--text-primary)]
                  after:transition-transform
                  group-hover:after:scale-x-100
                "
              >
                contact@ntekx.com
              </span>

              <span className="text-[0.85em] opacity-70">↗</span>

              {/* FEEDBACK */}
              <span
                className="
                  absolute
                  left-full
                  ml-3
                  whitespace-nowrap
                  text-[0.7rem]
                  tracking-wide
                  text-[var(--text-muted)]
                  opacity-0
                  transition
                  group-hover:opacity-100
                "
              >
                opens mail · copied
              </span>
            </button>
          </div>

          {/* SOCIAL PRESENCE */}
          <div className="pt-10 flex items-center gap-8">

            {[
              { name: "LinkedIn", href: "https://www.linkedin.com/in/ntekx", icon: "/icons/socials/linkedin.svg" },
              { name: "X", href: "https://x.com/ntekx_tech", icon: "/icons/socials/x.svg" },
              { name: "Instagram", href: "https://www.instagram.com/ntekx_tech", icon: "/icons/socials/instagram.svg" },
              { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61585447484394", icon: "/icons/socials/facebook.svg" },
              { name: "YouTube", href: "https://www.youtube.com", icon: "/icons/socials/youtube.svg" },
            ].map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative"
                aria-label={s.name}
              >
                <img
                  src={s.icon}
                  alt={s.name}
                  className="
                    h-[18px] w-[18px]
                    opacity-70
                    transition
                    group-hover:opacity-100
                    group-hover:drop-shadow-[0_0_6px_rgba(255,255,255,0.35)]
                  "
                />

                {/* TOOLTIP */}
                <span
                  className="
                    pointer-events-none
                    absolute
                    left-1/2
                    -translate-x-1/2
                    top-full
                    mt-2
                    whitespace-nowrap
                    rounded-md
                    bg-black/70
                    px-2
                    py-1
                    text-[0.65rem]
                    tracking-wide
                    text-white
                    opacity-0
                    transition
                    group-hover:opacity-100
                  "
                >
                  {s.name}
                </span>
              </a>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
