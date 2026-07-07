"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { services } from "@/data/services";
import { locations } from "@/data/locations";
import { site } from "@/config/site";

type Props = {
  compact?: boolean;
  defaultService?: string;
  defaultLocation?: string;
  heading?: string;
};

type Errors = Partial<Record<"name" | "phone" | "email", string>>;

export default function QuoteForm({ compact, defaultService, defaultLocation, heading }: Props) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: defaultService || "",
    location: defaultLocation || "",
    message: "",
  });

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  function validate(): boolean {
    const next: Errors = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10) next.phone = "Please enter a valid phone number.";
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit() {
    setServerError("");
    if (!validate()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      router.push("/thank-you/");
    } catch {
      setServerError(
        `Something went wrong sending your request. Please call us at ${site.phone}.`
      );
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-lg font-bold text-slate-900">{heading || "Get a Free Quote"}</p>
      <p className="mt-1 text-sm text-slate-600">
        Tell us what you need and we will call you back. Or call {" "}
        <a href={site.phoneHref} className="font-semibold text-brand underline">{site.phone}</a>.
      </p>

      <div className="mt-4 space-y-3">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700">
            Name
          </label>
          <input id="name" type="text" value={form.name} onChange={update("name")} className={inputClass} autoComplete="name" />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
            Phone
          </label>
          <input id="phone" type="tel" value={form.phone} onChange={update("phone")} className={inputClass} autoComplete="tel" />
          {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700">
            Email <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <input id="email" type="email" value={form.email} onChange={update("email")} className={inputClass} autoComplete="email" />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>

        {!compact && (
          <>
            <div>
              <label htmlFor="service" className="block text-sm font-medium text-slate-700">
                Service needed
              </label>
              <select id="service" value={form.service} onChange={update("service")} className={inputClass}>
                <option value="">Select a service</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.name}>{s.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="location" className="block text-sm font-medium text-slate-700">
                Location
              </label>
              <select id="location" value={form.location} onChange={update("location")} className={inputClass}>
                <option value="">Select your area</option>
                {locations.map((l) => (
                  <option key={l.slug} value={l.name}>{l.name}</option>
                ))}
                <option value="Other">Other nearby area</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-700">
                Message <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <textarea id="message" rows={3} value={form.message} onChange={update("message")} className={inputClass} />
            </div>
          </>
        )}

        {serverError && <p className="text-sm text-red-600">{serverError}</p>}

        <button
          type="button"
          onClick={handleSubmit}
          disabled={submitting}
          className="w-full rounded-md bg-brand px-4 py-3 text-base font-bold text-white hover:bg-brand-dark disabled:opacity-60"
        >
          {submitting ? "Sending..." : "Request My Quote"}
        </button>
        <p className="text-center text-xs text-slate-500">
          Prefer to talk now? Call {" "}
          <a href={site.phoneHref} className="font-semibold text-brand">{site.phone}</a>
        </p>
      </div>
    </div>
  );
}
