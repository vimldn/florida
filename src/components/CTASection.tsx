import { site } from "@/config/site";

export default function CTASection({ title, subtitle }: { title?: string; subtitle?: string }) {
  return (
    <section className="bg-brand">
      <div className="mx-auto max-w-4xl px-4 py-14 text-center">
        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
          {title || `Ready to Breathe Cleaner Air in ${site.city}?`}
        </h2>
        <p className="mt-3 text-white/90">
          {subtitle || "Call now for an honest quote. Serving " + site.city + " and nearby areas, 7 days a week."}
        </p>
        <a
          href={site.phoneHref}
          className="mt-6 inline-block rounded-md bg-white px-8 py-4 text-lg font-extrabold text-brand hover:bg-slate-100"
        >
          Call {site.phone}
        </a>
      </div>
    </section>
  );
}
