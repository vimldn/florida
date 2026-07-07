// =============================================================
// SERVICES DATA
// Each service renders a static page at /services/[slug].
// Content is intentionally specific to air duct cleaning in a
// hot, humid Central Florida market to avoid thin/doorway pages.
// =============================================================

export type Faq = { q: string; a: string };

export type Section = { h2: string; body: string[] };

export type Service = {
  slug: string;
  name: string; // used in nav + cards
  h1: string; // "<Service> in Apopka"
  short: string; // one-line for cards + meta
  metaTitle: string;
  metaDescription: string;
  intro: string[]; // problem-first intro paragraphs
  sections: Section[]; // 4 supporting H2 blocks
  related: string[]; // slugs of related services
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: "air-duct-cleaning",
    name: "Air Duct Cleaning",
    h1: "Air Duct Cleaning in Apopka",
    short: "Deep cleaning for your home's supply and return ducts.",
    metaTitle: "Air Duct Cleaning in Apopka, FL | Apopka Air Duct Cleaning Pros",
    metaDescription:
      "Residential air duct cleaning in Apopka, FL. We remove dust, mold, and allergens from your supply and return ducts. Call for a same day quote.",
    intro: [
      "If the air in your Apopka home feels stuffy, smells musty, or leaves a fine layer of dust on your furniture a day after you clean, the problem is often inside the ductwork. Central Florida humidity pushes moisture through the system, and that moisture holds on to dust, pet hair, and spores in the dark parts of your ducts where you never look.",
      "We clean residential air ducts across Apopka and nearby areas like Ocoee and Zellwood. We pull the debris out of the supply and return lines, clean the registers, and leave the system moving clean air again. No upsells you did not ask for, no scare tactics. Call for a quote and we will tell you honestly whether your ducts actually need it.",
    ],
    sections: [
      {
        h2: "What air duct cleaning actually removes",
        body: [
          "Over the years your ducts collect construction dust, dead skin, pollen from the nurseries Apopka is known for, pet dander, and in humid homes, mold and mildew. We use a negative-air machine and rotating brushes to break that buildup loose and pull it out of the system rather than blowing it back into your rooms.",
          "The goal is simple. Air that leaves your vents should be as clean as the air your HVAC unit filters, not carrying a decade of buildup with it.",
        ],
      },
      {
        h2: "Why Apopka homes need it more than most",
        body: [
          "Warm, humid air is the reason. When your AC runs almost year round and the outdoor humidity sits high, condensation forms inside ducts and near the coil. Damp dust is the perfect base for mold. Homes near Lake Apopka and the Wekiva area tend to see this even faster.",
          "If anyone in the house has allergies, asthma, or a lingering cough that gets worse indoors, dirty ducts are worth ruling out first.",
        ],
      },
      {
        h2: "How our process works",
        body: [
          "We inspect the system, seal the vents, and put the ductwork under negative pressure so nothing escapes into your home. Then we agitate each run with brushes and compressed air, clean the registers and boots, and check the return and blower area.",
          "Most single-system Apopka homes take two to four hours. We protect your floors, and we clean up before we leave.",
        ],
      },
      {
        h2: "Straight pricing and free quotes",
        body: [
          "Air duct cleaning is not a fixed price for every home. It depends on the number of vents, the number of systems, and how dirty the ducts are. That is why we give you a real quote before we start, not a bait price over the phone.",
          "Call and describe your home. We will give you an honest range and, if we do not think you need a full cleaning, we will tell you that too.",
        ],
      },
    ],
    related: ["air-duct-sanitizing", "dryer-vent-cleaning", "air-duct-inspection"],
    faqs: [
      {
        q: "How often should I clean my air ducts in Apopka?",
        a: "Most Central Florida homes benefit from a cleaning every three to five years, sooner if you have pets, allergies, recent renovation dust, or any sign of mold given the local humidity.",
      },
      {
        q: "Will duct cleaning help with allergies?",
        a: "It can. Removing built-up pollen, dander, and mold spores from the ductwork means less of that circulating every time your system cycles on.",
      },
      {
        q: "How long does it take?",
        a: "A typical single-system Apopka home takes two to four hours depending on the number of vents and how much buildup is present.",
      },
    ],
  },
  {
    slug: "dryer-vent-cleaning",
    name: "Dryer Vent Cleaning",
    h1: "Dryer Vent Cleaning in Apopka",
    short: "Clear clogged lint lines to cut fire risk and dry faster.",
    metaTitle: "Dryer Vent Cleaning in Apopka, FL | Apopka Air Duct Cleaning Pros",
    metaDescription:
      "Dryer vent cleaning in Apopka, FL. Clear lint buildup to lower fire risk and cut drying times. Same day service available. Call for a quote.",
    intro: [
      "A clogged dryer vent is one of the most common and most overlooked fire risks in an Apopka home. Lint builds up in the line behind the dryer and in the run that vents to the outside. When air cannot move, heat backs up, clothes take two or three cycles to dry, and the risk of a fire climbs.",
      "We clean dryer vents across Apopka and nearby areas. If your dryer runs hot, takes forever, or you cannot remember the last time the vent was cleared, it is time. Call for a quote.",
    ],
    sections: [
      {
        h2: "Signs your dryer vent is clogged",
        body: [
          "Clothes still damp after a full cycle, a dryer that feels hot to the touch, a burning smell, or lint showing up around the outside vent flap are all warning signs. Longer drying times also drive up your power bill.",
          "In humid Florida homes, damp lint packs tighter and clears less on its own, so buildup happens faster than many people expect.",
        ],
      },
      {
        h2: "Why it matters for safety",
        body: [
          "Dryer fires are almost always preventable, and the cause is nearly always lint buildup in the vent. Clearing the line removes the fuel and lets heat escape the way it should.",
          "If your laundry room is interior with a long vent run to an outside wall, the risk is higher because there is more line to trap lint.",
        ],
      },
      {
        h2: "How we clean the vent",
        body: [
          "We disconnect the dryer, run a rotating brush and vacuum through the full length of the vent, clear the exterior flap, and confirm strong airflow at the outside vent before we reconnect everything.",
          "Most dryer vent cleanings take under an hour.",
        ],
      },
      {
        h2: "Pair it with your duct cleaning",
        body: [
          "Many Apopka customers have us clean the dryer vent at the same visit as a full air duct cleaning. It is efficient, and it means one appointment instead of two.",
          "Ask about it when you call and we will quote both together.",
        ],
      },
    ],
    related: ["air-duct-cleaning", "same-day-air-duct-cleaning", "air-duct-inspection"],
    faqs: [
      {
        q: "How often should a dryer vent be cleaned?",
        a: "Once a year is a good rule for most households, more often if you do heavy laundry loads or have a long vent run.",
      },
      {
        q: "Can a dirty dryer vent really cause a fire?",
        a: "Yes. Lint is highly flammable, and a blocked vent traps heat. Clearing the line is one of the simplest fire-prevention steps in a home.",
      },
    ],
  },
  {
    slug: "air-duct-sanitizing",
    name: "Air Duct Sanitizing & Deodorizing",
    h1: "Air Duct Sanitizing and Deodorizing in Apopka",
    short: "Treat mold, mildew, and musty odors after a deep clean.",
    metaTitle: "Air Duct Sanitizing in Apopka, FL | Apopka Air Duct Cleaning Pros",
    metaDescription:
      "Air duct sanitizing and deodorizing in Apopka, FL. Treat mold, mildew, and musty smells after cleaning. Safe, EPA-registered products. Call for a quote.",
    intro: [
      "Cleaning removes the debris. Sanitizing treats what the debris left behind. In Apopka's humid climate, ducts that have held moisture for years often carry a musty smell and a film of mildew that a brush alone will not neutralize.",
      "After we clean, we can apply an EPA-registered antimicrobial fog through the system to knock down mold and mildew and clear the musty odor. This is an add-on to a cleaning, not a replacement for it. Call for a quote.",
    ],
    sections: [
      {
        h2: "When sanitizing is worth it",
        body: [
          "If your home smells musty every time the AC kicks on, if you have seen mold near a vent or the air handler, or if the house has had past water intrusion, sanitizing is worth considering after the cleaning.",
          "Florida's humidity makes this common. It is not a sign you did anything wrong, it is a sign the system needs a reset.",
        ],
      },
      {
        h2: "What we use and why it is safe",
        body: [
          "We use EPA-registered antimicrobial products designed for HVAC systems. Applied correctly, they treat the interior surfaces of the ductwork without leaving a heavy chemical smell behind.",
          "We tell you exactly what we are applying and answer any questions about pets and family before we start.",
        ],
      },
      {
        h2: "Deodorizing that actually lasts",
        body: [
          "Masking a smell with air freshener does nothing when the source is inside the ducts. Treating the surfaces where mildew grows is what removes the odor at the root.",
          "Paired with a full cleaning, most homes notice the difference on the first cycle.",
        ],
      },
      {
        h2: "This is a follow-up, not a first step",
        body: [
          "We do not sanitize dirty ducts. The cleaning has to come first so the treatment reaches the actual surfaces rather than sitting on top of debris.",
          "When you call, ask about the cleaning plus sanitizing combination and we will quote it as one job.",
        ],
      },
    ],
    related: ["air-duct-cleaning", "air-duct-inspection", "emergency-air-duct-cleaning"],
    faqs: [
      {
        q: "Is duct sanitizing safe for pets and kids?",
        a: "We use EPA-registered products intended for HVAC use and applied to the interior of the ductwork. We will walk you through the details and any short wait time before we begin.",
      },
      {
        q: "Do I need sanitizing or just cleaning?",
        a: "Cleaning is the core service. Sanitizing is worth it when there is a musty smell, visible mildew, or past moisture problems. We will give you an honest recommendation.",
      },
    ],
  },
  {
    slug: "air-duct-repair",
    name: "Air Duct Repair & Sealing",
    h1: "Air Duct Repair and Sealing in Apopka",
    short: "Fix leaks, disconnected runs, and torn flex duct.",
    metaTitle: "Air Duct Repair and Sealing in Apopka, FL | Apopka Air Duct Cleaning Pros",
    metaDescription:
      "Air duct repair and sealing in Apopka, FL. Fix leaky, disconnected, or torn ducts to improve airflow and lower cooling bills. Call for a quote.",
    intro: [
      "Clean ducts do not help much if the air is escaping through a torn line before it reaches your rooms. Leaky and disconnected ducts are common in older Apopka homes and in attics where flex duct sags, tears, or pulls loose over time.",
      "We repair and seal ductwork so the cool air you are paying for actually reaches your living space. If some rooms never cool down, or your power bill keeps climbing, duct leaks are a likely cause. Call for a quote.",
    ],
    sections: [
      {
        h2: "Signs your ducts are leaking",
        body: [
          "Rooms that never reach the set temperature, an AC that runs constantly, uneven cooling from one end of the house to the other, and higher-than-normal power bills all point to duct leaks.",
          "In Central Florida attics that hit brutal temperatures in summer, leaking ducts pull in hot attic air and dump it into your cooling load.",
        ],
      },
      {
        h2: "What we repair",
        body: [
          "We reconnect runs that have pulled loose, replace torn or crushed flex duct, seal leaking joints, and re-secure runs that have sagged over the years. Where a section is beyond repair, we tell you plainly and replace just that section.",
          "We do not sell you a whole new system when a targeted repair will do.",
        ],
      },
      {
        h2: "Sealing for efficiency",
        body: [
          "Sealing leaks at the joints and boots keeps conditioned air inside the ducts. In a climate where the AC runs most of the year, that adds up on every monthly bill.",
          "Sealed ducts also keep attic dust and insulation particles from being pulled into your air.",
        ],
      },
      {
        h2: "Repair with your cleaning",
        body: [
          "If we find leaks or damage during a cleaning or inspection, we can often handle the repair in the same visit. That saves you a second appointment.",
          "Call and describe the symptoms and we will tell you what to expect.",
        ],
      },
    ],
    related: ["air-duct-inspection", "air-duct-cleaning", "commercial-air-duct-cleaning"],
    faqs: [
      {
        q: "Can leaky ducts raise my power bill?",
        a: "Yes. Air escaping through leaks means your system works harder and longer to cool the same space, which shows up on your monthly bill.",
      },
      {
        q: "Do you replace whole duct systems?",
        a: "Only when it is truly needed. Most problems are targeted leaks or damaged sections that we can repair or replace individually.",
      },
    ],
  },
  {
    slug: "commercial-air-duct-cleaning",
    name: "Commercial Air Duct Cleaning",
    h1: "Commercial Air Duct Cleaning in Apopka",
    short: "Duct cleaning for offices, retail, restaurants, and clinics.",
    metaTitle: "Commercial Air Duct Cleaning in Apopka, FL | Apopka Air Duct Cleaning Pros",
    metaDescription:
      "Commercial air duct cleaning in Apopka, FL for offices, retail, restaurants, and clinics. Flexible scheduling around your hours. Call for a quote.",
    intro: [
      "Commercial HVAC systems in Apopka move a lot more air than a home, and they collect a lot more buildup. Dirty commercial ducts mean stale air, higher energy costs, and complaints from staff and customers who notice the difference.",
      "We clean ductwork for offices, retail spaces, restaurants, medical offices, and other businesses across Apopka and Orange County. We work around your hours so we do not disrupt your day. Call for a quote.",
    ],
    sections: [
      {
        h2: "Why commercial ducts need regular cleaning",
        body: [
          "More foot traffic, more air volume, and often more complex duct runs mean commercial systems build up faster than homes. Dust, allergens, and in food-service settings, grease and odors, all accumulate.",
          "For clinics and offices, indoor air quality is also a comfort and reputation issue that customers notice.",
        ],
      },
      {
        h2: "Scheduling around your business",
        body: [
          "We can work early mornings, evenings, or weekends so cleaning does not interrupt trading hours. For larger properties we plan the job in zones to keep parts of the building running.",
          "Tell us your hours when you call and we will build the schedule around them.",
        ],
      },
      {
        h2: "Documentation for property managers",
        body: [
          "Property managers and facility teams often need a record that the work was done. We can provide before-and-after documentation of the cleaning for your maintenance files.",
          "This is useful for lease requirements, tenant complaints, and routine preventive maintenance schedules.",
        ],
      },
      {
        h2: "Every property is quoted individually",
        body: [
          "Commercial jobs vary widely, so we quote each one after understanding the size, system type, and access. There is no flat commercial rate.",
          "Call with the basics of your property and we will arrange a walkthrough or a quote.",
        ],
      },
    ],
    related: ["air-duct-cleaning", "air-duct-repair", "air-duct-inspection"],
    faqs: [
      {
        q: "Can you clean without shutting down our business?",
        a: "In most cases, yes. We schedule around your hours and can zone larger jobs so parts of the property stay open.",
      },
      {
        q: "Do you provide documentation of the work?",
        a: "Yes. We can supply before-and-after documentation for property managers and maintenance records.",
      },
    ],
  },
  {
    slug: "emergency-air-duct-cleaning",
    name: "Emergency Air Duct Cleaning",
    h1: "Emergency Air Duct Cleaning in Apopka",
    short: "Fast response for mold, smoke, or water-damaged ducts.",
    metaTitle: "Emergency Air Duct Cleaning in Apopka, FL | Apopka Air Duct Cleaning Pros",
    metaDescription:
      "Emergency air duct cleaning in Apopka, FL. Fast response for mold, smoke, water damage, or rodent contamination in your ducts. Call now.",
    intro: [
      "Some duct problems cannot wait. After water intrusion, a small fire, a rodent problem, or a sudden mold discovery, contaminated ductwork spreads the problem to every room the moment the system turns on.",
      "We respond quickly to duct emergencies across Apopka and nearby areas. If your ducts have been hit by water, smoke, or contamination, do not run the system until it is cleaned. Call now and we will move fast.",
    ],
    sections: [
      {
        h2: "When you need emergency service",
        body: [
          "After a storm or plumbing leak sends water into the ducts, after smoke from any fire, after finding a rodent nest in the system, or after a sudden strong mold smell, the ducts should be dealt with before you keep running the air.",
          "Central Florida storms make water-related duct problems more common than people expect.",
        ],
      },
      {
        h2: "Why speed matters",
        body: [
          "Damp ducts grow mold in a day or two in Florida heat. Smoke residue sets into surfaces. Contamination spreads through the whole home every cycle. Acting fast limits the damage and the cost.",
          "The first step is often simply to stop running the system until we arrive.",
        ],
      },
      {
        h2: "What we do on an emergency call",
        body: [
          "We assess the contamination, clean and remove the affected debris, treat surfaces where needed, and tell you honestly whether any duct sections need replacement rather than cleaning.",
          "For water and mold cases we can coordinate with the timing of any restoration work you already have underway.",
        ],
      },
      {
        h2: "Call before you run the system",
        body: [
          "The single most helpful thing you can do is leave the HVAC off until we assess it, so the contamination does not spread further.",
          "Call now and describe what happened. We will tell you the immediate steps and get you on the schedule fast.",
        ],
      },
    ],
    related: ["air-duct-sanitizing", "same-day-air-duct-cleaning", "air-duct-cleaning"],
    faqs: [
      {
        q: "Should I run my AC after water gets in the ducts?",
        a: "No. Leave the system off and call us. Running it spreads moisture and any contamination through the whole house.",
      },
      {
        q: "How fast can you come out?",
        a: "We prioritize emergencies and aim to respond same day across Apopka and nearby areas. Call and we will give you a realistic time.",
      },
    ],
  },
  {
    slug: "same-day-air-duct-cleaning",
    name: "Same Day Air Duct Cleaning",
    h1: "Same Day Air Duct Cleaning in Apopka",
    short: "Book today and get your ducts cleaned today when slots allow.",
    metaTitle: "Same Day Air Duct Cleaning in Apopka, FL | Apopka Air Duct Cleaning Pros",
    metaDescription:
      "Same day air duct cleaning in Apopka, FL. Call early and we will fit you in today when slots are open. Fast, honest local service. Call now.",
    intro: [
      "When you need your ducts cleaned today, not next week, we do our best to fit you in. Whether it is a new-home move-in, a showing, guests arriving, or you simply want it handled now, same day slots are available across Apopka when the schedule allows.",
      "Call early in the day for the best chance at a same day appointment. We will tell you honestly whether we can reach you today or first thing tomorrow. Call now.",
    ],
    sections: [
      {
        h2: "When same day makes sense",
        body: [
          "Move-ins are the big one. Nobody wants to breathe the previous owner's dust and pet dander. Same day service is also popular before listings, open houses, and family visits.",
          "If a musty smell just appeared, same day cleaning gets ahead of it before it settles into the home.",
        ],
      },
      {
        h2: "How to lock in a same day slot",
        body: [
          "Call as early in the day as you can. Same day appointments depend on the day's route and what is already booked, so morning calls have the best odds.",
          "Give us your address and the number of systems and we will tell you straight away what is possible.",
        ],
      },
      {
        h2: "Same speed, same standards",
        body: [
          "A rushed schedule never means a rushed job. Same day cleanings get the same negative-air process, the same register cleaning, and the same cleanup as any other appointment.",
          "Fast to arrive does not mean quick to leave a mess.",
        ],
      },
      {
        h2: "Honest answers about timing",
        body: [
          "If we cannot reach you today, we will say so rather than promise a slot we cannot keep. In that case we book you first thing the next day.",
          "Call now and we will give you a real answer about today.",
        ],
      },
    ],
    related: ["air-duct-cleaning", "emergency-air-duct-cleaning", "dryer-vent-cleaning"],
    faqs: [
      {
        q: "Can you really clean my ducts today?",
        a: "Often, yes, especially if you call early. Same day availability depends on the day's schedule and your location, and we will tell you honestly what is possible.",
      },
      {
        q: "Does same day cost more?",
        a: "No. Same day service is quoted the same way as any other appointment, based on your home and the work needed.",
      },
    ],
  },
  {
    slug: "air-duct-inspection",
    name: "Air Duct Inspection & Free Quote",
    h1: "Air Duct Inspection and Free Quote in Apopka",
    short: "Not sure you need cleaning? Get an honest inspection first.",
    metaTitle: "Air Duct Inspection and Free Quote in Apopka, FL | Apopka Air Duct Cleaning Pros",
    metaDescription:
      "Air duct inspection and free quote in Apopka, FL. Find out if your ducts actually need cleaning before you spend a cent. Honest local advice. Call now.",
    intro: [
      "Not every home needs its ducts cleaned right now, and we will tell you that. Before you spend money, an inspection shows you the real condition of your ductwork so you can decide with the facts in front of you.",
      "We inspect air ducts across Apopka and nearby areas, then give you a clear, no-pressure quote. If your ducts are fine, we will say so. If they need work, you will see why. Call now for an inspection.",
    ],
    sections: [
      {
        h2: "What an inspection covers",
        body: [
          "We check the supply and return ducts, the registers, the air handler area, and look for dust buildup, mold, moisture, leaks, and damage. Where useful we show you what we find so you are not taking our word for it.",
          "This is the honest starting point that tells you whether cleaning, sanitizing, or repair is actually needed.",
        ],
      },
      {
        h2: "Why we lead with inspection",
        body: [
          "Plenty of duct companies sell a cleaning to everyone who calls. We would rather look first. Sometimes the answer is that your ducts are in good shape and the real issue is a filter or the AC unit itself.",
          "Honest advice earns repeat customers and referrals. That is the whole model here.",
        ],
      },
      {
        h2: "Free, clear quotes",
        body: [
          "After the inspection you get a straightforward quote with no pressure and no fake discount clock. You decide on your own time.",
          "The quote reflects your specific home, not a phone estimate meant to get us in the door.",
        ],
      },
      {
        h2: "Book an inspection",
        body: [
          "If you are unsure whether your Apopka home needs duct work, this is the place to start. Call and we will arrange an inspection at a time that suits you.",
          "You will come away knowing exactly where you stand.",
        ],
      },
    ],
    related: ["air-duct-cleaning", "air-duct-repair", "air-duct-sanitizing"],
    faqs: [
      {
        q: "Is the inspection really free?",
        a: "The quote is free and no-pressure. Call us to confirm the details for your specific home and location.",
      },
      {
        q: "What if my ducts do not need cleaning?",
        a: "Then we tell you that. We would rather give you honest advice and earn your call next time than sell you a service you do not need.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const serviceSlugs = services.map((s) => s.slug);
