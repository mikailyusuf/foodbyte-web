import Image from "next/image";
import StoreBadges from "./StoreBadges";

export default function DownloadCTA() {
  return (
    <section id="download" className="px-4 pb-20 sm:px-8 sm:pb-24 lg:pb-32">
      <div className="route-grid relative mx-auto grid max-w-7xl items-center gap-4 overflow-hidden rounded-[2rem] bg-brand px-6 pt-10 sm:gap-8 sm:rounded-[2.5rem] sm:px-12 sm:pt-14 lg:grid-cols-[1fr_auto] lg:gap-10 lg:px-20 lg:py-0">
        <div className="relative z-10 py-4 lg:py-20">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-ink/55 sm:text-sm sm:tracking-[0.18em]">Foodbyte in your pocket</p>
          <h2 className="display-type mt-4 max-w-2xl text-[2.35rem] font-black leading-[1.02] text-ink min-[380px]:text-4xl sm:text-6xl">
            Your next delivery is a tap away.
          </h2>
          <p className="mt-5 max-w-xl text-base font-bold leading-relaxed text-ink/60 sm:text-lg">
            Download free, order in minutes and follow every delivery from pickup to your door.
          </p>
          <div className="mt-7 max-w-md">
            <StoreBadges />
          </div>
        </div>
        <div className="phone-stage relative h-[22rem] w-full max-w-[25rem] justify-self-center self-end min-[420px]:h-[24rem] sm:h-[28rem] sm:max-w-[32rem] lg:h-[30rem] lg:w-[27rem]">
          <Image
            src="/mockup-3.png"
            alt="Foodbyte app welcome screen"
            width={316}
            height={475}
            className="float-phone-left absolute bottom-[-2rem] left-[-1.5rem] z-0 w-44 drop-shadow-xl min-[420px]:left-[-.5rem] sm:left-0 sm:w-56"
          />
          <Image
            src="/mockup-2.png"
            alt="Foodbyte app restaurant and dishes screen"
            width={218}
            height={451}
            className="float-phone absolute bottom-[-2.5rem] left-[28%] z-20 w-44 drop-shadow-2xl sm:w-56 lg:left-[7.5rem]"
          />
          <Image
            src="/mockup-1.png"
            alt="Foodbyte app splash screen"
            width={315}
            height={475}
            className="float-phone-right absolute bottom-[-2rem] right-[-1.5rem] z-10 w-44 drop-shadow-xl min-[420px]:right-[-.5rem] sm:right-0 sm:w-56"
          />
        </div>
      </div>
    </section>
  );
}
