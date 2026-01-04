"use client";

import { useRef, useState, useEffect } from "react";
import type { FC, KeyboardEvent } from "react";

import EngineeringIcon from "@/components/icons/EngineeringIcon";
import WebIcon from "@/components/icons/WebIcon";
import BackendIcon from "@/components/icons/BackendIcon";
import DataIcon from "@/components/icons/DataIcon";
import MarketingIcon from "@/components/icons/MarketingIcon";
import BrandIcon from "@/components/icons/BrandIcon";
import CommerceIcon from "@/components/icons/CommerceIcon";
import CrmIcon from "@/components/icons/CrmIcon";
import SecurityIcon from "@/components/icons/SecurityIcon";

/* ───────────────────────── Types ───────────────────────── */

type Service = {
  key: string;
  title: string;
  icon: FC<{ className?: string }>;
  image: string;
  summary: string;
  principle: string;
  bullets: [string, string, string];
  expanded: string;
};

/* ───────────────────────── Data ───────────────────────── */

const SERVICES: readonly Service[] = [
  {
    key: "engineering",
    title: "Digital Engineering & Architecture",
    icon: EngineeringIcon,
    image: "/services/digital-engineering-architecture.png",
    summary:
      "We design system foundations that remain coherent as scale, complexity, and operational pressure increase.",
    principle: "Structure precedes execution.",
    bullets: [
      "Explicit domain boundaries",
      "Pre-build architectural validation",
      "Governed long-term evolution",
    ],
    expanded:
      "Our engineering process prioritizes clarity before motion. Systems are decomposed intentionally, decisions are constrained deliberately, and growth paths are validated early so complexity reinforces stability instead of eroding it.",
  },
  {
    key: "platforms",
    title: "Platform & Web",
    icon: WebIcon,
    image: "/services/platform-web-systems.png",
    summary:
      "Public platforms engineered as durable system interfaces rather than disposable presentation layers.",
    principle: "Interfaces preserve integrity.",
    bullets: [
      "System-first UI composition",
      "Performance as a baseline",
      "Accessibility by construction",
    ],
    expanded:
      "We treat platforms as long-lived system surfaces. Performance, usability, and discoverability are designed together so growth does not fragment the experience.",
  },
  {
    key: "backend",
    title: "Backend & Cloud Infrastructure",
    icon: BackendIcon,
    image: "/services/backend-cloud-infrastructure.png",
    summary:
      "Operational cores structured for predictability under sustained load, partial failure, and continuous change.",
    principle: "Failure is expected.",
    bullets: [
      "Service topology discipline",
      "Cloud-native isolation models",
      "Observable runtime behavior",
    ],
    expanded:
      "Infrastructure is designed to surface failure early and contain impact. Scale, degradation, and recovery are treated as controlled system states.",
  },
  {
    key: "data",
    title: "Data & Intelligence",
    icon: DataIcon,
    image: "/services/data-intelligence-systems.png",
    summary:
      "Information systems built to preserve meaning as volume, velocity, and complexity increase.",
    principle: "Signal is protected.",
    bullets: [
      "Intentional data modeling",
      "Governed analytical pipelines",
      "Constrained automation",
    ],
    expanded:
      "We design data architectures for lineage, trust, and semantic clarity. Insight is preserved structurally, not manually.",
  },
  {
    key: "growth",
    title: "Digital Marketing & Growth",
    icon: MarketingIcon,
    image: "/services/digital-marketing-growth-systems.png",
    summary:
      "Growth mechanisms engineered as measurable systems rather than iterative experiments.",
    principle: "Efficiency compounds.",
    bullets: [
      "Structured acquisition models",
      "Clear attribution boundaries",
      "Closed optimization loops",
    ],
    expanded:
      "Growth is treated as a system property. Signal is isolated, waste is eliminated, and optimization loops compound efficiency without volatility.",
  },
  {
    key: "brand",
    title: "Social Media & Brand",
    icon: BrandIcon,
    image: "/services/social-media-brand-systems.png",
    summary:
      "Brand presence maintained as a coherent system across platforms and time.",
    principle: "Consistency is enforced.",
    bullets: [
      "Platform-aware content design",
      "Narrative continuity controls",
      "Measured amplification paths",
    ],
    expanded:
      "Narrative, cadence, and distribution are aligned into a single structure, preventing drift while allowing controlled reach.",
  },
  {
    key: "commerce",
    title: "Commerce & Revenue",
    icon: CommerceIcon,
    image: "/services/commerce-revenue-systems.png",
    summary:
      "Revenue environments optimized for flow, trust, and operational continuity.",
    principle: "Conversion follows structure.",
    bullets: [
      "Resilient commerce architecture",
      "Reliable transaction handling",
      "Lifecycle-aware monetization",
    ],
    expanded:
      "Commerce systems minimize resistance without compromising reliability. Revenue is treated as a lifecycle, not a checkout moment.",
  },
  {
    key: "crm",
    title: "CRM & Internal Operations",
    icon: CrmIcon,
    image: "/services/crm-internal-operations.png",
    summary:
      "Internal platforms shaped around real workflows rather than theoretical processes.",
    principle: "Adoption is intentional.",
    bullets: [
      "Workflow-aligned tooling",
      "Integrated operational views",
      "Automation with oversight",
    ],
    expanded:
      "Internal systems reflect how teams actually work. Friction is reduced by aligning tools with behavior.",
  },
  {
    key: "security",
    title: "Security & Compliance",
    icon: SecurityIcon,
    image: "/services/security-compliance-systems.png",
    summary:
      "Protection mechanisms embedded directly into system architecture.",
    principle: "Trust is constructed.",
    bullets: [
      "Security-first architecture",
      "Controlled access surfaces",
      "Compliance-ready foundations",
    ],
    expanded:
      "Security and compliance are integrated at the architectural level, ensuring resilience without operational drag.",
  },
];

