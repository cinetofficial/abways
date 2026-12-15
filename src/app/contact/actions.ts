"use server";

import { sendEnquiryEmails } from "@/lib/mail/send";

export type EnquiryState = {
  ok: boolean;
  message?: string;
  errors?: Partial<Record<string, string>>;
  values?: Record<string, string>;
};

const required = ["fullName", "company", "email", "phone", "industry", "stage", "service", "challenge"] as const;

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const values: Record<string, string> = {};
  for (const [k, v] of formData.entries()) if (typeof v === "string" && !k.startsWith("$")) values[k] = v;

  // Spam protection: honeypot field + minimum fill time.
  if (get("company_url")) return { ok: true, message: "Thank you." };
  const started = Number(get("startedAt"));
  if (!started || Date.now() - started < 3000) {
    return { ok: false, message: "Please take a moment to complete the form and try again.", values };
  }

  const errors: Record<string, string> = {};
  for (const k of required) if (!get(k)) errors[k] = "This field is required.";
  const email = get("email");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Enter a valid work email.";
  const phone = get("phone");
  if (phone && !/^[+\d][\d\s()-]{6,18}$/.test(phone)) errors.phone = "Enter a valid phone number.";
  const website = get("website");
  if (website && !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+\S*$/i.test(website)) errors.website = "Enter a valid website.";
  if (get("challenge").length > 2000 || get("details").length > 4000) errors.details = "Message is too long.";

  if (Object.keys(errors).length) return { ok: false, errors, values, message: "Please correct the highlighted fields." };

  const lead = {
    enquiryType: get("type") || "audit",
    fullName: get("fullName"),
    company: get("company"),
    website,
    email,
    phone,
    industry: get("industry"),
    businessStage: get("stage"),
    serviceInterest: get("service"),
    primaryChallenge: get("challenge"),
    monthlyBudget: get("budget"),
    details: get("details"),
    // Source & campaign tracking
    landingPage: get("landingPage"),
    referrer: get("referrer"),
    utmSource: get("utm_source"),
    utmMedium: get("utm_medium"),
    utmCampaign: get("utm_campaign"),
    enquiryDate: new Date().toISOString(),
    leadStatus: "new",
  };

  // Deliver the lead: email the team (and confirm to the visitor), and forward to a CRM if one is set.
  // The enquiry counts as received if at least one delivery succeeds.
  const results = await Promise.allSettled([
    sendEnquiryEmails(lead),
    (async () => {
      const hook = process.env.CRM_WEBHOOK_URL;
      if (!hook) return "skipped";
      const res = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) });
      if (!res.ok) throw new Error(`CRM responded ${res.status}`);
      return "sent";
    })(),
  ]);
  const [mail, crm] = results;
  for (const r of results) if (r.status === "rejected") console.error("[enquiry] delivery failed", r.reason);
  const delivered = (mail.status === "fulfilled") || (crm.status === "fulfilled" && crm.value === "sent");
  if (!delivered) {
    return { ok: false, values, message: "Something went wrong sending your enquiry. Please try again shortly." };
  }

  return { ok: true, message: "Thank you — your enquiry has been received." };
}
