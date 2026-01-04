export default function Footer() {
  return (
    <footer className="w-full py-3 border-t border-[var(--border-subtle)]">
      <div className="content-column">
        <div
          className="
            flex
            items-center
            justify-center
            gap-3
            text-xs
            text-[var(--text-muted)]
          "
        >
          <span>© {new Date().getFullYear()}</span>

          <img
            src="/logo/ntekx.svg"
            alt="NTEKX"
            className="h-[4.0em] opacity-90"
          />

          <span className="uppercase tracking-widest">
            Technology. Engineered.
          </span>
        </div>
      </div>
    </footer>
  );
}
