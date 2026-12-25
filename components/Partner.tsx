import { mailtoLink, whatsappLink } from "@/lib/site";
import Reveal from "./Reveal";

const partners = [
  {
    title: "Become a Vendor",
    description:
      "Own a restaurant, supermarket or pharmacy in Maiduguri? List your business on Foodbyte and reach thousands of hungry customers — we handle the delivery.",
    perks: ["Free onboarding", "New customers every day", "We deliver for you"],
    mailSubject: "Vendor partnership with Foodbyte",
    whatsappMessage:
      "Hello Foodbyte! I own a business in Maiduguri and I'd like to become a vendor on your app.",
  },
  {
    title: "Become a Rider",
    description:
      "Earn money on your own schedule delivering food and packages across the city. Join the Foodbyte rider network and start earning this week.",
    perks: ["Flexible hours", "Weekly earnings", "Full rider support"],
    mailSubject: "Rider application — Foodbyte",
    whatsappMessage:
      "Hello Foodbyte! I'd like to join your rider network in Maiduguri.",
  },
];

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2zm0 18.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.17-.48-.29z" />
    </svg>
  );
}

export default function Partner() {
  return (
    <section id="partner" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="grid gap-5 lg:grid-cols-2 lg:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-deep">Partner with us</p>
          <h2 className="display-type mt-4 max-w-2xl text-4xl font-extrabold leading-tight sm:text-6xl">Grow with Foodbyte.</h2>
        </div>
        <p className="max-w-xl text-lg leading-relaxed text-ink/60 lg:justify-self-end">
          Whether you cook great food or know every street in Maiduguri,
          there&apos;s a place for you in the Foodbyte network.
        </p>
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {partners.map((p, i) => (
          <Reveal
            as="article"
            key={p.title}
            delay={i * 140}
            className={`flex flex-col rounded-[2rem] p-8 transition-transform duration-500 hover:-translate-y-1 sm:p-10 ${i === 0 ? "bg-brand-soft" : "bg-white ring-1 ring-ink/8"}`}
          >
            <h3 className="display-type text-3xl font-extrabold">{p.title}</h3>
            <p className="mt-4 leading-relaxed text-ink/65">{p.description}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {p.perks.map((perk) => (
                <li key={perk} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-ink/75 ring-1 ring-ink/8">
                  {perk}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <a
                href={mailtoLink(p.mailSubject)}
                className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-black"
              >
                Email us
              </a>
              <a
                href={whatsappLink(p.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <WhatsAppIcon />
                WhatsApp
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
