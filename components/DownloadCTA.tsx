import Image from "next/image";
import StoreBadges from "./StoreBadges";

export default function DownloadCTA() {
  return (
    <section id="download" className="px-3 pb-20 sm:px-5 sm:pb-24 lg:pb-32">
      <div className="dot-grid relative mx-auto grid max-w-[88rem] items-center gap-6 overflow-hidden rounded-[2.5rem] bg-brand px-6 pt-12 sm:px-12 sm:pt-16 lg:grid-cols-[1fr_auto] lg:gap-10 lg:px-20 lg:pt-0">
        <div aria-hidden="true" className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/30 blur-3xl" />
        <div className="relative z-10 lg:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink/55">Foodbyte in your pocket</p>
          <h2 className="display-type mt-4 max-w-2xl text-4xl font-extrabold leading-[1.02] sm:text-6xl">
            Your next delivery is a tap away.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/65">
            Download free, order from the places you love and stay put. We&apos;ll
            bring it to you.
          </p>
          <div className="mt-8">
            <StoreBadges />
          </div>
        </div>
        <div className="relative h-[21rem] w-full max-w-[26rem] self-end justify-self-center sm:h-[26rem] lg:h-[30rem] lg:w-[26rem]">
          <Image
            src="/mockup-3.png"
            alt=""
            width={316}
            height={475}
            className="float-phone-left absolute bottom-[-3rem] left-0 w-44 drop-shadow-xl sm:w-56"
          />
          <Image
            src="/mockup-2.png"
            alt="Foodbyte app showing restaurants and dishes"
            width={218}
            height={451}
            className="float-phone absolute bottom-[-3rem] right-2 z-10 w-44 drop-shadow-2xl sm:w-56"
          />
        </div>
      </div>
    </section>
  );
}
