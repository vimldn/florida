const steps = [
  { n: "1", t: "Call", d: "Call us or request a quote online. Tell us about your home." },
  { n: "2", t: "Quote", d: "We give you an honest quote with no pressure and no bait pricing." },
  { n: "3", t: "Schedule", d: "Pick a time that works, including same day when slots are open." },
  { n: "4", t: "Complete", d: "We clean, protect your floors, and clean up before we leave." },
];

export default function Process() {
  return (
    <section className="bg-slate-50 py-14">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-2xl font-bold text-slate-900">How It Works</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="rounded-lg bg-white p-6 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand text-lg font-bold text-white">
                {s.n}
              </div>
              <p className="mt-4 text-lg font-bold text-slate-900">{s.t}</p>
              <p className="mt-2 text-sm text-slate-600">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
