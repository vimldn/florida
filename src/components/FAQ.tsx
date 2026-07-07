import type { Faq } from "@/data/services";

// Plain accessible FAQ using native details/summary (no JS needed).
export default function FAQ({ faqs, heading = "Frequently Asked Questions" }: { faqs: Faq[]; heading?: string }) {
  if (!faqs.length) return null;
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h2 className="text-2xl font-bold text-slate-900">{heading}</h2>
      <div className="mt-6 space-y-3">
        {faqs.map((f, i) => (
          <details key={i} className="group rounded-lg border border-slate-200 bg-white p-4">
            <summary className="cursor-pointer list-none font-semibold text-slate-900 marker:hidden">
              <span className="flex items-center justify-between gap-4">
                {f.q}
                <span className="text-brand transition group-open:rotate-45" aria-hidden>+</span>
              </span>
            </summary>
            <p className="mt-3 text-slate-600">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
