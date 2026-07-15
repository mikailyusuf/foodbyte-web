"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "#services", label: "Services" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#partner", label: "Partner" },
  { href: "#faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="Foodbyte home" onClick={() => setOpen(false)}>
          <Image
            src="/logo.png"
            alt="Foodbyte logo"
            width={271}
            height={89}
            priority
            className="h-9 w-auto"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((l) =>
            l.href.startsWith("/") ? (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm font-bold text-ink/70 transition-colors hover:text-brand-dark"
              >
                {l.label}
              </Link>
            ) : (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-bold text-ink/70 transition-colors hover:text-brand-dark"
              >
                {l.label}
              </a>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#download"
            className="hidden rounded-full bg-brand px-5 py-2.5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-brand-dark sm:block"
          >
            Get the app
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-ink md:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="border-t border-ink/5 bg-cream px-4 pb-6 pt-2 md:hidden">
          {links.map((l) =>
            l.href.startsWith("/") ? (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-base font-bold text-ink/80"
              >
                {l.label}
              </Link>
            ) : (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-base font-bold text-ink/80"
              >
                {l.label}
              </a>
            )
          )}
          <a
            href="#download"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-full bg-brand px-5 py-3 text-center text-sm font-extrabold text-white"
          >
            Get the app
          </a>
        </nav>
      )}
    </header>
  );
}
