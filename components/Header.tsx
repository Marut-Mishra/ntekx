"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import NavClient from "./header/NavClient";
import EnquireButton from "./header/EnquireButton";

/* ---------------------------------------------------------
   HEADER SYSTEM CONSTANTS (LOCKED)
--------------------------------------------------------- */
const HEADER_HEIGHT = 48;
const SCROLL_THRESHOLD = 12;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > SCROLL_THRESHOLD);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Spacer to prevent layout jump */}
      <div style={{ height: HEADER_HEIGHT }} />

      <header
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-colors duration-300
          ${
            scrolled
              ? `
                bg-[var(--canvas-base)]/82
                backdrop-blur-[10px]
                border-b border-[var(--border-subtle)]
              `
              : `
                bg-transparent
                border-b border-transparent
              `
          }
        `}
        style={{ height: HEADER_HEIGHT }}
      >
        <div className="content-column h-full flex items-center">

          {/* LEFT — BRAND */}
          <div className="flex items-center gap-3 min-w-[220px]">
            <Link
              href="/"
              aria-label="NTEKX Home"
              className="flex items-center gap-3"
            >
              <Image
                src="/logo/ntekx.svg"
                alt="NTEKX"
                width={96}
                height={16}
                priority
                className="opacity-95"
              />

              <span
                className={`
                  text-[8px]
                  uppercase
                  tracking-[0.28em]
                  text-[var(--text-muted)]
                  transition-opacity
                  ${scrolled ? "opacity-55" : "opacity-75"}
                `}
              >
                Technology. Engineered.
              </span>
            </Link>
          </div>

          {/* CENTER — NAV (OPTICALLY CENTERED) */}
          <nav className="flex-1 flex justify-center">
            <NavClient />
          </nav>

          {/* RIGHT — ACTIONS */}
          <div className="flex items-center justify-end min-w-[220px]">
            <EnquireButton condensed />
          </div>

        </div>
      </header>
    </>
  );
}
