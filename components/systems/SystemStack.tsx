import SystemLayer from "./SystemLayer";

export default function SystemStack() {
  return (
    <div className="relative w-full max-w-[520px] ml-auto opacity-90">

      <div className="space-y-3">

        <SystemLayer
          title="Architecture"
          description="Foundational structure governing system behavior, boundaries, and long-term coherence."
        />

        <SystemLayer
          title="Platform Interfaces"
          description="Public surfaces engineered to preserve integrity under real usage and change."
        />

        <SystemLayer
          title="Operational Core"
          description="Infrastructure designed for predictability, partial failure, and continuous evolution."
        />

        <SystemLayer
          title="Data Systems"
          description="Signal preserved structurally — not manually — as volume and complexity increase."
        />

        <SystemLayer
          title="Security & Containment"
          description="Isolation boundaries that limit blast radius and protect systemic trust."
        />

      </div>

    </div>
  );
}
