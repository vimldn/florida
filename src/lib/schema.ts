// =============================================================
// SCHEMA (JSON-LD) GENERATORS
// - HVACBusiness (a valid LocalBusiness subtype) for the site.
// - Address is only emitted if a street address is configured,
//   so we never publish a fabricated NAP.
// - No Review / AggregateRating schema is generated anywhere,
//   because testimonials on this site are clearly marked samples.
// =============================================================

import { site } from "@/config/site";
import { locations } from "@/data/locations";
import type { Service } from "@/data/services";
import type { Faq } from "@/data/services";

const BUSINESS_ID = `${site.url}/#business`;

function postalAddress() {
  const a = site.address;
  if (!a.street) return undefined; // service-area business, no street address
  return {
    "@type": "PostalAddress",
    streetAddress: a.street,
    addressLocality: a.city,
    addressRegion: a.region,
    postalCode: a.postalCode,
    addressCountry: "US",
  };
}

export function businessSchema() {
  const address = postalAddress();
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": BUSINESS_ID,
    name: site.businessName,
    url: site.url,
    logo: `${site.url}/logo-mark.png`,
    image: `${site.url}/logo-full.png`,
    telephone: site.phone,
    email: site.email,
    priceRange: site.priceRange,
    ...(address ? { address } : {}),
    areaServed: locations.map((l) => ({
      "@type": "City",
      name: `${l.name}, ${site.regionShort}`,
    })),
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
    knowsAbout: [
      "Air duct cleaning",
      "Dryer vent cleaning",
      "HVAC duct sanitizing",
      "Air duct repair",
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.businessName,
    publisher: { "@id": BUSINESS_ID },
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.name} in ${site.city}`,
    description: service.metaDescription,
    serviceType: service.name,
    provider: { "@id": BUSINESS_ID },
    areaServed: locations.map((l) => ({
      "@type": "City",
      name: `${l.name}, ${site.regionShort}`,
    })),
    url: `${site.url}/services/${service.slug}/`,
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${site.url}${c.path}`,
    })),
  };
}
