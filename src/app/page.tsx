import Link from "next/link";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import LocationCard from "@/components/LocationCard";
import Process from "@/components/Process";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { site } from "@/config/site";
import { services } from "@/data/services";
import { locations } from "@/data/locations";

const homeFaqs = [
  {
    q: "How much does air duct cleaning cost in Apopka?",
    a: "It depends on the number of vents, the number of HVAC systems, and how dirty the ducts are. We give you an honest quote for your specific home rather than a bait price over the phone. Call us to discuss.",
  },
  {
    q: "Do you offer same day air duct cleaning?",
    a: "Often, yes. Call early in the day for the best chance at a same day appointment across Apopka and nearby areas.",
  },
  {
    q: "What areas do you serve?",
    a: `We serve ${locations.map((l) => l.name).join(", ")} and nearby areas across Orange County and into Lake and Seminole County.`,
  },
  {
    q: "Do dirty air ducts affect allergies?",
    a: "They can. Ducts hold pollen, pet dander, dust, and in humid Florida homes, mold spores. Cleaning removes that buildup so less of it circulates through your home.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Intro paragraph: who we serve and where */}
      <section className="mx-auto max-w-3xl px-4 py-12 text-center">
        <h2 className="text-2xl font-bold text-slate-900">
          {site.city} Air Duct Cleaning You Can Trust
        </h2>
        <p className="mt-4 text-slate-600">
          {site.businessName} provides air duct cleaning, dryer vent cleaning, and duct sanitizing
          for homes and businesses in {site.city} and nearby areas across {site.county}, {site.regionShort}.
          In Central Florida's heat and humidity, ductwork collects dust, allergens, and mold faster
          than most people realize. We remove that buildup so your home breathes cleaner, with honest
          quotes and no pressure. Call for a quote or same day air duct cleaning.
        </p>
      </section>

      {/* Services grid */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="text-center text-2xl font-bold text-slate-900">Our Services</h2>
        <p className="mt-2 text-center text-slate-600">
          Air duct cleaning and related services across {site.city}.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>

      {/* Main service explanation */}
      <section className="mx-auto max-w-3xl px-4 py-12">
        <h2 className="text-2xl font-bold text-slate-900">Air Duct Cleaning in {site.city}</h2>
        <div className="mt-4 space-y-4 text-slate-600">
          <p>
            Your air ducts move the air your family breathes all day. Over the years they fill with
            dust, pollen, pet dander, and, in {site.city}'s humid climate, mold and mildew. When the
            AC kicks on, all of that gets pushed back into your rooms. A proper cleaning pulls the
            buildup out of the system instead of blowing it around.
          </p>
          <p>
            We use a negative-air process and rotating brushes to clean the supply and return ducts,
            the registers, and the air handler area. It is straightforward, honest work. If your ducts
            do not need cleaning, we will tell you. Learn more about {" "}
            <Link href="/services/air-duct-cleaning/" className="font-semibold text-brand underline">
              air duct cleaning in {site.city}
            </Link>{" "}
            or request a quote today.
          </p>
        </div>
      </section>

      {/* Emergency / same-day highlight */}
      <section className="bg-slate-50 py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-900">Same Day Air Duct Cleaning</h2>
            <p className="mt-3 text-slate-600">
              Moving in, listing your home, or hosting guests? Call early and we will do our best to
              clean your ducts today.
            </p>
            <Link href="/services/same-day-air-duct-cleaning/" className="mt-4 inline-block font-semibold text-brand">
              Same day service &rarr;
            </Link>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-900">Emergency Air Duct Cleaning</h2>
            <p className="mt-3 text-slate-600">
              Water, smoke, mold, or a rodent problem in your ducts? Do not run the system. Call now
              and we will respond fast.
            </p>
            <Link href="/services/emergency-air-duct-cleaning/" className="mt-4 inline-block font-semibold text-brand">
              Emergency service &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Coverage area */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-center text-2xl font-bold text-slate-900">Areas We Serve</h2>
        <p className="mt-2 text-center text-slate-600">
          Serving {site.city} and nearby areas across Central Florida.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((l) => (
            <LocationCard key={l.slug} location={l} />
          ))}
        </div>
      </section>

      <WhyChooseUs />
      <Process />
      <FAQ faqs={homeFaqs} />
      <Testimonials />
      <CTASection />

      <JsonLd data={faqSchema(homeFaqs)} />
    </>
  );
}
