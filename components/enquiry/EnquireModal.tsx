"use client";

import { useEffect, useState } from "react";
import { useEnquiry } from "./EnquiryContext";

const SERVICES = [
  "Digital Engineering & Architecture",
  "Platform & Web Systems",
  "Backend & Cloud Infrastructure",
  "Data & Intelligence",
  "Digital Marketing & Growth",
  "Social Media & Brand",
  "Commerce & Revenue",
  "CRM & Internal Operations",
  "Security & Compliance",
];

type Status = "idle" | "sending" | "success" | "error";

export default function EnquireModal() {
  const { isOpen, closeForm } = useEnquiry();

  const [selected, setSelected] = useState<string[]>([]);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const toggleService = (service: string) => {
    setSelected((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  const resetAndClose = () => {
    setStatus("idle");
    setSelected([]);
    setOpenDropdown(false);
    closeForm();
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    setStatus("sending");

    const form = e.currentTarget;

    const payload = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value.trim(),
      email: (form.elements.namedItem("email") as HTMLInputElement).value.trim(),
      message:
        (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim() ||
        "—",
      services: selected,
    };

    fetch("/api/enquire", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then(() => setStatus("success"))
      .catch(() => setStatus("error"));
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={() => {
          if (!openDropdown) resetAndClose();
        }}
      />

      {/* Modal */}
      <div className="relative w-full max-w-[560px] rounded-2xl border border-white/10 bg-[var(--canvas-base)] px-8 py-7 shadow-2xl">

        {(status === "idle" || status === "sending") && (
          <>
            <header className="mb-7">
              <h2 className="text-lg font-medium">
                Start a conversation
              </h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Context enables better systems. Tell us what you’re building.
              </p>
            </header>

            <form onSubmit={handleSubmit} className="space-y-6">
              <Field label="Name">
                <input
                  name="name"
                  required
                  className="field-input"
                  placeholder="Your name"
                />
              </Field>

              <Field label="Email">
                <input
                  name="email"
                  type="email"
                  required
                  className="field-input"
                  placeholder="you@email.com"
                />
              </Field>

              {/* Services */}
              <div className="relative">
                <label className="field-label">Areas of interest</label>

                <button
                  type="button"
                  onClick={() => setOpenDropdown((v) => !v)}
                  className="field-input flex items-center justify-between text-left"
                >
                  {selected.length === 0
                    ? "Select relevant services"
                    : `${selected.length} selected`}
                  <span className="text-neutral-500">▾</span>
                </button>

                {selected.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selected.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-white/10 px-3 py-1 text-xs"
                      >
                        {s.split(" ").slice(0, 3).join(" ")}
                      </span>
                    ))}
                  </div>
                )}

                {openDropdown && (
                  <div className="absolute z-30 mt-2 w-full rounded-xl border border-white/10 bg-[var(--canvas-base)] p-2 shadow-xl">
                    <div className="max-h-60 overflow-y-auto">
                      {SERVICES.map((service) => {
                        const active = selected.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            onClick={() => toggleService(service)}
                            className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm
                              ${
                                active
                                  ? "bg-white/10"
                                  : "hover:bg-white/5"
                              }
                            `}
                          >
                            {service}
                            {active && <span>✓</span>}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-2 flex justify-end border-t border-white/10 pt-2">
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(false)}
                        className="text-sm text-neutral-400 hover:text-neutral-200"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <Field label="Message">
                <textarea
                  name="message"
                  rows={3}
                  className="field-input resize-none"
                  placeholder="Describe in your own words"
                />
              </Field>

              <div className="flex items-center justify-between pt-4">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="text-sm text-neutral-400 hover:text-neutral-200"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="rounded-md bg-white px-4 py-2 text-sm font-medium text-black hover:bg-neutral-200 transition disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send enquiry"}
                </button>
              </div>
            </form>
          </>
        )}

        {status === "success" && (
          <div className="space-y-4 text-center">
            <h3 className="text-lg font-medium">
              Enquiry received
            </h3>
            <p className="text-sm text-[var(--text-muted)]">
              We’ll reach out shortly.
            </p>
            <button
              onClick={resetAndClose}
              className="mt-6 w-full rounded-md bg-white/10 py-2 text-sm hover:bg-white/15"
            >
              Close
            </button>
          </div>
        )}

        {status === "error" && (
          <div className="space-y-4 text-center">
            <h3 className="text-lg font-medium">
              Something went wrong
            </h3>
            <button
              onClick={() => setStatus("idle")}
              className="mt-6 w-full rounded-md bg-white/10 py-2 text-sm hover:bg-white/15"
            >
              Try again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────
   Field wrapper
───────────────────────── */

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="field-label">{label}</label>
      {children}
    </div>
  );
}
