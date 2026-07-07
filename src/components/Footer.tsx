import Link from "next/link";
import { site } from "@/config/site";
import { services } from "@/data/services";
import { locations } from "@/data/locations";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-lg font-extrabold text-white">{site.businessName}</p>
          <p className="mt-3 text-sm">
            Air duct and dryer vent cleaning serving {site.city} and nearby areas in {site.county}, {site.regionShort}.
          </p>
          <a href={site.phoneHref} className="mt-4 inline-block text-xl font-bold text-white hover:text-brand">
            {site.phone}
          </a>
          <p className="mt-2 text-sm">{site.hours}</p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white">Services</p>
          <ul className="mt-3 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`} className="hover:text-white">
                  {s.name} in {site.city}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white">Areas We Serve</p>
          <ul className="mt-3 space-y-2 text-sm">
            {locations.map((l) => (
              <li key={l.slug}>
                <Link href={`/locations/${l.slug}/`} className="hover:text-white">
                  Air Duct Cleaning in {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white">Company</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/about/" className="hover:text-white">About Us</Link>
            </li>
            <li>
              <Link href="/contact/" className="hover:text-white">Contact</Link>
            </li>
            <li>
              <Link href="/services/" className="hover:text-white">All Services</Link>
            </li>
            <li>
              <Link href="/locations/" className="hover:text-white">All Locations</Link>
            </li>
            <li>
              <Link href="/privacy-policy/" className="hover:text-white">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms/" className="hover:text-white">Terms</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs text-slate-400">
          <p>
            &copy; {year} {site.businessName}. Serving {site.city} and nearby areas.
          </p>
          <p className="mt-2">
            {site.businessName} connects local homeowners with air duct cleaning services. Call {" "}
            <a href={site.phoneHref} className="underline hover:text-white">{site.phone}</a> for a quote.
          </p>
        </div>
      </div>
    </footer>
  );
}
