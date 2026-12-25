import StoreBadges from "./StoreBadges";
import { site } from "@/lib/site";

/** "Order in the app" card on the pages that shared links open. */
export default function GetTheApp({ title, text }: { title: string; text: string }) {
  return (
    <div className="dot-grid relative overflow-hidden rounded-[2rem] bg-brand p-7 sm:p-8">
      <h2 className="display-type text-2xl font-extrabold sm:text-3xl">{title}</h2>
      <p className="mt-2 max-w-md leading-relaxed text-ink/70">{text}</p>
      <div className="mt-6">
        <StoreBadges />
      </div>
      <p className="mt-5 text-sm text-ink/65">
        Already have Foodbyte?{" "}
        <a
          href={site.appUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-ink underline decoration-2 underline-offset-4"
        >
          Open the app
        </a>
      </p>
    </div>
  );
}
