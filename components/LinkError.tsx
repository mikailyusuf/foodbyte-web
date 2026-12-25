"use client";

import { useEffect } from "react";
import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";

/** The API couldn't be reached: offer a retry instead of "not available". */
export default function LinkError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <Header />
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center px-5 py-24 text-center sm:py-32">
      <h1 className="display-type text-4xl font-extrabold leading-tight sm:text-5xl">We couldn&apos;t load this page</h1>
      <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink/60">Something went wrong on our side. Please try again in a moment.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => retry()} className="rounded-full bg-ink px-6 py-3 font-semibold text-white hover:bg-black">
          Try again
        </button>
        <Link href="/" className="rounded-full bg-white px-6 py-3 font-semibold ring-1 ring-ink/10 hover:bg-cream">
          Go to the home page
        </Link>
      </div>
    </main>
      <Footer />
    </>
  );
}
