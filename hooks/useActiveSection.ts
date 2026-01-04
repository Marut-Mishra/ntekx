"use client";

import { useEffect, useState } from "react";

export function useActiveSection(sectionIds: string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!sectionIds.length) return;

    let rafId: number | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        // Use requestAnimationFrame to avoid rapid state churn
        if (rafId) cancelAnimationFrame(rafId);

        rafId = requestAnimationFrame(() => {
          // Find sections that are intersecting
          const intersecting = entries.filter((e) => e.isIntersecting);

          if (!intersecting.length) return;

          /**
           * Pick the section whose top is closest
           * to the viewport center (human perception)
           */
          let closest: IntersectionObserverEntry | null = null;
          let minDistance = Infinity;

          intersecting.forEach((entry) => {
            const rect = entry.boundingClientRect;
            const distance = Math.abs(
              rect.top - window.innerHeight * 0.35
            );

            if (distance < minDistance) {
              minDistance = distance;
              closest = entry;
            }
          });

          if (closest?.target.id) {
            setActive((prev) =>
              prev === closest!.target.id ? prev : closest!.target.id
            );
          }
        });
      },
      {
        /**
         * These margins create a stable
         * "activation band" in the viewport
         */
        rootMargin: "-30% 0px -45% 0px",
        threshold: [0, 0.15, 0.3, 0.6],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [sectionIds]);

  return active;
}
