import Image from "next/image";
import { site, fullAddress, mailtoLink } from "@/lib/site";

const socials = [
  { name: "Twitter", href: site.socials.twitter },
  { name: "Instagram", href: site.socials.instagram },
  { name: "Facebook", href: site.socials.facebook },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image
            src="/logo-white.png"
            alt="Foodbyte logo"
            width={271}
            height={90}
            className="h-9 w-auto"
          />
          <p className="mt-5 max-w-sm font-semibold leading-relaxed text-white/50">
            A logistics and technology-driven company providing on-demand and
            scheduled delivery — food, packages and last-mile logistics for
            individuals and businesses.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-widest text-brand">
            Visit us
          </h3>
          <address className="mt-4 font-medium not-italic leading-relaxed text-white/60">
            {site.address.street}
            <br />
            {site.address.landmark}
            <br />
            {site.address.city}, {site.address.state}, {site.address.country}
          </address>
        </div>

        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-widest text-brand">
            Contact
          </h3>
          <p className="mt-4">
            <a
              href={mailtoLink("Hello Foodbyte")}
              className="font-bold text-white/80 transition-colors hover:text-brand"
            >
              {site.email}
            </a>
          </p>
          <p className="mt-2">
            <a
              href={`tel:+${site.whatsappNumber}`}
              className="font-bold text-white/80 transition-colors hover:text-brand"
            >
              {site.phoneDisplay}
            </a>
          </p>
          <ul className="mt-5 flex gap-5">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  className="text-sm font-bold text-white/60 transition-colors hover:text-brand"
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-sm font-medium text-white/40 sm:px-8">
          © {new Date().getFullYear()} {site.name}. All rights reserved. {fullAddress}.
        </p>
      </div>
    </footer>
  );
}
