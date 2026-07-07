// =============================================================
// LOCATIONS DATA
// Each location renders a static page at /locations/[slug].
// Every entry has genuinely unique local wording (real
// neighborhoods, landmarks, and climate angles) to avoid the
// thin/duplicate doorway-page pattern Google penalizes.
// =============================================================

import type { Faq } from "./services";

export type Location = {
  slug: string;
  name: string; // "Apopka"
  h1: string; // "Air Duct Cleaning in Apopka"
  isPrimary: boolean;
  metaTitle: string;
  metaDescription: string;
  neighbors: string[]; // plain names of neighboring areas
  intro: string[]; // unique local intro
  localAngle: { h2: string; body: string[] }; // unique local detail block
  faqs: Faq[];
};

export const locations: Location[] = [
  {
    slug: "apopka",
    name: "Apopka",
    h1: "Air Duct Cleaning in Apopka",
    isPrimary: true,
    metaTitle: "Air Duct Cleaning in Apopka, FL | Apopka Air Duct Cleaning Pros",
    metaDescription:
      "Local air duct and dryer vent cleaning in Apopka, FL. Removing dust, mold, and allergens from homes near Lake Apopka and Wekiva. Call for a quote.",
    neighbors: ["Zellwood", "Plymouth", "Lockhart", "Ocoee", "Altamonte Springs"],
    intro: [
      "Apopka sits in the warm, humid heart of Orange County, and that climate is hard on ductwork. When the AC runs almost every day of the year, moisture and dust collect inside your ducts and get pushed back into your rooms. We are the local air duct cleaning team for Apopka, from the neighborhoods near Lake Apopka to the growing subdivisions off US-441 and Rock Springs Road.",
      "Whether you are near Wekiwa Springs, out in Zellwood, or in one of the newer communities toward Kelly Park, we clean residential and light commercial ducts across the whole city. Call for an honest quote.",
    ],
    localAngle: {
      h2: "Why Apopka homes get dirty ducts faster",
      body: [
        "Apopka is known as the Indoor Foliage Capital of the World, and all that greenery means pollen. Combine local pollen with Central Florida humidity and near-constant AC use, and ducts here collect buildup faster than in drier parts of the country.",
        "Homes near Lake Apopka and the Wekiva River area deal with extra humidity, which is exactly the condition mold and mildew need to take hold inside ductwork. If your Apopka home smells musty when the AC starts, the ducts are the first place to check.",
      ],
    },
    faqs: [
      {
        q: "Do you cover all of Apopka?",
        a: "Yes, from the Lake Apopka side to the US-441 corridor, Rock Springs, Kelly Park, and the newer communities on the north side of the city.",
      },
      {
        q: "How quickly can you reach my Apopka home?",
        a: "Apopka is our home base, so we often have same day or next day availability. Call early in the day for the best chance at same day service.",
      },
    ],
  },
  {
    slug: "ocoee",
    name: "Ocoee",
    h1: "Air Duct Cleaning in Ocoee",
    isPrimary: false,
    metaTitle: "Air Duct Cleaning in Ocoee, FL | Apopka Air Duct Cleaning Pros",
    metaDescription:
      "Air duct and dryer vent cleaning in Ocoee, FL. Serving homes near the West Orange Trail and Health Central. Removing dust, mold, and allergens. Call for a quote.",
    neighbors: ["Apopka", "Winter Garden", "Windermere", "Gotha"],
    intro: [
      "Just south of Apopka, Ocoee has grown fast, and a lot of that growth means newer homes where construction dust still sits in the ductwork, plus established neighborhoods where the ducts have not been touched in years. We clean air ducts and dryer vents throughout Ocoee, from the areas near the West Orange Trail to the communities off Clarke Road and Silver Star Road.",
      "The same Central Florida humidity that affects Apopka hits Ocoee homes too. Call for an honest quote on your ductwork.",
    ],
    localAngle: {
      h2: "Air duct cleaning across Ocoee",
      body: [
        "Ocoee's mix of newer subdivisions near Health Central and older homes closer to downtown means we see two common problems: fresh construction dust in newer builds and years of accumulated buildup in established houses.",
        "Homes near the lakes and along the West Orange Trail deal with the same humidity as the rest of west Orange County, so mold and mildew inside ducts is a recurring issue we treat.",
      ],
    },
    faqs: [
      {
        q: "Do you serve new construction in Ocoee?",
        a: "Yes. New builds often have drywall dust and debris left in the ducts from construction. A post-construction cleaning is one of our most common Ocoee jobs.",
      },
    ],
  },
  {
    slug: "winter-garden",
    name: "Winter Garden",
    h1: "Air Duct Cleaning in Winter Garden",
    isPrimary: false,
    metaTitle: "Air Duct Cleaning in Winter Garden, FL | Apopka Air Duct Cleaning Pros",
    metaDescription:
      "Air duct and dryer vent cleaning in Winter Garden, FL. Serving historic downtown and newer communities near Plant Street. Call for a quote.",
    neighbors: ["Ocoee", "Oakland", "Windermere", "Apopka"],
    intro: [
      "Winter Garden blends historic homes around downtown and Plant Street with fast-growing new communities toward Horizon West. Both ends of that range have duct issues: older homes often have aging ductwork that leaks and traps decades of dust, while new builds carry construction debris in the lines.",
      "We clean air ducts and dryer vents across Winter Garden, from the historic district to the newer neighborhoods. Call for an honest quote.",
    ],
    localAngle: {
      h2: "Older homes and new builds in Winter Garden",
      body: [
        "The charm of Winter Garden's historic district often comes with original or dated ductwork. In older homes we frequently find leaking runs and heavy buildup that affect both air quality and cooling bills.",
        "Toward Horizon West and the newer subdivisions, the more common issue is post-construction dust. Either way, the region's humidity means mold and mildew inside ducts is something we watch for on every Winter Garden job.",
      ],
    },
    faqs: [
      {
        q: "Can you work on older homes in downtown Winter Garden?",
        a: "Yes. Older homes are some of our most common Winter Garden jobs. We handle both the cleaning and any duct leaks or damage we find along the way.",
      },
    ],
  },
  {
    slug: "altamonte-springs",
    name: "Altamonte Springs",
    h1: "Air Duct Cleaning in Altamonte Springs",
    isPrimary: false,
    metaTitle: "Air Duct Cleaning in Altamonte Springs, FL | Apopka Air Duct Cleaning Pros",
    metaDescription:
      "Air duct and dryer vent cleaning in Altamonte Springs, FL. Serving homes, condos, and apartments near Cranes Roost and the Altamonte Mall. Call for a quote.",
    neighbors: ["Apopka", "Maitland", "Longwood", "Casselberry"],
    intro: [
      "Altamonte Springs, just east of Apopka in Seminole County, has a large mix of condos, apartments, and single-family homes, and each has its own duct challenges. Shared HVAC setups in older condos near Cranes Roost and the Altamonte Mall area often go years without a proper duct cleaning.",
      "We clean air ducts and dryer vents throughout Altamonte Springs. Call for an honest quote on your home or unit.",
    ],
    localAngle: {
      h2: "Condos, apartments, and homes in Altamonte Springs",
      body: [
        "The condo and apartment density around Cranes Roost Park means a lot of Altamonte Springs units share age and duct design, and a lot of them have never had the ducts cleaned. Musty smells and recurring dust are the usual complaints we hear.",
        "For single-family homes in the surrounding neighborhoods, the same Central Florida humidity drives the same mold and dust buildup we treat across the region. We tailor the job to your specific unit or home.",
      ],
    },
    faqs: [
      {
        q: "Do you clean ducts in condos and apartments?",
        a: "Yes. We clean ducts in condos, apartments, and single-family homes across Altamonte Springs. Tell us your unit type when you call and we will quote it correctly.",
      },
    ],
  },
  {
    slug: "maitland",
    name: "Maitland",
    h1: "Air Duct Cleaning in Maitland",
    isPrimary: false,
    metaTitle: "Air Duct Cleaning in Maitland, FL | Apopka Air Duct Cleaning Pros",
    metaDescription:
      "Air duct and dryer vent cleaning in Maitland, FL. Serving established homes near Lake Lily and the Maitland Art Center. Call for a quote.",
    neighbors: ["Altamonte Springs", "Winter Park", "Eatonville", "Apopka"],
    intro: [
      "Maitland's established, tree-lined neighborhoods around Lake Lily and the Maitland Art Center are full of older homes with mature landscaping, and both of those things mean ductwork that has collected a lot over the years. Older ducts trap decades of dust, and heavy tree cover means more pollen and organic debris pulled into the system.",
      "We clean air ducts and dryer vents across Maitland. Call for an honest quote.",
    ],
    localAngle: {
      h2: "Established Maitland homes and their ductwork",
      body: [
        "Many Maitland homes have been standing for decades, and their ducts show it. Older ductwork tends to leak at the joints and hold years of accumulated dust, which affects both air quality and how evenly the home cools.",
        "The mature tree canopy Maitland is known for looks great and produces a lot of pollen and organic matter that finds its way into HVAC systems. For allergy-prone households, that makes a clean duct system especially worthwhile.",
      ],
    },
    faqs: [
      {
        q: "My Maitland home is decades old. Can you still help?",
        a: "Absolutely. Older homes are exactly where duct cleaning and any needed sealing make the biggest difference. We handle both in one visit where possible.",
      },
    ],
  },
  {
    slug: "mount-dora",
    name: "Mount Dora",
    h1: "Air Duct Cleaning in Mount Dora",
    isPrimary: false,
    metaTitle: "Air Duct Cleaning in Mount Dora, FL | Apopka Air Duct Cleaning Pros",
    metaDescription:
      "Air duct and dryer vent cleaning in Mount Dora, FL. Serving historic lakeside homes and newer communities. Call for a quote.",
    neighbors: ["Apopka", "Zellwood", "Eustis", "Tavares"],
    intro: [
      "Just northwest of Apopka in Lake County, Mount Dora is known for its historic downtown, antique homes, and lakeside setting, and that lakeside humidity is exactly what makes duct cleaning matter here. Historic homes come with older ductwork, and the moisture off Lake Dora keeps humidity high year round.",
      "We clean air ducts and dryer vents throughout Mount Dora, from the historic district to the newer communities on the edges of town. Call for an honest quote.",
    ],
    localAngle: {
      h2: "Historic and lakeside homes in Mount Dora",
      body: [
        "Mount Dora's historic homes are part of its charm, but original and older ductwork holds decades of dust and often leaks in ways that hurt both comfort and cooling costs. We clean and, where needed, seal these systems with care.",
        "The town's lakeside location keeps humidity high, and high humidity is the main driver of mold and mildew inside ducts. If a historic Mount Dora home smells musty when the AC runs, the ductwork is usually the culprit.",
      ],
    },
    faqs: [
      {
        q: "Do you travel out to Mount Dora from Apopka?",
        a: "Yes. Mount Dora is a short trip from our Apopka base and we cover it regularly. Call and we will give you a time that works.",
      },
    ],
  },
];

export const getLocation = (slug: string) => locations.find((l) => l.slug === slug);
export const locationSlugs = locations.map((l) => l.slug);
export const primaryLocation = locations.find((l) => l.isPrimary)!;
