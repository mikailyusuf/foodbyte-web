import { site } from "@/lib/site";

const services = [
  {
    title: "Food Delivery",
    description:
      "Order from your favourite restaurants and local vendors in Maiduguri — jollof rice, suya, pizza, burgers and more, hot at your door in 20–45 minutes.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
        <path d="M7 2v20" />
        <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
      </svg>
    ),
  },
  {
    title: "Package Dispatch",
    description:
      "Send parcels, documents and gifts anywhere in the city on demand. Our riders pick up from you and deliver the same day, tracked from start to finish.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <path d="M3.29 7 12 12l8.71-5" />
        <path d="M12 22V12" />
      </svg>
    ),
  },
  {
    title: "Last-Mile Logistics",
    description:
      "Reliable on-demand and scheduled delivery for businesses — from daily vendor orders to bulk dispatch, powered by our rider network and technology.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
        <path d="M15 18H9" />
        <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
        <circle cx="17" cy="18" r="2" />
        <circle cx="7" cy="18" r="2" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="grid gap-5 lg:grid-cols-[.55fr_1fr] lg:items-end">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-brand-deep">Built for every delivery</p>
        <h2 className="display-type max-w-4xl text-4xl font-black leading-[1.02] sm:text-6xl">
          Whatever you need moved, we&apos;re already on it.
        </h2>
      </div>
      <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <article
            key={s.title}
            className="group flex min-h-80 flex-col rounded-[2rem] border border-ink/8 bg-white p-7 transition duration-500 hover:-translate-y-2 hover:rotate-[-.35deg] hover:shadow-xl sm:p-9"
          >
            <div className="mb-auto inline-flex w-fit rounded-2xl bg-brand/15 p-3 text-brand-deep transition-colors group-hover:bg-brand group-hover:text-ink">
              {s.icon}
            </div>
            <h3 className="mt-12 text-2xl font-black">{s.title}</h3>
            <p className="mt-3 font-semibold leading-relaxed text-ink/58">
              {s.description}
            </p>
            <a href={site.appUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-black text-brand-deep">Get started <span aria-hidden="true">↗</span></a>
          </article>
        ))}
      </div>
    </section>
  );
}
