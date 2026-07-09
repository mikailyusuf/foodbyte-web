import Image from "next/image";
import StoreBadges from "./StoreBadges";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-brand/10"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand/10"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-2 lg:pt-20">
        <div>
          <p className="mb-4 inline-block rounded-full bg-brand/15 px-4 py-1.5 text-sm font-extrabold text-brand-deep">
            Now delivering in Maiduguri, Nigeria
          </p>
          <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Food &amp; anything else,{" "}
            <span className="text-brand">delivered fast</span>.
          </h1>
          <p className="mt-5 max-w-xl text-lg font-medium text-ink/70">
            Order meals from your favourite local vendors, send packages across
            the city, or schedule deliveries for your business — Foodbyte
            brings it to your door in as little as 20 minutes.
          </p>

          <div className="mt-8" id="download-hero">
            <StoreBadges />
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold text-ink/60">
            <li className="flex items-center gap-2">
              <CheckIcon /> Real-time order tracking
            </li>
            <li className="flex items-center gap-2">
              <CheckIcon /> Pay online or cash on delivery
            </li>
            <li className="flex items-center gap-2">
              <CheckIcon /> 24/7 customer support
            </li>
          </ul>
        </div>

        <div className="relative mx-auto flex items-end justify-center">
          <Image
            src="/mockup-3.png"
            alt="Foodbyte app welcome screen"
            width={316}
            height={475}
            className="absolute -left-4 bottom-6 hidden w-56 -rotate-6 opacity-90 drop-shadow-xl sm:block lg:-left-10"
          />
          <Image
            src="/mockup-2.png"
            alt={`${site.name} app home screen showing local restaurants and dishes in Maiduguri`}
            width={218}
            height={451}
            priority
            className="relative z-10 w-64 drop-shadow-2xl sm:ml-40"
          />
        </div>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5 text-brand"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}
