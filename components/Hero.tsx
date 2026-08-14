import Image from "next/image";
import StoreBadges from "./StoreBadges";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-ink text-white">
      <div className="mx-auto grid min-h-[calc(100svh-4.5rem)] max-w-[90rem] lg:grid-cols-[1.03fr_.97fr]">
        <div className="flex items-center px-5 py-12 sm:px-8 sm:py-16 lg:px-16 xl:px-24">
          <div className="max-w-2xl">
            <p className="hero-rise mb-5 flex items-center gap-3 text-[.68rem] font-black uppercase tracking-[0.16em] text-white/65 min-[380px]:text-xs sm:mb-6 sm:text-sm sm:tracking-[0.18em]">
              <span className="status-signal h-2.5 w-2.5 rounded-full bg-brand" />
              Maiduguri&apos;s everyday delivery app
            </p>
            <h1 className="display-type hero-rise hero-rise-delay-1 text-[2.8rem] font-black leading-[.94] min-[380px]:text-[3.15rem] sm:text-7xl lg:text-[5.35rem]">
              Your city,<br />
              <span className="text-brand">delivered.</span>
            </h1>
            <p className="hero-rise hero-rise-delay-2 mt-6 max-w-xl text-base font-semibold leading-relaxed text-white/68 sm:mt-7 sm:text-xl">
              Hot meals, everyday essentials and packages—picked up, tracked
              live and delivered across Maiduguri.
            </p>

            <div className="hero-rise hero-rise-delay-3 mt-8 max-w-md sm:mt-9" id="download-hero">
              <StoreBadges light />
            </div>

            <div className="hero-rise hero-rise-delay-3 mt-8 flex flex-col gap-3 border-t border-white/12 pt-6 text-xs font-bold text-white/55 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:gap-x-6 sm:mt-10 sm:text-sm">
              <span className="flex items-center gap-2"><CheckIcon /> 20–45 min food delivery</span>
              <span className="flex items-center gap-2"><CheckIcon /> Live rider tracking</span>
            </div>
          </div>
        </div>

        <div className="phone-stage route-grid relative flex min-h-[32rem] items-center justify-center overflow-hidden bg-brand px-4 py-10 min-[420px]:min-h-[36rem] sm:min-h-[39rem] sm:px-5 sm:py-14 lg:min-h-full">
          <div className="absolute left-[8%] top-[12%] h-4 w-4 rounded-full bg-ink ring-8 ring-ink/10" />
          <div className="absolute bottom-[14%] right-[9%] h-4 w-4 rounded-full bg-white ring-8 ring-white/25" />
          <svg className="absolute inset-0 h-full w-full opacity-45" viewBox="0 0 700 760" fill="none" aria-hidden="true">
            <path className="route-line" d="M62 103C243 92 129 242 313 264s91 182 259 194c89 7 58 157 68 198" stroke="#141310" strokeWidth="3" strokeDasharray="10 12" />
          </svg>

          <div className="pop-in absolute left-4 top-6 z-30 rounded-xl bg-white px-3 py-2.5 text-ink shadow-xl sm:left-12 sm:top-20 sm:rounded-2xl sm:px-4 sm:py-3">
            <p className="text-[.55rem] font-black uppercase tracking-wider text-ink/45 sm:text-[.65rem]">Average arrival</p>
            <p className="mt-0.5 text-base font-black sm:text-xl">28 mins</p>
          </div>

          <Image
            src="/mockup-3.png"
            alt="Foodbyte welcome screen showing a local meal"
            width={316}
            height={475}
            className="float-phone-left absolute left-[-13%] z-0 block w-[11rem] drop-shadow-[0_24px_28px_rgba(20,19,16,.22)] min-[420px]:left-[-6%] min-[420px]:w-[12rem] sm:left-[4%] sm:w-[13.5rem] xl:left-[8%] xl:w-[15rem]"
          />

          <Image
            src="/mockup-2.png"
            alt={`${site.name} app home screen showing local restaurants and dishes in Maiduguri`}
            width={218}
            height={451}
            priority
            className="float-phone relative z-20 w-[13.5rem] drop-shadow-[0_32px_35px_rgba(20,19,16,.35)] min-[380px]:w-[14.5rem] sm:w-[17rem] xl:w-[18rem]"
          />

          <Image
            src="/mockup-1.png"
            alt="Foodbyte app splash screen"
            width={315}
            height={475}
            className="float-phone-right absolute right-[-13%] z-10 block w-[10.5rem] drop-shadow-[0_24px_28px_rgba(20,19,16,.22)] min-[420px]:right-[-5%] min-[420px]:w-[11.5rem] sm:right-[1%] sm:w-[12.5rem] xl:right-[7%] xl:w-[14.5rem]"
          />

          <div className="pop-in absolute bottom-6 right-3 z-30 w-44 rounded-xl bg-ink p-3 text-white shadow-2xl sm:bottom-20 sm:right-12 sm:w-56 sm:rounded-2xl sm:p-4">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span className="status-signal flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-base text-ink sm:h-10 sm:w-10 sm:text-lg">✓</span>
              <div>
                <p className="text-[.65rem] font-bold text-white/50 sm:text-xs">Order status</p>
                <p className="text-sm font-black sm:text-base">Rider is on the way</p>
              </div>
            </div>
          </div>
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
      className="h-4 w-4 text-brand"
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
