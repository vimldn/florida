import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import LocationCard from "@/components/LocationCard";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/config/site";
import { locations } from "@/data/locations";

export const metadata: Metadata = {
  title: `Areas We Serve | Air Duct Cleaning Near ${site.city}, ${site.regionShort}`,
  description: `Air duct and dryer vent cleaning in ${site.city} and nearby areas across Central Florida. See the areas we serve and call for a quote.`,
  alternates: { canonical: "/locations/" },
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Locations", path: "/locations/" },
];

export default function LocationsPage() {
  return (
    <>
      <Breadcrumbs crumbs={crumbs} />
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Areas We Serve Around {site.city}
        </h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          We provide air duct cleaning, dryer vent cleaning, and duct sanitizing across {site.city}
          {" "}and nearby areas in {site.county} and beyond. Find your area below or call {site.phone}
          {" "}for a quote.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((l) => (
            <LocationCard key={l.slug} location={l} />
          ))}
        </div>
      </section>
      <CTASection />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
