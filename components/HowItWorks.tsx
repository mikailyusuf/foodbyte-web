import Reveal from "./Reveal";

const steps = [
  {
    title: "Pick a place",
    description:
      "Open Foodbyte and browse restaurants, supermarkets and pharmacies near you.",
  },
  {
    title: "Place your order",
    description:
      "Add what you want to your cart and pay securely in the app.",
  },
  {
    title: "Track in real time",
    description:
      "Follow your rider live on the map, from the vendor all the way to your location.",
  },
  {
    title: "Delivered to your door",
    description:
      "Your rider hands it over at your door. Rate your experience and reorder in a tap.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="px-3 sm:px-5">
      <div className="mx-auto max-w-[88rem] rounded-[2.5rem] bg-ink py-20 text-white sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">How it works</p>
              <h2 className="display-type mt-4 text-4xl font-extrabold leading-tight sm:text-6xl">Tap. Track. Enjoy.</h2>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-white/55">
              You stay where you are. We go to the restaurant or store, and
              you watch your order the whole way.
            </p>
          </div>
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal
                as="li"
                key={step.title}
                delay={i * 110}
                className="group rounded-3xl bg-white/[0.04] p-7 ring-1 ring-white/10 transition hover:bg-white/[0.07]"
              >
                <span className="display-type flex h-11 w-11 items-center justify-center rounded-full bg-brand text-lg font-bold text-ink transition-transform duration-500 group-hover:scale-110">
                  {i + 1}
                </span>
                <h3 className="display-type mt-10 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-white/55">{step.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
