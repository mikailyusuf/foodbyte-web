import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import StoreBadges from "./StoreBadges";
import TrackView from "./TrackView";

/** Shown when a shared link points at something that's gone, or a page that doesn't exist. */
export default function LinkNotAvailable({ title, text }: { title: string; text: string }) {
  return (
    <>
      <TrackView event="link_not_available" />
      <Header />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center px-5 py-24 text-center sm:py-32">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-soft text-brand-deep">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5M8.5 8.5l5 5M13.5 8.5l-5 5" />
          </svg>
        </span>
        <h1 className="display-type mt-8 text-4xl font-extrabold leading-tight sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink/60">{text}</p>
        <div className="mt-9 flex justify-center">
          <StoreBadges />
        </div>
        <Link href="/" className="mt-8 font-semibold underline decoration-brand decoration-2 underline-offset-4">
          Go to the home page
        </Link>
      </main>
      <Footer />
    </>
  );
}
