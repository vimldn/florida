import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: `About ${site.businessName}`,
  description: `Learn about ${site.businessName}, your local air duct and dryer vent cleaning team serving ${site.city}, ${site.regionShort} and nearby areas.`,
  alternates: { canonical: "/about/" },
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about/" },
];

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs crumbs={crumbs} />
      <section className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          About {site.businessName}
        </h1>
        <div className="mt-6 space-y-4 text-slate-600">
          <p>
            {site.businessName} is a local air duct and dryer vent cleaning service for {site.city}
            {" "}and the surrounding communities in {site.county}, {site.regionShort}. We focus on one
            thing: getting the dust, allergens, and mold out of your ductwork so your home breathes
            cleaner.
          </p>
          <p>
            Central Florida is hard on ductwork. The heat, the humidity, and the near-constant AC use
            mean ducts here collect buildup faster than in most parts of the country. We understand
            these local conditions because we work in them every day, from homes near Lake Apopka to
            businesses along the US-441 corridor.
          </p>
          <p>
            Our approach is simple and honest. We give you a real quote for your specific home. If
            your ducts do not need cleaning, we tell you. No bait pricing, no scare tactics, no
            upsells you did not ask for. That honesty is how we earn repeat customers and referrals.
          </p>
          <p>
            Ready to get started? {" "}
            <Link href="/contact/" className="font-semibold text-brand underline">
              Contact us
            </Link>{" "}
            or call {" "}
            <a href={site.phoneHref} className="font-semibold text-brand underline">{site.phone}</a>
            {" "}for a free quote.
          </p>
        </div>
      </section>
      <CTASection />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
