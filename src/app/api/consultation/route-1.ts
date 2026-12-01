import { NextResponse } from "next/server";
import { Resend } from "resend";

const MAX_FILE_BYTES = 4 * 1024 * 1024; // Vercel rejects request bodies over 4.5 MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];

/** Optional fields, in the order they appear in the email. */
const DETAILS = [
  ["Phone", "phone"],
  ["Country", "country"],
  ["Interested in", "interest"],
  ["Apartment", "apartment"],
  ["Arrival", "arrival"],
  ["Departure", "departure"],
  ["Guests", "guests"],
  ["Language", "locale"],
] as const;

/**
 * POST /api/consultation — consultation / apartment request with an optional X-ray.
 * Validates the multipart form and emails it to the clinic via Resend.
 * Env: RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL (see .env.example).
 */
export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_form" }, { status: 400 });
  }

  const field = (key: string) => String(form.get(key) ?? "").trim();

  // Honeypot: bots fill the hidden "company" field — pretend success, send nothing.
  if (field("company")) {
    return NextResponse.json({ ok: true });
  }

  const name = field("name");
  const email = field("email");
  const phone = field("phone");
  const xray = form.get("xray");
  const file = xray instanceof File && xray.size > 0 ? xray : null;

  const errors: Record<string, string> = {};
  if (!name) errors.name = "required";
  if (!email && !phone) errors.contact = "email_or_phone_required";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "invalid";
  if (!form.get("consent")) errors.consent = "required";
  if (file && file.size > MAX_FILE_BYTES) errors.xray = "too_large";
  else if (file && !ALLOWED_TYPES.includes(file.type)) errors.xray = "unsupported_type";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Consultation form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 500 });
  }

  const isApartment = field("topic") === "apartment";
  const details = [
    `Name: ${name}`,
    email && `Email: ${email}`,
    ...DETAILS.map(([label, key]) => field(key) && `${label}: ${field(key)}`),
    file ? `X-ray: attached (${file.name})` : "X-ray: none",
  ].filter(Boolean);
  const text = `${details.join("\n")}\n\n${field("message") || "(no message)"}`;

  const { error } = await new Resend(apiKey).emails.send({
    from: process.env.CONTACT_FROM_EMAIL || "Albania Dental Clinic <onboarding@resend.dev>",
    to,
    replyTo: email || undefined,
    subject: `${isApartment ? "Apartment request" : "Consultation request"} — ${name}`,
    text,
    attachments: file
      ? [{ filename: file.name, content: Buffer.from(await file.arrayBuffer()) }]
      : undefined,
  });

  if (error) {
    console.error("Consultation form: Resend error", error);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