/* ───────────────────────── Layout ───────────────────────── */

const CARD_WIDTH = 368;
const COLLAPSED_HEIGHT = 300;
const EXPANDED_HEIGHT = 600;

/* ───────────────────────── Component ───────────────────────── */

export default function Services() {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") rail.scrollBy({ left: CARD_WIDTH + 32 });
      if (e.key === "ArrowLeft") rail.scrollBy({ left: -(CARD_WIDTH + 32) });
      if (e.key === "Escape") setActiveKey(null);
    };

    rail.addEventListener("keydown", onKeyDown as any);
    return () => rail.removeEventListener("keydown", onKeyDown as any);
  }, []);

  return (
    <section className="relative">
      <div className="content-column mb-16">
  <p
    className="
      text-[1.95rem]
      leading-[1.4]
      text-[var(--text-muted)]
      max-w-[1100px]
    "
  >
    A full spectrum of digital engineering services — from foundational architecture 
    <br />
    to operational, data, and revenue systems designed to scale as one.
  </p>
</div>


      <div
        ref={railRef}
        tabIndex={0}
        className="flex gap-8 overflow-x-auto snap-x snap-mandatory hide-scrollbar focus:outline-none"
      >
        {SERVICES.map((service) => {
          const Icon = service.icon;
          const isActive = activeKey === service.key;

          return (
            <div
              key={service.key}
              role="button"
              tabIndex={0}
              aria-expanded={isActive}
              onClick={() =>
                setActiveKey((prev) =>
                  prev === service.key ? null : service.key
                )
              }
              className="relative glass surface rounded-2xl p-8 flex-shrink-0 snap-start"
              style={{
                width: CARD_WIDTH,
                height: isActive ? EXPANDED_HEIGHT : COLLAPSED_HEIGHT,
              }}
            >
              {/* Background */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `url(${service.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    opacity: isActive ? 0.28 : 0.18,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/55 to-black/80" />
              </div>

              <div className="relative h-full flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="text-neutral-300 opacity-80 scale-[1.05]" />
                  <h3 className="text-base font-medium text-neutral-100 interactive">
                    {service.title}
                  </h3>
                </div>

                <p className="text-neutral-300 leading-relaxed mb-4">
                  {service.summary}
                </p>

                <p className="text-sm text-neutral-400 mb-6">
                  {service.principle}
                </p>

                {isActive && (
                  <>
                    <ul className="space-y-2 text-neutral-300 mb-6">
                      {service.bullets.map((b, i) => (
                        <li key={i}>— {b}</li>
                      ))}
                    </ul>
                    <div className="pt-6 border-t border-white/10 text-neutral-400 leading-relaxed">
                      {service.expanded}
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
