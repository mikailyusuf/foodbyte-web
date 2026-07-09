import Image from "next/image";
import StoreBadges from "./StoreBadges";

export default function DownloadCTA() {
  return (
    <section id="download" className="bg-brand">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_auto]">
        <div>
          <h2 className="max-w-xl text-3xl font-black tracking-tight text-white sm:text-4xl">
            Hungry? Need something delivered? Get the Foodbyte app.
          </h2>
          <p className="mt-3 max-w-xl text-lg font-semibold text-white/85">
            Free to download on iPhone and Android. Order in minutes, track
            every delivery live.
          </p>
          <div className="mt-7">
            <StoreBadges />
          </div>
        </div>
        <Image
          src="/mockup-1.png"
          alt="Foodbyte app splash screen on a phone"
          width={315}
          height={475}
          className="mx-auto hidden w-56 lg:block"
        />
      </div>
    </section>
  );
}
