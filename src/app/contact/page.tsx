import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuoteForm from "@/components/QuoteForm";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/config/site";
import { locations } from "@/data/locations";

export const metadata: Metadata = {
  title: `Contact ${site.businessName} | Air Duct Cleaning in ${site.city}`,
  description: `Contact ${site.businessName} for a free air duct cleaning quote in ${site.city}, ${site.regionShort}. Call ${site.phone} or request a quote online.`,
  alternates: { canonical: "/contact/" },
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact/" },
];

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs crumbs={crumbs} />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-10 lg:grid-cols-2">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Contact {site.businessName}
          </h1>
          <p className="mt-4 text-slate-600">
            Call us for the fastest response, or send a quote request and we will call you back.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">Phone</p>
              <a href={site.phoneHref} className="text-2xl font-extrabold text-brand">
                {site.phone}
              </a>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">Hours</p>
              <p className="text-slate-700">{site.hours}</p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                Areas Served
              </p>
              <p className="text-slate-700">
                {locations.map((l) => l.name).join(", ")} and nearby areas across {site.county},
                {" "}{site.regionShort}.
              </p>
            </div>
          </div>
        </div>

        <div>
          <QuoteForm heading="Request a Free Quote" />
        </div>
      </div>
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
