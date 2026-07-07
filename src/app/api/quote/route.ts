import { NextResponse } from "next/server";

// =============================================================
// QUOTE FORM HANDLER
// Receives lead submissions from <QuoteForm />.
//
// Right now it validates and logs the lead to the server console.
// Connect ONE of the delivery options below before launch so the
// renting operator actually receives the leads.
// =============================================================

export const dynamic = "force-static"; // works on static hosting; see note below

type Lead = {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  location?: string;
  message?: string;
};

export async function POST(request: Request) {
  let data: Lead;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Server-side validation (never trust the client alone).
  const name = (data.name || "").trim();
  const phoneDigits = (data.phone || "").replace(/\D/g, "");
  if (!name) {
    return NextResponse.json({ ok: false, error: "Name is required." }, { status: 400 });
  }
  if (phoneDigits.length < 10) {
    return NextResponse.json({ ok: false, error: "A valid phone number is required." }, { status: 400 });
  }

  const lead = {
    name,
    phone: data.phone,
    email: data.email || "",
    service: data.service || "",
    location: data.location || "",
    message: data.message || "",
    submittedAt: new Date().toISOString(),
  };

  // Placeholder: logs to the server console so you can confirm the wiring.
  console.log("[NEW LEAD]", lead);

  // -----------------------------------------------------------
  // TODO: CONNECT LEAD DELIVERY (pick one, then remove this note)
  //
  // OPTION A - Zapier / Make webhook (easiest, no keys in repo):
  //   await fetch(process.env.ZAPIER_WEBHOOK_URL!, {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify(lead),
  //   });
  //   NOTE: set `export const dynamic = "force-dynamic"` above if you
  //   call an external service, and deploy as a serverless function
  //   (default on Vercel) rather than a fully static export.
  //
  // OPTION B - Email via Resend:
  //   import { Resend } from "resend";
  //   const resend = new Resend(process.env.RESEND_API_KEY);
  //   await resend.emails.send({
  //     from: "leads@apopkaairductpros.com",
  //     to: process.env.LEAD_INBOX!,
  //     subject: `New lead: ${lead.service || "quote"} in ${lead.location || "Apopka"}`,
  //     text: JSON.stringify(lead, null, 2),
  //   });
  //
  // OPTION C - Push to a CRM (HubSpot, GoHighLevel, etc.) via their API.
  // -----------------------------------------------------------

  return NextResponse.json({ ok: true });
}
