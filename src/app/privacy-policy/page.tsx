import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${site.businessName}.`,
  alternates: { canonical: "/privacy-policy/" },
};

export default function PrivacyPage() {
  return (
    <>
      <Breadcrumbs crumbs={[{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy-policy/" }]} />
      <section className="mx-auto max-w-3xl px-4 py-10 text-slate-600">
        <h1 className="text-3xl font-extrabold text-slate-900">Privacy Policy</h1>
        <div className="mt-6 space-y-4">
          <p>
            {site.businessName} respects your privacy. This policy explains what information we
            collect and how we use it. Replace this template text with your reviewed policy before
            launch.
          </p>
          <h2 className="text-xl font-bold text-slate-900">Information we collect</h2>
          <p>
            When you submit a quote request we collect the name, phone number, email, service, and
            any details you provide. We use this only to respond to your request and provide the
            service you asked about.
          </p>
          <h2 className="text-xl font-bold text-slate-900">How we use it</h2>
          <p>
            We use your information to contact you about your quote and service. We do not sell your
            personal information. We may use a third-party tool to route and store form submissions.
          </p>
          <h2 className="text-xl font-bold text-slate-900">Contact</h2>
          <p>
            Questions about this policy? Call {site.phone} or email {site.email}.
          </p>
          <p className="text-sm text-slate-400">
            This is placeholder text and not legal advice. Have a qualified professional review your
            privacy policy before publishing.
          </p>
        </div>
      </section>
    </>
  );
}
