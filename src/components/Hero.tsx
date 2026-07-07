import { site } from "@/config/site";
import QuoteForm from "./QuoteForm";

export default function Hero() {
  return (
    <section className="bg-slate-900">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-14 lg:grid-cols-2 lg:py-20">
        <div>
          <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Air Duct Cleaning in {site.city}, {site.regionShort}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-slate-300">
            Local, honest air duct and dryer vent cleaning for {site.city} homes and businesses.
            We remove dust, mold, and allergens so your home breathes cleaner. Same day service
            available.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={site.phoneHref}
              className="rounded-md bg-brand px-6 py-4 text-center text-lg font-bold text-white hover:bg-brand-dark"
            >
              Call {site.phone}
            </a>
            <a
              href="#quote"
              className="rounded-md border border-white/30 px-6 py-4 text-center text-lg font-bold text-white hover:bg-white/10"
            >
              Get a Free Quote
            </a>
          </div>
          <p className="mt-4 text-sm text-slate-400">
            Serving {site.city} and nearby areas &middot; {site.hours}
          </p>
        </div>
        <div id="quote">
          <QuoteForm heading="Get Your Free Quote" />
        </div>
      </div>
    </section>
  );
}
