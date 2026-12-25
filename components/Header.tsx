"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#partner", label: "Partner" },
  { href: "/#faq", label: "FAQ" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <div className="mx-auto max-w-7xl rounded-full border border-ink/8 bg-white/95 shadow-[0_8px_30px_rgba(20,19,16,0.12)] backdrop-blur-xl">
        <div className="flex h-16 items-center justify-between pl-5 pr-2 sm:pl-6">
          <Link href="/" aria-label="Foodbyte home" onClick={() => setOpen(false)}>
            <Image
              src="/logo.png"
              alt="Foodbyte"
              width={800}
              height={261}
              loading="eager"
              className="h-7 w-auto sm:h-8"
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-ink/65 transition-colors hover:bg-ink/5 hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shine hidden rounded-full bg-brand px-5 py-3 text-sm font-bold text-ink transition hover:bg-brand-dark sm:block"
            >
              Get the app
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="rounded-full p-3 text-ink hover:bg-ink/5 lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="mx-auto mt-2 max-w-7xl rounded-3xl border border-ink/8 bg-white p-3 shadow-xl lg:hidden"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-4 py-3 text-base font-semibold text-ink/80 hover:bg-cream"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={site.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-full bg-brand px-5 py-3.5 text-center text-sm font-bold text-ink"
          >
            Get the app
          </a>
        </nav>
      )}
    </header>
  );
}
