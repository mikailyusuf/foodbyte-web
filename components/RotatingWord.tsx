"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * Cycles through words in place: the current word slides up and out while the
 * next rises in, and the box eases to the new word's width so the line closes
 * up around it.
 */
export default function RotatingWord({ words, interval = 2200, className = "" }: { words: string[]; interval?: number; className?: string }) {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState<number | null>(null);
  const refs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [words.length, interval]);

  // Measure the current word (and again when fonts load or the window resizes).
  useLayoutEffect(() => {
    const measure = () => setWidth(refs.current[index]?.offsetWidth ?? null);
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [index]);

  return (
    <span
      className={`inline-grid overflow-hidden pb-[0.08em] align-bottom transition-[width] duration-500 ease-out ${className}`}
      style={width ? { width } : undefined}
      aria-hidden="true"
    >
      {words.map((word, i) => {
        const state = i === index ? "is-current" : i === (index - 1 + words.length) % words.length ? "is-leaving" : "";
        return (
          <span
            key={word}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={`rotating-word col-start-1 row-start-1 w-max whitespace-nowrap ${state}`}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
}
