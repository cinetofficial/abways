// Branded HTML email templates for enquiries.
// Built with tables and inline styles so they render in Gmail, Outlook and Apple Mail.

export type Lead = {
  enquiryType: string;
  fullName: string;
  company: string;
  website: string;
  email: string;
  phone: string;
  industry: string;
  businessStage: string;
  serviceInterest: string;
  primaryChallenge: string;
  monthlyBudget: string;
  details: string;
  landingPage: string;
  referrer: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  enquiryDate: string;
};

export const enquiryTypes: Record<string, { label: string; short: string; color: string }> = {
  audit: { label: "Business Growth Audit", short: "Growth audit request", color: "#FF762E" },
  strategy: { label: "Strategy Consultation", short: "Strategy call booking", color: "#FFC928" },
  project: { label: "Project Enquiry", short: "Project enquiry", color: "#7DD3FC" },
};
export const typeOf = (t: string) => enquiryTypes[t] ?? enquiryTypes.audit;

const C = {
  orange: "#FF762E",
  yellow: "#FFC928",
  navy: "#15172D",
  charcoal: "#292B36",
  off: "#F7F6F2",
  line: "#E8E6DF",
  muted: "#6B6D78",
};
const FONT = "'Segoe UI', -apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif";

/** Escape user input before placing it in HTML. */
export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const nl2br = (s: string) => esc(s).replace(/\r?\n/g, "<br>");

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(new Date(iso)) + " IST";

function shell({ preheader, body, logoCid }: { preheader: string; body: string; logoCid: string }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only">
<title>ABWAYS</title>
</head>
<body style="margin:0;padding:0;background:${C.off};-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.off};">${esc(preheader)}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.off};">
<tr><td align="center" style="padding:32px 14px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;">
    <!-- Header -->
    <tr><td style="background:${C.navy};border-radius:22px 22px 0 0;padding:26px 32px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
        <td><img src="cid:${logoCid}" width="150" height="24" alt="ABWAYS" style="display:block;border:0;width:150px;height:auto;color:#ffffff;font:700 22px ${FONT};"></td>
        <td align="right" style="font:600 12px ${FONT};color:rgba(255,255,255,0.6);letter-spacing:0.08em;text-transform:uppercase;">Launch. Grow. Scale.</td>
      </tr></table>
    </td></tr>
    <tr><td style="height:4px;line-height:4px;font-size:0;background:${C.orange};background-image:linear-gradient(90deg,${C.orange},${C.yellow});">&nbsp;</td></tr>
    <!-- Body -->
    <tr><td style="background:#ffffff;padding:34px 32px 30px;border-radius:0 0 22px 22px;border:1px solid ${C.line};border-top:0;">
      ${body}
    </td></tr>
    <!-- Footer -->
    <tr><td align="center" style="padding:24px 20px 0;font:13px/1.6 ${FONT};color:${C.muted};">
      <strong style="color:${C.charcoal};">ABWAYS</strong> &middot; Business Growth Agency<br>
      A brand of CINET IT Solutions Pvt. Ltd.
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;
}

const button = (href: string, label: string, primary = false) =>
  `<a href="${esc(href)}" style="display:inline-block;margin:0 8px 8px 0;padding:11px 20px;border-radius:999px;font:700 14px ${FONT};text-decoration:none;${
    primary ? `background:${C.orange};color:${C.navy};` : `background:${C.off};color:${C.navy};border:1px solid ${C.line};`
  }">${label}</a>`;

function rows(title: string, items: [string, string | undefined, string?][]) {
  const filled = items.filter(([, v]) => v);
  if (!filled.length) return "";
  return `
  <p style="margin:28px 0 10px;font:700 11px ${FONT};letter-spacing:0.12em;text-transform:uppercase;color:${C.orange};">${title}</p>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${C.line};border-radius:14px;border-collapse:separate;overflow:hidden;">
    ${filled
      .map(
        ([k, v, href], i) => `<tr>
      <td valign="top" style="width:34%;padding:12px 16px;background:${C.off};font:600 13px ${FONT};color:${C.muted};${i ? `border-top:1px solid ${C.line};` : ""}">${k}</td>
      <td valign="top" style="padding:12px 16px;font:14px/1.55 ${FONT};color:${C.navy};${i ? `border-top:1px solid ${C.line};` : ""}">${
        href ? `<a href="${esc(href)}" style="color:${C.navy};font-weight:600;">${esc(v!)}</a>` : nl2br(v!)
      }</td>
    </tr>`,
      )
      .join("")}
  </table>`;
}

