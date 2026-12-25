import Phone from "./Phone";
import { site } from "@/lib/site";
import Reveal from "./Reveal";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function CardLink({ light = false }: { light?: boolean }) {
  return (
    <a
      href={site.appUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`mt-6 inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
        light ? "bg-white/10 text-white hover:bg-white/20" : "bg-ink/5 text-ink hover:bg-ink/10"
      }`}
    >
      Get started <Arrow />
    </a>
  );
}

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <Reveal className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-deep">Stay in, we&apos;ll go</p>
        <h2 className="display-type mt-4 text-4xl font-extrabold leading-[1.02] sm:text-6xl">
          Everything you&apos;d leave the house for, brought to you.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-4 lg:grid-cols-3 lg:grid-rows-2">
        <Reveal as="article" className="group relative flex min-h-[26rem] flex-col overflow-hidden rounded-[2rem] bg-brand p-8 sm:p-10 lg:col-span-2 lg:row-span-2">
          <p className="text-sm font-semibold text-ink/60">01 · Restaurants</p>
          <h3 className="display-type mt-3 max-w-md text-3xl font-extrabold leading-tight sm:text-5xl">
            Your favourite kitchens, at your door.
          </h3>
          <p className="mt-4 max-w-sm leading-relaxed text-ink/70">
            No queue, no traffic, no waiting at the counter. Order jollof, suya,
            shawarma, pizza and more from kitchens across Maiduguri, hot at
            your door.
          </p>
          <CardLink />
          <Phone
            src="/app/dish.webp"
            alt="A dish page in the Foodbyte app, with Add to cart and Order now"
            className="pointer-events-none mt-8 w-44 self-center transition-transform duration-700 group-hover:-translate-y-3 group-hover:rotate-1 sm:absolute sm:-bottom-28 sm:right-10 sm:mt-0 sm:w-56 lg:-bottom-20 lg:w-64"
          />
        </Reveal>

        <Reveal as="article" delay={120} className="group flex flex-col rounded-[2rem] bg-ink p-8 text-white transition-shadow hover:shadow-2xl sm:p-9">
          <ServiceIcon light>
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </ServiceIcon>
          <p className="mt-8 text-sm font-semibold text-white/50">02 · Grocery stores</p>
          <h3 className="display-type mt-2 text-2xl font-bold">Groceries and essentials</h3>
          <p className="mt-3 leading-relaxed text-white/60">
            Fruit and veg, dairy and eggs, meat, rice and pantry staples from
            supermarkets near you, without the market run.
          </p>
          <CardLink light />
        </Reveal>

        <Reveal as="article" delay={240} className="group flex flex-col rounded-[2rem] bg-white p-8 ring-1 ring-ink/8 transition-shadow hover:shadow-2xl sm:p-9">
          <ServiceIcon>
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            <path d="M3.29 7 12 12l8.71-5" />
            <path d="M12 22V12" />
          </ServiceIcon>
          <p className="mt-8 text-sm font-semibold text-ink/45">03 · Packages</p>
          <h3 className="display-type mt-2 text-2xl font-bold">Send something across town</h3>
          <p className="mt-3 leading-relaxed text-ink/60">
            Forgot something at home, or need a parcel dropped off? A rider
            picks it up and delivers it the same day.
          </p>
          <CardLink />
        </Reveal>
      </div>
    </section>
  );
}

function ServiceIcon({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${light ? "bg-brand text-ink" : "bg-brand-soft text-brand-deep"}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </span>
  );
}
