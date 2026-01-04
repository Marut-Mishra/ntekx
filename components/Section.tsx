type SectionProps = {
  id?: string;
  children: React.ReactNode;
  divider?: boolean;
};

export default function Section({
  id,
  children,
  divider = true,
}: SectionProps) {
  return (
    <section
      id={id}
      className="relative w-full"
    >
      {/* CONTENT */}
      <div className="content-column w-full py-[var(--space-section)]">
        {children}
      </div>

      {/* SECTION DIVIDER */}
      {divider && (
        <div
          aria-hidden
          className="
            pointer-events-none
            absolute
            left-0
            right-0
            bottom-0
            h-px
            bg-[var(--border-subtle)]
          "
        />
      )}
    </section>
  );
}