const withProtocol = (u: string) => (/^https?:\/\//i.test(u) ? u : `https://${u}`);
const digits = (p: string) => p.replace(/[^\d+]/g, "");

/* ---------------- Team notification ---------------- */

export function teamEmail(lead: Lead, logoCid: string) {
  const t = typeOf(lead.enquiryType);
  const first = lead.fullName.split(/\s+/)[0];
  const wa = digits(lead.phone).replace(/^\+/, "");
  const subject = `New ${t.short}: ${lead.fullName} – ${lead.company}`;

  const body = `
  <table role="presentation" cellpadding="0" cellspacing="0"><tr>
    <td style="background:${t.color};border-radius:999px;padding:6px 14px;font:700 12px ${FONT};color:${C.navy};">${t.label}</td>
    <td style="padding-left:12px;font:13px ${FONT};color:${C.muted};">${esc(formatDate(lead.enquiryDate))}</td>
  </tr></table>

  <h1 style="margin:20px 0 4px;font:800 28px/1.2 ${FONT};color:${C.navy};letter-spacing:-0.02em;">${esc(lead.fullName)}</h1>
  <p style="margin:0;font:16px/1.5 ${FONT};color:${C.charcoal};">${esc(lead.company)}${lead.industry ? ` &middot; ${esc(lead.industry)}` : ""}</p>

  <!-- Challenge highlight -->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;">
    <tr><td style="background:${C.navy};border-radius:16px;padding:20px 22px;">
      <p style="margin:0 0 6px;font:700 11px ${FONT};letter-spacing:0.12em;text-transform:uppercase;color:${C.yellow};">Primary challenge</p>
      <p style="margin:0;font:16px/1.55 ${FONT};color:#ffffff;">${nl2br(lead.primaryChallenge)}</p>
    </td></tr>
  </table>

  <!-- Quick actions -->
  <div style="margin-top:22px;">
    ${button(`mailto:${lead.email}?subject=${encodeURIComponent(`Re: your ${t.label.toLowerCase()} with ABWAYS`)}`, `Reply to ${esc(first)}`, true)}
    ${button(`tel:${digits(lead.phone)}`, "Call")}
    ${wa.length >= 8 ? button(`https://wa.me/${wa}`, "WhatsApp") : ""}
  </div>

  ${rows("Contact", [
    ["Email", lead.email, `mailto:${lead.email}`],
    ["Phone", lead.phone, `tel:${digits(lead.phone)}`],
    ["Website", lead.website, lead.website ? withProtocol(lead.website) : undefined],
  ])}
  ${rows("Business", [
    ["Company", lead.company],
    ["Industry", lead.industry],
    ["Business stage", lead.businessStage],
  ])}
  ${rows("Requirement", [
    ["Enquiry type", t.label],
    ["Service", lead.serviceInterest],
    ["Monthly budget", lead.monthlyBudget],
    ["Additional info", lead.details],
  ])}
  ${rows("Source", [
    ["Landing page", lead.landingPage],
    ["Referrer", lead.referrer],
    ["UTM source", lead.utmSource],
    ["UTM medium", lead.utmMedium],
    ["UTM campaign", lead.utmCampaign],
  ])}

  <p style="margin:26px 0 0;font:13px/1.6 ${FONT};color:${C.muted};">Replying to this email goes straight to ${esc(lead.email)}.</p>`;

  const text = [
    `New ${t.label}`,
    formatDate(lead.enquiryDate),
    "",
    `Name: ${lead.fullName}`,
    `Company: ${lead.company}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone}`,
    lead.website && `Website: ${lead.website}`,
    `Industry: ${lead.industry}`,
    `Business stage: ${lead.businessStage}`,
    `Service: ${lead.serviceInterest}`,
    lead.monthlyBudget && `Monthly budget: ${lead.monthlyBudget}`,
    "",
    `Primary challenge:\n${lead.primaryChallenge}`,
    lead.details && `\nAdditional info:\n${lead.details}`,
    "",
    "Source",
    lead.landingPage && `Landing page: ${lead.landingPage}`,
    lead.referrer && `Referrer: ${lead.referrer}`,
    lead.utmSource && `UTM: ${[lead.utmSource, lead.utmMedium, lead.utmCampaign].filter(Boolean).join(" / ")}`,
  ]
    .filter((l): l is string => typeof l === "string" && l !== "")
    .join("\n");

  return { subject, html: shell({ preheader: `${lead.company} · ${lead.serviceInterest} · ${lead.primaryChallenge}`, body, logoCid }), text };
}

/* ---------------- Visitor confirmation ---------------- */

export function visitorEmail(lead: Lead, logoCid: string) {
  const t = typeOf(lead.enquiryType);
  const first = lead.fullName.split(/\s+/)[0];
  const subject = `We've received your ${t.label.toLowerCase()} request – ABWAYS`;

  const steps: [string, string][] = [
    ["We review your details", "Our team looks at your business, your goals and the challenge you shared."],
    ["We get in touch", "A member of the ABWAYS team contacts you to schedule the next step."],
    ["We map your growth path", "Together we identify where growth is being held back and what to do first."],
  ];

  const body = `
  <p style="margin:0;font:700 11px ${FONT};letter-spacing:0.12em;text-transform:uppercase;color:${C.orange};">${t.label}</p>
  <h1 style="margin:12px 0 0;font:800 30px/1.2 ${FONT};color:${C.navy};letter-spacing:-0.02em;">Thank you, ${esc(first)}.</h1>
  <p style="margin:14px 0 0;font:16px/1.65 ${FONT};color:${C.charcoal};">
    We've received your request for <strong>${esc(lead.company)}</strong>. Here's what happens next.
  </p>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;">
    ${steps
      .map(
        ([h, p], i) => `<tr>
      <td valign="top" style="width:44px;padding:0 0 18px;">
        <div style="width:34px;height:34px;border-radius:999px;text-align:center;font:800 14px/34px ${FONT};${
          i === 0 ? `background:${C.orange};color:${C.navy};` : i === 1 ? `background:${C.yellow};color:${C.navy};` : `background:${C.navy};color:${C.yellow};`
        }">${i + 1}</div>
      </td>
      <td valign="top" style="padding:4px 0 18px 6px;">
        <p style="margin:0;font:700 15px ${FONT};color:${C.navy};">${h}</p>
        <p style="margin:4px 0 0;font:14px/1.55 ${FONT};color:${C.muted};">${p}</p>
      </td>
    </tr>`,
      )
      .join("")}
  </table>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:8px;">
    <tr><td style="background:${C.off};border:1px solid ${C.line};border-radius:16px;padding:18px 20px;">
      <p style="margin:0 0 10px;font:700 11px ${FONT};letter-spacing:0.12em;text-transform:uppercase;color:${C.muted};">Your request</p>
      <p style="margin:0;font:14px/1.7 ${FONT};color:${C.navy};">
        <strong>Service:</strong> ${esc(lead.serviceInterest)}<br>
        <strong>Industry:</strong> ${esc(lead.industry)}<br>
        <strong>Challenge:</strong> ${nl2br(lead.primaryChallenge)}
      </p>
    </td></tr>
  </table>

  <p style="margin:24px 0 0;font:15px/1.65 ${FONT};color:${C.charcoal};">
    Want to add anything? Just reply to this email and it will reach our team.
  </p>
  <p style="margin:22px 0 0;font:15px/1.5 ${FONT};color:${C.navy};">
    Warm regards,<br><strong>Team ABWAYS</strong>
  </p>`;

  const text = [
    `Thank you, ${first}.`,
    "",
    `We've received your ${t.label.toLowerCase()} request for ${lead.company}. Here's what happens next:`,
    ...steps.map(([h, p], i) => `${i + 1}. ${h}: ${p}`),
    "",
    `Service: ${lead.serviceInterest}`,
    `Industry: ${lead.industry}`,
    `Challenge: ${lead.primaryChallenge}`,
    "",
    "Want to add anything? Just reply to this email.",
    "",
    "Warm regards,",
    "Team ABWAYS",
    "ABWAYS is a Business Growth Agency brand of CINET IT Solutions Pvt. Ltd.",
  ].join("\n");

  return { subject, html: shell({ preheader: `Thanks ${first}, here's what happens next.`, body, logoCid }), text };
}
