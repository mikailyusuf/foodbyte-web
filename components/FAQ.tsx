import { faqs, mailtoLink, site } from "@/lib/site";
import Reveal from "./Reveal";

export default function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:pb-32">
      <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-deep">FAQ</p>
          <h2 className="display-type mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
            Good questions. Straight answers.
          </h2>
          <p className="mt-5 max-w-sm leading-relaxed text-ink/60">
            Can&apos;t find what you need? Write to{" "}
            <a href={mailtoLink("Question for Foodbyte")} className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4">
              {site.email}
            </a>
            .
          </p>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <Reveal key={faq.question} delay={i * 70}>
            <details className="group rounded-3xl bg-white px-6 py-5 ring-1 ring-ink/8 open:pb-6 sm:px-7">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold sm:text-lg [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream transition group-open:rotate-45 group-open:bg-brand">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p className="mt-3 pr-10 leading-relaxed text-ink/65">{faq.answer}</p>
            </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
