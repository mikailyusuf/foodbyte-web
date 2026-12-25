import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Foodbyte Foods and Deliveries Ltd — the team and mission behind Maiduguri's on-demand food and package delivery service.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Foodbyte",
    description:
      "Learn about Foodbyte Foods and Deliveries Ltd — the team and mission behind Maiduguri's on-demand food and package delivery service.",
    url: `${site.url}/about`,
  },
};

const values = [
  {
    title: "Speed",
    description:
      "Every minute counts. We built our dispatch and rider network to get food and packages moving fast, without cutting corners on care.",
  },
  {
    title: "Reliability",
    description:
      "Real-time tracking and a dedicated support team mean you always know where your order is — and can trust it'll arrive.",
  },
  {
    title: "Local first",
    description:
      "We champion the restaurants, vendors and businesses of Maiduguri, giving them the reach of a modern delivery platform.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-brand/10"
          />
          <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 lg:pt-20">
            <p className="mb-4 inline-block rounded-full bg-brand-soft px-4 py-1.5 text-sm font-semibold text-brand-deep">
              About Foodbyte
            </p>
            <h1 className="display-type max-w-3xl text-5xl font-extrabold leading-[1.02] sm:text-7xl">
              Built in Maiduguri, for Maiduguri.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
              Foodbyte Foods and Deliveries Ltd runs an on-demand
              delivery app for Maiduguri, Nigeria. You order from restaurants,
              supermarkets and pharmacies, and a Foodbyte rider brings it to
              your door, so you don&apos;t have to make the trip.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-deep">
            Our story
          </p>
          <h2 className="display-type mt-3 max-w-2xl text-3xl font-extrabold sm:text-5xl">
            From a simple idea to a citywide delivery network
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink/70">
            Foodbyte started with a straightforward goal: make it effortless
            for people in Maiduguri to get the food and everyday items they
            need, delivered fast and tracked in real time. Today, Foodbyte
            connects local restaurants, supermarkets and pharmacies with
            thousands of customers, while giving riders flexible work and
            people a way to send packages across town.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-[2rem] bg-white p-8 ring-1 ring-ink/8"
              >
                <h3 className="display-type text-2xl font-bold">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/65">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
