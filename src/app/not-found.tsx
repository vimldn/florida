import Link from "next/link";
import { site } from "@/config/site";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-3xl font-extrabold text-slate-900">Page Not Found</h1>
      <p className="mt-4 text-slate-600">
        We could not find that page. Try our services or call us for a quote.
      </p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/" className="rounded-md bg-brand px-6 py-3 font-bold text-white hover:bg-brand-dark">
          Back to home
        </Link>
        <a href={site.phoneHref} className="rounded-md border border-slate-300 px-6 py-3 font-bold text-slate-700">
          Call {site.phone}
        </a>
      </div>
    </section>
  );
}
