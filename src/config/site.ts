// =============================================================
// SITE CONFIG - single source of truth for NAP + business data
// Rank-and-rent lead-gen site. Replace placeholder values below
// with the renting operator's real details before launch.
// =============================================================

export const site = {
  businessName: "Apopka Air Duct Cleaning Pros",
  shortName: "Apopka Air Duct Pros",

  // TODO: REPLACE with a real tracking/forwarding number before launch.
  // 555 numbers are reserved/fictional placeholders on purpose.
  phone: "(407) 555-0136",
  phoneHref: "tel:+14075550136",

  // TODO: REPLACE with the real lead-delivery inbox before launch.
  email: "quotes@apopkaairductpros.com",

  // Production domain (used for canonical + sitemap + schema).
  url: "https://apopkaairductpros.com",

  city: "Apopka",
  region: "Florida",
  regionShort: "FL",
  county: "Orange County",

  // Optional physical address. Leave blank for a service-area business.
  // If you add a street address, it will be emitted in LocalBusiness schema.
  address: {
    street: "", // e.g. "123 W Main St"
    city: "Apopka",
    region: "FL",
    postalCode: "", // e.g. "32703"
  },

  // Rough centroid of Apopka, FL (used for geo in schema).
  geo: { lat: 28.6934, lng: -81.5322 },

  hours: "Open 7 days a week, 7am to 8pm",
  priceRange: "$$",

  // Social profiles for sameAs (optional). Leave empty if none.
  sameAs: [] as string[],
};

export type Site = typeof site;
