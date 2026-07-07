import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of service for ${site.businessName}.`,
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <>
      <Breadcrumbs crumbs={[{ name: "Home", path: "/" }, { name: "Terms", path: "/terms/" }]} />
      <section className="mx-auto max-w-3xl px-4 py-10 text-slate-600">
        <h1 className="text-3xl font-extrabold text-slate-900">Terms of Service</h1>
        <div className="mt-6 space-y-4">
          <p>
            By using this website you agree to these terms. Replace this template text with your
            reviewed terms before launch.
          </p>
          <h2 className="text-xl font-bold text-slate-900">Use of this site</h2>
          <p>
            The content on this site is for general information about air duct cleaning services in
            {" "}{site.city} and nearby areas. Quotes are estimates until confirmed on site.
          </p>
          <h2 className="text-xl font-bold text-slate-900">No guarantees</h2>
          <p>
            We aim for accuracy but do not guarantee that all information is current or error free.
            Pricing and availability may change.
          </p>
          <h2 className="text-xl font-bold text-slate-900">Contact</h2>
          <p>Questions about these terms? Call {site.phone} or email {site.email}.</p>
          <p className="text-sm text-slate-400">
            This is placeholder text and not legal advice. Have a qualified professional review your
            terms before publishing.
          </p>
        </div>
      </section>
    </>
  );
}
