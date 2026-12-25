"use client";

import { useEffect, useState } from "react";

const steps = [
  { label: "Order confirmed", detail: "The restaurant has it" },
  { label: "Being prepared", detail: "Your food is on the fire" },
  { label: "Rider picked it up", detail: "Heading your way" },
  { label: "Arriving now", detail: "Your rider is outside" },
];

/** The hero's order card, stepping through a delivery on a loop. */
export default function OrderStatus({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % steps.length), 2600);
    return () => window.clearInterval(id);
  }, []);

  const current = steps[step];
  return (
    <div className={`w-60 rounded-2xl p-4 shadow-2xl sm:w-64 ${tone === "dark" ? "bg-ink text-white" : "bg-white text-ink"}`} aria-hidden="true">
      <div className="flex items-center gap-3">
        <span className="status-signal flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-ink">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {step < 2 ? <path d="M20 6L9 17l-5-5" /> : <><circle cx="6" cy="17" r="2.5" /><circle cx="18" cy="17" r="2.5" /><path d="M8.5 17h7M4 11h7l2-4h3l2.5 7.5" /></>}
          </svg>
        </span>
        <div key={step} className="status-swap min-w-0">
          <p className="truncate text-sm font-bold sm:text-base">{current.label}</p>
          <p className={`truncate text-xs ${tone === "dark" ? "text-white/55" : "text-ink/55"}`}>{current.detail}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-1.5">
        {steps.map((s, i) => (
          <span key={s.label} className={`h-1.5 overflow-hidden rounded-full ${tone === "dark" ? "bg-white/15" : "bg-ink/10"}`}>
            <span
              className="block h-full rounded-full bg-brand transition-[width] duration-700 ease-out"
              style={{ width: i <= step ? "100%" : "0%" }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
