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
    <section id="services" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <p className="text-sm font-extrabold uppercase tracking-widest text-brand-deep">
        What we do
      </p>
      <h2 className="mt-2 max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">
        One app for food, packages and business deliveries
      </h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {services.map((s) => (
          <article
            key={s.title}
            className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-ink/5 transition-shadow hover:shadow-md"
          >
            <div className="mb-5 inline-flex rounded-2xl bg-brand/15 p-3 text-brand-deep">
              {s.icon}
            </div>
            <h3 className="text-xl font-extrabold">{s.title}</h3>
            <p className="mt-3 font-medium leading-relaxed text-ink/70">
              {s.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
