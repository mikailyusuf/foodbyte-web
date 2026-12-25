import Image from "next/image";
import Link from "next/link";
import { site, mailtoLink } from "@/lib/site";

// Profiles still set to "#" in lib/site.ts are left out until they exist.
const socials = [
  { name: "Twitter", href: site.socials.twitter },
  { name: "Instagram", href: site.socials.instagram },
  { name: "Facebook", href: site.socials.facebook },
].filter((s) => s.href !== "#");

const explore = [
  { href: "/#services", label: "Services" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#partner", label: "Partner with us" },
  { href: "/#faq", label: "FAQ" },
  { href: "/about", label: "About" },
];

export default function Footer() {
  return (
    <footer id="contact" className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="mx-auto max-w-[88rem] rounded-[2.5rem] bg-ink text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-12 pt-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Image src="/logo-white.png" alt="Foodbyte" width={800} height={261} className="h-9 w-auto" />
            <p className="mt-5 max-w-sm leading-relaxed text-white/50">
              Restaurants, grocery stores and parcels in Maiduguri, delivered to
              your door. Skip the trip.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-brand">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/65 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-brand">Visit us</h3>
            <address className="mt-4 not-italic leading-relaxed text-white/65">
              {site.address.street}
              <br />
              {site.address.landmark}
              <br />
              {site.address.city}, {site.address.state}
            </address>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-brand">Contact</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={mailtoLink("Hello Foodbyte")} className="text-white/65 transition-colors hover:text-white">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={`tel:+${site.whatsappNumber}`} className="text-white/65 transition-colors hover:text-white">
                  {site.phoneDisplay}
                </a>
              </li>
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-white/65 transition-colors hover:text-white">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-white/10 px-5 py-6 text-sm text-white/40 sm:flex-row sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>Made in Maiduguri</p>
        </div>
      </div>
    </footer>
  );
}
