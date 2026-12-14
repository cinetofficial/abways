"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2 } from "lucide-react";
import { submitEnquiry, type EnquiryState } from "./actions";

const services = [
  "Brand Strategy & Consulting",
  "Digital Marketing",
  "Social Media Marketing",
  "Performance Marketing",
  "Lead Generation",
  "Growth Marketing",
  "Revenue Growth Consulting",
  "AI-Powered Marketing & Automation",
  "Other",
];
const industries = ["Real Estate & Property", "Education & Training", "MSME & Manufacturing", "D2C & E-commerce", "Professional Services", "Other"];
const stages = ["Pre-launch / idea", "New business (0–2 years)", "Growing business", "Established business", "Enterprise"];
const budgets = ["Prefer not to say", "Under ₹50,000", "₹50,000 – ₹2,00,000", "₹2,00,000 – ₹5,00,000", "Above ₹5,00,000"];
const types = [
  { id: "audit", label: "Business Growth Audit" },
  { id: "strategy", label: "Strategy Consultation" },
  { id: "project", label: "Project Enquiry" },
];

const initial: EnquiryState = { ok: false };

function Label({ k, children, optional }: { k: string; children: React.ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={k} className="text-sm text-charcoal/70">
      {children}
      {optional ? <span className="ml-1 font-normal text-charcoal/50">(optional)</span> : <span className="text-orange-ink"> *</span>}
    </label>
  );
}

function Err({ k, err }: { k: string; err: Partial<Record<string, string>> }) {
  return err[k] ? (
    <p id={`${k}-error`} className="mt-1 text-xs font-semibold text-red-600">
      {err[k]}
    </p>
  ) : null;
}

