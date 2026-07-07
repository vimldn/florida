import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ServiceCard from "@/components/ServiceCard";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/config/site";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: `Air Duct Cleaning Services in ${site.city}, ${site.regionShort}`,
  description: `All air duct and dryer vent cleaning services we offer in ${site.city}, ${site.regionShort}. Cleaning, sanitizing, repair, commercial, emergency, and same day service.`,
  alternates: { canonical: "/services/" },
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services/" },
];

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs crumbs={crumbs} />
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Air Duct Cleaning Services in {site.city}
        </h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          From standard air duct cleaning to dryer vent cleaning, sanitizing, repair, and commercial
          work, here is everything we handle for {site.city} homes and businesses. Not sure what you
          need? Start with a free inspection and quote.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>
      <CTASection />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
