import { faqs } from "@/lib/site";

export default function FAQ() {
  return (
    <section id="faq" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <p className="text-center text-sm font-black uppercase tracking-[0.18em] text-brand-deep">
          FAQ
        </p>
        <h2 className="display-type mt-4 text-center text-4xl font-black sm:text-6xl">
          Good questions.<br />Straight answers.
        </h2>
        <div className="mt-10 space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-ink/8 bg-cream px-6 py-5 open:pb-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-extrabold [&::-webkit-details-marker]:hidden">
                {faq.question}
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-brand-deep transition-transform group-open:rotate-45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p className="mt-3 font-medium leading-relaxed text-ink/70">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
