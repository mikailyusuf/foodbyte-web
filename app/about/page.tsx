import type { Metadata } from "next";
import Image from "next/image";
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
      <main>
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-brand/10"
          />
          <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 lg:pt-20">
            <p className="mb-4 inline-block rounded-full bg-brand/15 px-4 py-1.5 text-sm font-extrabold text-brand-deep">
              About Foodbyte
            </p>
            <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl">
              Built in Maiduguri, for Maiduguri.
            </h1>
            <p className="mt-5 max-w-2xl text-lg font-medium text-ink/70">
              {site.legalName} Foods and Deliveries Ltd is a logistics and
              technology-driven company providing on-demand and scheduled
              delivery in Maiduguri, Nigeria — food from local vendors,
              packages across the city, and reliable last-mile logistics for
              individuals and businesses.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="text-sm font-extrabold uppercase tracking-widest text-brand-deep">
            Our story
          </p>
          <h2 className="mt-2 max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">
            From a simple idea to a citywide delivery network
          </h2>
          <p className="mt-5 max-w-3xl font-medium leading-relaxed text-ink/70">
            Foodbyte started with a straightforward goal: make it effortless
            for people in Maiduguri to get the food and everyday items they
            need, delivered fast and tracked in real time. Today, Foodbyte
            connects local restaurants, supermarkets and pharmacies with
            thousands of customers, while giving riders flexible work and
            businesses dependable last-mile logistics.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-ink/5"
              >
                <h3 className="text-xl font-extrabold">{v.title}</h3>
                <p className="mt-3 font-medium leading-relaxed text-ink/70">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="leadership" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="text-sm font-extrabold uppercase tracking-widest text-brand-deep">
            Leadership
          </p>
          <h2 className="mt-2 max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">
            Meet the founder
          </h2>

          <div className="mt-10 flex flex-col items-center gap-8 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-ink/5 sm:flex-row sm:items-start sm:p-10">
            <Image
              src="/founder.jpg"
              alt="Mikail Kunle Yusuf, Founder and CEO of Foodbyte"
              width={128}
              height={128}
              className="h-32 w-32 shrink-0 rounded-full object-cover ring-4 ring-brand/15"
            />
            <div>
              <h3 className="text-2xl font-extrabold">Mikail Kunle Yusuf</h3>
              <p className="mt-1 font-bold text-brand-deep">
                Founder &amp; Chief Executive Officer
              </p>
              <p className="mt-1 text-sm font-bold text-ink/50">
                {site.legalName} Foods and Deliveries Ltd
              </p>
              <p className="mt-4 max-w-2xl font-medium leading-relaxed text-ink/70">
                Mikail founded Foodbyte to solve a problem he saw every day in
                Maiduguri: getting food and essentials delivered quickly and
                reliably. Under his leadership, Foodbyte has grown into a
                trusted logistics and technology platform connecting local
                vendors, riders and customers across the city.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
