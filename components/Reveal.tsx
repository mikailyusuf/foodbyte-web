"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fades and lifts its content in the first time it scrolls into view.
 * Without JavaScript (or with reduced motion) the content simply shows.
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article" | "section";
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  // Once revealed, the reveal styles are dropped so hover transitions on the
  // same element aren't slowed by the reveal's delay.
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={done ? className : `reveal ${shown ? "is-shown" : ""} ${className}`}
      style={done ? undefined : { transitionDelay: `${delay}ms` }}
      onTransitionEnd={(e: React.TransitionEvent) => {
        if (shown && e.target === e.currentTarget && e.propertyName === "opacity") setDone(true);
      }}
    >
      {children}
    </Tag>
  );
}
