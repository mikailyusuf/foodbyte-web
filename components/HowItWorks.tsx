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
    <section id="how-it-works" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-extrabold uppercase tracking-widest text-brand-deep">
          How it works
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">
          From craving to doorstep in four steps
        </h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="relative">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-xl font-black text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-extrabold">{step.title}</h3>
              <p className="mt-2 font-medium leading-relaxed text-ink/70">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
