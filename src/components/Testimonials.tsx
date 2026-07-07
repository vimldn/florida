import { site } from "@/config/site";

// -------------------------------------------------------------
// PLACEHOLDER TESTIMONIALS - clearly marked as samples.
// No Review or AggregateRating schema is emitted for these, so
// no fake ratings appear in search. Replace `samples` with real,
// verifiable customer reviews (with permission) before launch,
// then you may add Review schema if the reviews are genuine.
// -------------------------------------------------------------
const samples = [
  { name: "Sample Review", area: "Apopka", text: "Placeholder testimonial. Replace with a real, verifiable customer review before launch." },
  { name: "Sample Review", area: "Ocoee", text: "Placeholder testimonial. Replace with a real, verifiable customer review before launch." },
  { name: "Sample Review", area: "Winter Garden", text: "Placeholder testimonial. Replace with a real, verifiable customer review before launch." },
];

export default function Testimonials() {
  return (
    <section className="bg-slate-50 py-14">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-2xl font-bold text-slate-900">What Customers Say</h2>
        <p className="mt-2 text-center text-sm text-slate-500">
          Sample placeholders shown below. Real reviews will appear here.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {samples.map((t, i) => (
            <figure key={i} className="rounded-lg border border-dashed border-slate-300 bg-white p-5">
              <blockquote className="text-sm text-slate-600">&ldquo;{t.text}&rdquo;</blockquote>
              <figcaption className="mt-3 text-sm font-semibold text-slate-800">
                {t.name} <span className="font-normal text-slate-400">&middot; {t.area}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-slate-600">
          Want to be our next happy customer? Call {" "}
          <a href={site.phoneHref} className="font-semibold text-brand">{site.phone}</a>.
        </p>
      </div>
    </section>
  );
}
