import Image from "next/image";
import StoreBadges from "./StoreBadges";
import { site } from "@/lib/site";

const highlights = [
  { value: "20–45 min", label: "Typical food delivery" },
  { value: "Live", label: "Rider tracking" },
  { value: "Cash, card", label: "Pay your way" },
];

export default function Hero() {
  return (
    <section className="hero-glow relative -mt-[4.75rem] overflow-hidden pt-[4.75rem]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-8 lg:pb-24 lg:pt-20">
        <div>
          <p className="hero-rise inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-white/70 py-1.5 pl-2 pr-4 text-xs font-semibold text-ink/70 backdrop-blur sm:text-sm">
            <span className="status-signal h-2 w-2 rounded-full bg-brand" />
            Restaurants and stores, delivered in Maiduguri
          </p>
          <h1 className="display-type hero-rise hero-rise-delay-1 mt-6 text-[3.1rem] font-extrabold leading-[0.95] min-[400px]:text-6xl sm:text-7xl lg:text-[5.5rem]">
            Your city,{" "}
            <span className="relative inline-block">
              <span className="relative z-10">delivered.</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-[-0.08em] bottom-[0.08em] z-0 h-[0.32em] -rotate-1 rounded-full bg-brand"
              />
            </span>
          </h1>
          <p className="hero-rise hero-rise-delay-2 mt-6 max-w-xl text-lg leading-relaxed text-ink/65 sm:text-xl">
            Skip the trip to the restaurant or the store. Order from the
            places you love in Maiduguri and a Foodbyte rider brings it to
            your door, live on the map all the way.
          </p>

          <div className="hero-rise hero-rise-delay-3 mt-9">
            <StoreBadges />
          </div>

          <dl className="hero-rise hero-rise-delay-3 mt-10 grid max-w-lg grid-cols-3 divide-x divide-ink/10 border-t border-ink/10 pt-6">
            {highlights.map((h) => (
              <div key={h.label} className="px-3 first:pl-0">
                <dt className="sr-only">{h.label}</dt>
                <dd className="display-type text-base font-bold min-[400px]:text-lg sm:text-2xl">{h.value}</dd>
                <dd className="mt-1 text-xs text-ink/55 sm:text-sm">{h.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="dot-grid relative mx-auto flex aspect-[4/4.3] max-w-[34rem] items-center justify-center overflow-hidden rounded-[2.5rem] bg-brand">
            <div aria-hidden="true" className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/25 blur-2xl" />
            <Image
              src="/mockup-3.png"
              alt="Foodbyte welcome screen showing a local meal"
              width={316}
              height={475}
              className="float-phone-left absolute left-[-4%] top-[18%] w-[40%] drop-shadow-[0_24px_28px_rgba(20,19,16,.25)]"
            />
            <Image
              src="/mockup-2.png"
              alt={`${site.name} app home screen showing restaurants and dishes in Maiduguri`}
              width={218}
              height={451}
              loading="eager"
              className="float-phone relative z-10 ml-[18%] w-[46%] drop-shadow-[0_32px_35px_rgba(20,19,16,.35)]"
            />
          </div>

          <div className="pop-in absolute -left-1 top-10 z-20 rounded-2xl bg-white px-4 py-3 shadow-xl sm:left-2 lg:-left-8">
            <p className="text-[.65rem] font-semibold uppercase tracking-wider text-ink/45">Average arrival</p>
            <p className="display-type mt-0.5 text-xl font-bold">28 mins</p>
          </div>

          <div className="pop-in pop-in-late absolute -right-1 bottom-10 z-20 flex items-center gap-3 rounded-2xl bg-ink p-3.5 pr-5 text-white shadow-2xl sm:right-2 lg:-right-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-ink">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </span>
            <div>
              <p className="text-xs text-white/55">Order status</p>
              <p className="text-sm font-bold sm:text-base">Rider is on the way</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
