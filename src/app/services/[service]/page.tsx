import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuoteForm from "@/components/QuoteForm";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { serviceSchema, faqSchema, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/config/site";
import { services, getService, serviceSlugs } from "@/data/services";
import { locations, primaryLocation } from "@/data/locations";

export function generateStaticParams() {
  return serviceSlugs.map((service) => ({ service }));
}

type Params = { params: Promise<{ service: string }> };

export async function generateMetadata({ params: paramsPromise }: Params): Promise<Metadata> {
  const params = await paramsPromise;
  const s = getService(params.service);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: `/services/${s.slug}/` },
  };
}

export default async function ServicePage({ params: paramsPromise }: Params) {
  const params = await paramsPromise;
  const service = getService(params.service);
  if (!service) notFound();

  const related = service.related
    .map((slug) => services.find((s) => s.slug === slug))
    .filter(Boolean) as typeof services;

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services/" },
    { name: service.name, path: `/services/${service.slug}/` },
  ];

  return (
    <>
      <Breadcrumbs crumbs={crumbs} />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-10 lg:grid-cols-3">
        {/* Main content */}
        <article className="lg:col-span-2">
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">{service.h1}</h1>

          <div className="mt-5 space-y-4 text-lg text-slate-600">
            {service.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {service.sections.map((sec) => (
            <section key={sec.h2} className="mt-8">
              <h2 className="text-2xl font-bold text-slate-900">{sec.h2}</h2>
              <div className="mt-3 space-y-3 text-slate-600">
                {sec.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>
          ))}

          {/* Internal links: related services */}
          <section className="mt-10 rounded-lg border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-bold text-slate-900">Related Services</h2>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/services/${r.slug}/`} className="font-semibold text-brand hover:underline">
                    {r.name} in {site.city}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services/" className="font-semibold text-brand hover:underline">
                  View all services
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="font-semibold text-brand hover:underline">
                  Contact us for a quote
                </Link>
              </li>
            </ul>
          </section>

          {/* Internal links: locations */}
          <section className="mt-6 rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-900">
              {service.name} Across {site.county}
            </h2>
            <p className="mt-2 text-slate-600">
              We provide {service.name.toLowerCase()} in {" "}
              <Link href={`/locations/${primaryLocation.slug}/`} className="font-semibold text-brand hover:underline">
                {primaryLocation.name}
              </Link>{" "}
              and nearby areas including:
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {locations
                .filter((l) => !l.isPrimary)
                .map((l) => (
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

          {/* Call now CTA at end of content */}
          <div className="mt-8 rounded-lg bg-slate-900 p-6 text-center">
            <p className="text-xl font-bold text-white">
              Need {service.name.toLowerCase()} in {site.city}?
            </p>
            <a
              href={site.phoneHref}
              className="mt-4 inline-block rounded-md bg-brand px-8 py-4 text-lg font-extrabold text-white hover:bg-brand-dark"
            >
              Call {site.phone}
            </a>
          </div>
        </article>

        {/* Sidebar form */}
        <aside className="lg:col-span-1">
          <div className="lg:sticky lg:top-24">
            <QuoteForm defaultService={service.name} heading="Get a Free Quote" />
          </div>
        </aside>
      </div>

      <FAQ faqs={service.faqs} />
      <CTASection title={`Book ${service.name} in ${site.city} Today`} />

      <JsonLd
        data={[serviceSchema(service), faqSchema(service.faqs), breadcrumbSchema(crumbs)]}
      />
    </>
  );
}
