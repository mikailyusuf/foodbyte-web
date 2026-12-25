import Phone from "./Phone";
import StoreBadges from "./StoreBadges";
import OrderStatus from "./OrderStatus";
import RotatingWord from "./RotatingWord";

// Food and grocery lines take turns: the restaurants and the stores.
const lines: [string, string][] = [
  ["Craving", "jollof?"],
  ["Need", "groceries?"],
  ["Craving", "suya?"],
  ["Out of", "milk?"],
  ["Craving", "shawarma?"],
  ["Need", "fresh veg?"],
  ["Craving", "kilishi?"],
  ["Out of", "rice?"],
];

export default function Hero() {
  return (
    <section className="relative -mt-[4.75rem] overflow-hidden bg-ink pt-[4.75rem] text-white">
      {/* Backdrop: a dotted grid fading out, and slow-drifting warm glows. */}
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="blob blob-a pointer-events-none absolute -left-40 top-24 h-[28rem] w-[28rem] rounded-full bg-brand/25 blur-[120px]" />
      <div aria-hidden="true" className="blob blob-b pointer-events-none absolute -right-40 top-60 h-[30rem] w-[30rem] rounded-full bg-[#ff6a00]/20 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 pt-14 text-center sm:px-8 sm:pt-16">
        <p className="hero-rise inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/5 py-1.5 pl-2.5 pr-4 text-xs font-medium text-white/75 backdrop-blur sm:text-sm">
          <span className="status-signal h-2 w-2 rounded-full bg-brand" />
          Now delivering across Maiduguri
        </p>

        <h1 className="display-type hero-rise hero-rise-delay-1 mt-7 font-extrabold">
          <span className="sr-only">Craving jollof? Need groceries? Stay put. We&apos;ll bring it.</span>
          <span aria-hidden="true" className="block text-[3.4rem] leading-[0.95] min-[420px]:text-7xl sm:text-8xl lg:text-[6.6rem] xl:text-[7.4rem]">
            <RotatingWord
              words={lines.map(([lead, item]) => (
                // Two lines on phones, one line from small tablets up.
                <span key={item} className="flex flex-col items-center sm:block">
                  <span>{lead} </span>
                  <span className="text-brand">{item}</span>
                </span>
              ))}
            />
          </span>
          <span aria-hidden="true" className="mt-4 block text-[1.9rem] leading-none text-white/85 min-[420px]:text-4xl sm:text-5xl">
            Stay put. We&apos;ll bring it.
          </span>
        </h1>

        <div className="hero-rise hero-rise-delay-2 mt-9 flex justify-center">
          <StoreBadges tone="light" />
        </div>
      </div>

      {/* Three phones rise in and fan out, with live cards floating around them. */}
      <div className="relative mx-auto mt-12 h-[25rem] max-w-5xl sm:h-[32rem] lg:h-[34rem]">
        <div aria-hidden="true" className="halo pointer-events-none absolute left-1/2 top-10 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full sm:h-[34rem] sm:w-[34rem]" />

        <div className="phone-in phone-in-left absolute bottom-[-9rem] left-1/2 w-[38%] max-w-[15rem] sm:bottom-[-11rem]" style={{ transform: "translateX(-118%) translateY(-6%) rotate(-11deg)" }}>
          <Phone src="/app/vendor.webp" alt="A restaurant's page and menu in the Foodbyte app" className="float-y float-delay" />
        </div>
        <div className="phone-in phone-in-right absolute bottom-[-9rem] left-1/2 w-[38%] max-w-[15rem] sm:bottom-[-11rem]" style={{ transform: "translateX(18%) translateY(-6%) rotate(11deg)" }}>
          <Phone src="/app/dish.webp" alt="A dish in the Foodbyte app, with Add to cart and Order now" className="float-y" />
        </div>
        <div className="phone-in phone-in-center absolute bottom-[-6rem] left-1/2 z-10 w-[46%] max-w-[17.5rem] sm:bottom-[-7rem]" style={{ transform: "translateX(-50%)" }}>
          <Phone src="/app/home.webp" alt="The Foodbyte app home screen: nearby restaurants and grocery stores in Maiduguri" eager className="float-y float-delay-2" />
        </div>

        <div className="pop-in absolute left-1 top-2 z-20 sm:left-6 sm:top-16 lg:left-0">
          <OrderStatus tone="light" />
        </div>

        <div className="pop-in pop-in-late absolute right-1 top-28 z-20 hidden items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-ink shadow-2xl sm:flex lg:right-0 lg:top-24">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="10" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </span>
          <div className="text-left">
            <p className="text-sm font-bold">Paid in the app</p>
            <p className="text-xs text-ink/55">Secure checkout</p>
          </div>
        </div>

        <div className="pop-in pop-in-later absolute bottom-24 right-2 z-20 hidden rounded-full bg-brand px-5 py-3 text-sm font-bold text-ink shadow-2xl md:block lg:-right-4">
          Restaurants · Groceries · Parcels
        </div>
      </div>
    </section>
  );
}
