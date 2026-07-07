const points = [
  { t: "Local to Apopka", d: "We know Central Florida homes and the humidity problems that come with them." },
  { t: "Honest quotes", d: "If your ducts do not need cleaning, we tell you. No bait pricing, no scare tactics." },
  { t: "Same day when possible", d: "Call early and we do our best to clean your ducts today." },
  { t: "No mess left behind", d: "We protect your floors and clean up before we leave." },
  { t: "Homes and businesses", d: "From single-family homes to offices, retail, and clinics." },
  { t: "Straight answers", d: "Clear communication about what we find and what it costs." },
];

export default function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="text-center text-2xl font-bold text-slate-900">Why Choose Us</h2>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {points.map((p) => (
          <div key={p.t} className="rounded-lg border border-slate-200 p-5">
            <p className="text-base font-bold text-slate-900">{p.t}</p>
            <p className="mt-2 text-sm text-slate-600">{p.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
