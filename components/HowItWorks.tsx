const steps = [
  {
    title: "Browse vendors",
    description:
      "Open the Foodbyte app and explore restaurants, supermarkets and pharmacies near you.",
  },
  {
    title: "Place your order",
    description:
      "Pick your meals or request a package pickup, then pay online or choose cash on delivery.",
  },
  {
    title: "Track in real time",
    description:
      "Follow your rider live on the map, from the vendor all the way to your location.",
  },
  {
    title: "Delivered to your door",
    description:
      "Get your order in as little as 20 minutes. Rate your experience and reorder in a tap.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-ink py-24 text-white lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-brand">
          How it works
        </p>
        <h2 className="display-type mt-4 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
          Tap. Track. Enjoy.
        </h2>
        <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="relative border-t border-white/18 pt-7">
              <span className="text-sm font-black text-brand">
                0{i + 1}
              </span>
              <h3 className="mt-7 text-xl font-black">{step.title}</h3>
              <p className="mt-3 font-semibold leading-relaxed text-white/55">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
