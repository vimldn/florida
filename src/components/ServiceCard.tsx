import Link from "next/link";
import type { Service } from "@/data/services";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}/`}
      className="block rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand hover:shadow-md"
    >
      <p className="text-base font-bold text-slate-900">{service.name}</p>
      <p className="mt-2 text-sm text-slate-600">{service.short}</p>
      <span className="mt-3 inline-block text-sm font-semibold text-brand">Learn more &rarr;</span>
    </Link>
  );
}
