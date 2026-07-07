import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Thanks for your request. We will call you back shortly.",
  alternates: { canonical: "/thank-you/" },
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand text-3xl font-bold text-white">
        &#10003;
      </div>
      <h1 className="mt-6 text-3xl font-extrabold text-slate-900">Thank You</h1>
      <p className="mt-4 text-lg text-slate-600">
        We have your request and will call you back shortly. Need to talk sooner? Call us now.
      </p>
      <a
        href={site.phoneHref}
        className="mt-6 inline-block rounded-md bg-brand px-8 py-4 text-lg font-extrabold text-white hover:bg-brand-dark"
      >
        Call {site.phone}
      </a>
      <p className="mt-8">
        <Link href="/" className="font-semibold text-brand underline">Back to home</Link>
      </p>
    </section>
  );
}
