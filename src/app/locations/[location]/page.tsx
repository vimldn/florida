import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuoteForm from "@/components/QuoteForm";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { faqSchema, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/config/site";
import { services } from "@/data/services";
import { getLocation, locationSlugs, locations } from "@/data/locations";

export function generateStaticParams() {
  return locationSlugs.map((location) => ({ location }));
}

type Params = { params: Promise<{ location: string }> };

export async function generateMetadata({ params: paramsPromise }: Params): Promise<Metadata> {
  const params = await paramsPromise;
  const l = getLocation(params.location);
  if (!l) return {};
  return {
    title: l.metaTitle,
    description: l.metaDescription,
    alternates: { canonical: `/locations/${l.slug}/` },
  };
}

export default async function LocationPage({ params: paramsPromise }: Params) {
  const params = await paramsPromise;
  const location = getLocation(params.location);
  if (!location) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations/" },
    { name: location.name, path: `/locations/${location.slug}/` },
  ];

  const otherAreas = locations.filter((l) => l.slug !== location.slug);

  return (
    <>
      <Breadcrumbs crumbs={crumbs} />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-10 lg:grid-cols-3">
        <article className="lg:col-span-2">
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">{location.h1}</h1>

          <div className="mt-5 space-y-4 text-lg text-slate-600">
            {location.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* Unique local angle */}
          <section className="mt-8">
            <h2 className="text-2xl font-bold text-slate-900">{location.localAngle.h2}</h2>
            <div className="mt-3 space-y-3 text-slate-600">
              {location.localAngle.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>

          {/* Services available in this area (links to 5+ service pages) */}
          <section className="mt-8">
            <h2 className="text-2xl font-bold text-slate-900">
              Air Duct Services in {location.name}
            </h2>
            <p className="mt-3 text-slate-600">
              Every service we offer is available in {location.name}:
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}/`}
                    className="block rounded-md border border-slate-200 px-4 py-3 font-semibold text-brand hover:border-brand hover:bg-slate-50"
                  >
                    {s.name} in {location.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Neighboring areas */}
          <section className="mt-8 rounded-lg border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-bold text-slate-900">Nearby Areas We Cover</h2>
            <p className="mt-2 text-slate-600">
              Close to {location.name}, we also serve {location.neighbors.join(", ")}. See our other
              service areas:
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {otherAreas.map((l) => (
                <li key={l.slug}>
                  <Link
                    href={`/locations/${l.slug}/`}
                    className="inline-block rounded-full border border-slate-300 px-3 py-1 text-sm font-medium text-slate-700 hover:border-brand hover:text-brand"
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-8 rounded-lg bg-slate-900 p-6 text-center">
            <p className="text-xl font-bold text-white">
              Air Duct Cleaning in {location.name}?
            </p>
            <a
              href={site.phoneHref}
              className="mt-4 inline-block rounded-md bg-brand px-8 py-4 text-lg font-extrabold text-white hover:bg-brand-dark"
            >
              Call {site.phone}
            </a>
          </div>
        </article>

        <aside className="lg:col-span-1">
          <div className="lg:sticky lg:top-24">
            <QuoteForm defaultLocation={location.name} heading={`Free Quote in ${location.name}`} />
          </div>
        </aside>
      </div>

      <FAQ faqs={location.faqs} />
      <CTASection title={`Book Air Duct Cleaning in ${location.name}`} />

      <JsonLd data={[faqSchema(location.faqs), breadcrumbSchema(crumbs)]} />
    </>
  );
}