export function ContactForm() {
  const params = useSearchParams();
  const [state, action, pending] = useActionState(submitEnquiry, initial);
  const [type, setType] = useState(params.get("type") ?? "audit");
  const [startedAt] = useState(() => Date.now());
  const trackRef = useRef<HTMLDivElement>(null);

  // Populate source & campaign tracking fields.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const set = (n: string, v: string) => {
      const i = el.querySelector<HTMLInputElement>(`input[name="${n}"]`);
      if (i) i.value = v;
    };
    set("landingPage", sessionStorage.getItem("abw_landing") ?? window.location.pathname);
    set("referrer", document.referrer);
    for (const k of ["utm_source", "utm_medium", "utm_campaign"]) set(k, params.get(k) ?? sessionStorage.getItem(k) ?? "");
  }, [params]);

  if (state.ok) {
    return (
      <div className="card border-orange/50 p-10" role="status">
        <CheckCircle2 className="size-10 text-orange" aria-hidden />
        <h2 className="mt-5 text-4xl font-bold text-navy">Thank you.</h2>
        <p className="mt-3 max-w-md text-charcoal/75">
          {state.message} A member of the ABWAYS team will review your details and get in touch to schedule the next step.
        </p>
      </div>
    );
  }

  const v = state.values ?? {};
  const err = state.errors ?? {};
  const field = "mt-1.5 w-full rounded-[10px] border bg-white px-4 py-3 text-[15px] text-navy outline-none transition-[border-color,box-shadow] focus:border-orange focus:shadow-[0_0_0_4px_rgb(255_118_46/0.15)] focus-visible:outline-none";
  const cls = (k: string) => `${field} ${err[k] ? "border-red-600" : "border-navy/15"}`;
  const a = (k: string) => ({ id: k, name: k, "aria-invalid": !!err[k], "aria-describedby": err[k] ? `${k}-error` : undefined });

  return (
    <form action={action} noValidate>
      <fieldset>
        <legend className="text-sm text-charcoal/60">What would you like to do?</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {types.map((t) => (
            <label
              key={t.id}
              className={`cursor-pointer rounded-[10px] border px-4 py-3 text-center text-[15px] font-semibold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-orange ${
                type === t.id ? "border-orange bg-orange text-navy shadow-[0_10px_24px_-12px_rgb(255_118_46/0.9)]" : "border-navy/15 bg-white text-charcoal/80 hover:border-orange/60"
              }`}
            >
              <input type="radio" name="type" value={t.id} checked={type === t.id} onChange={() => setType(t.id)} className="sr-only" />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <div>
          <Label k="fullName">Full name</Label>
          <input {...a("fullName")} autoComplete="name" defaultValue={v.fullName} className={cls("fullName")} required />
          <Err k="fullName" err={err} />
        </div>
        <div>
          <Label k="company">Company name</Label>
          <input {...a("company")} autoComplete="organization" defaultValue={v.company} className={cls("company")} required />
          <Err k="company" err={err} />
        </div>
        <div>
          <Label k="email">Work email</Label>
          <input {...a("email")} type="email" autoComplete="email" defaultValue={v.email} className={cls("email")} required />
          <Err k="email" err={err} />
        </div>
        <div>
          <Label k="phone">Phone number</Label>
          <input {...a("phone")} type="tel" autoComplete="tel" defaultValue={v.phone} className={cls("phone")} required />
          <Err k="phone" err={err} />
        </div>
        <div>
          <Label k="website" optional>
            Website
          </Label>
          <input {...a("website")} type="url" placeholder="https://" defaultValue={v.website} className={cls("website")} />
          <Err k="website" err={err} />
        </div>
        <div>
          <Label k="industry">Industry</Label>
          <select {...a("industry")} defaultValue={v.industry ?? ""} className={cls("industry")} required>
            <option value="" disabled>
              Select industry
            </option>
            {industries.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <Err k="industry" err={err} />
        </div>
        <div>
          <Label k="stage">Business stage</Label>
          <select {...a("stage")} defaultValue={v.stage ?? ""} className={cls("stage")} required>
            <option value="" disabled>
              Select stage
            </option>
            {stages.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <Err k="stage" err={err} />
        </div>
        <div>
          <Label k="service">Services required</Label>
          <select {...a("service")} defaultValue={v.service ?? ""} className={cls("service")} required>
            <option value="" disabled>
              Select a service
            </option>
            {services.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <Err k="service" err={err} />
        </div>
        <div className="sm:col-span-2">
          <Label k="challenge">Primary business challenge</Label>
          <input {...a("challenge")} placeholder="e.g. inconsistent lead flow, low conversion, launching a new brand" defaultValue={v.challenge} className={cls("challenge")} required />
          <Err k="challenge" err={err} />
        </div>
        <div className="sm:col-span-2">
          <Label k="budget" optional>
            Monthly marketing budget
          </Label>
          <select {...a("budget")} defaultValue={v.budget ?? ""} className={cls("budget")}>
            <option value="">Select range</option>
            {budgets.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <Label k="details" optional>
            Additional information
          </Label>
          <textarea {...a("details")} rows={4} defaultValue={v.details} className={cls("details")} />
          <Err k="details" err={err} />
        </div>
      </div>

      {/* Spam protection + tracking (hidden) */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this empty
          <input name="company_url" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="startedAt" value={startedAt} />
      <div ref={trackRef} hidden>
        {["landingPage", "referrer", "utm_source", "utm_medium", "utm_campaign"].map((n) => (
          <input key={n} type="hidden" name={n} />
        ))}
      </div>

      {state.message && !state.ok && (
        <p className="mt-8 rounded-[10px] border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="alert">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="btn btn-primary mt-10 disabled:opacity-60"
      >
        {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
        {type === "strategy" ? "Book your growth strategy call" : type === "project" ? "Send project enquiry" : "Request your business growth audit"}
        {!pending && <span aria-hidden>→</span>}
      </button>
      <p className="mt-4 text-sm text-charcoal/55">
        By submitting, you agree to our <a href="/privacy-policy/" className="underline">Privacy Policy</a>. We never share your details.
      </p>
    </form>
  );
}
