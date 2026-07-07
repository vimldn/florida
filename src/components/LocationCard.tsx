import Link from "next/link";
import type { Location } from "@/data/locations";

export default function LocationCard({ location }: { location: Location }) {
  return (
    <Link
      href={`/locations/${location.slug}/`}
      className="block rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand hover:shadow-md"
    >
      <p className="text-base font-bold text-slate-900">Air Duct Cleaning in {location.name}</p>
      <p className="mt-2 text-sm text-slate-600">
        Serving {location.neighbors.slice(0, 3).join(", ")} and nearby areas.
      </p>
      <span className="mt-3 inline-block text-sm font-semibold text-brand">View {location.name} &rarr;</span>
    </Link>
  );
}
