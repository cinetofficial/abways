// Sends enquiry emails over SMTP. Server-only: imported from the contact form's server action.
import path from "node:path";
import { mkdir, writeFile } from "node:fs/promises";
import nodemailer, { type Transporter } from "nodemailer";
import { teamEmail, visitorEmail, type Lead } from "./templates";

const LOGO_CID = "abways-logo";
const logo = { filename: "abways.png", path: path.join(process.cwd(), "public", "logo-wordmark-light.png"), cid: LOGO_CID };

// Strip line breaks from anything that ends up in a header.
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

function config() {
  const env = process.env;
  const host = env.SMTP_HOST;
  if (!host) return null;
  const port = Number(env.SMTP_PORT ?? 587);
  return {
    transport: {
      host,
      port,
      secure: env.SMTP_SECURE ? env.SMTP_SECURE === "true" : port === 465,
      auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS ?? "" } : undefined,
    },
    from: env.MAIL_FROM ?? env.SMTP_USER ?? "",
    to: (env.MAIL_TO ?? "").split(",").map((s) => s.trim()).filter(Boolean),
    autoReply: env.MAIL_AUTOREPLY !== "false",
  };
}

let cached: Transporter | undefined;

export type MailResult = { sent: boolean; preview?: string };

/** Email the team about a new lead, then send the visitor a confirmation. */
export async function sendEnquiryEmails(lead: Lead): Promise<MailResult> {
  const team = teamEmail(lead, LOGO_CID);
  const visitor = visitorEmail(lead, LOGO_CID);
  const cfg = config();

  if (!cfg) {
    // Not configured: in development write previews to disk so the templates can be checked.
    if (process.env.NODE_ENV === "production") throw new Error("SMTP is not configured (set SMTP_HOST, MAIL_FROM and MAIL_TO).");
    const dir = path.join(process.cwd(), ".email-previews");
    await mkdir(dir, { recursive: true });
    const stamp = Date.now();
    const fix = (h: string) => h.replaceAll(`cid:${LOGO_CID}`, "/logo-wordmark-light.png");
    await writeFile(path.join(dir, `${stamp}-team.html`), fix(team.html));
    await writeFile(path.join(dir, `${stamp}-visitor.html`), fix(visitor.html));
    console.info(`[enquiry] SMTP not configured. Email previews written to .email-previews/${stamp}-*.html`);
    return { sent: false, preview: dir };
  }
  if (!cfg.from || !cfg.to.length) throw new Error("MAIL_FROM and MAIL_TO must be set.");

  cached ??= nodemailer.createTransport(cfg.transport);

  await cached.sendMail({
    from: cfg.from,
    to: cfg.to,
    replyTo: { name: oneLine(lead.fullName), address: lead.email },
    subject: oneLine(team.subject),
    html: team.html,
    text: team.text,
    attachments: [logo],
  });

  if (cfg.autoReply) {
    // The lead is already with the team, so a failed confirmation must not fail the form.
    try {
      await cached.sendMail({
        from: cfg.from,
        to: { name: oneLine(lead.fullName), address: lead.email },
        replyTo: cfg.to[0],
        subject: oneLine(visitor.subject),
        html: visitor.html,
        text: visitor.text,
        attachments: [logo],
      });
    } catch (e) {
      console.error("[enquiry] confirmation email failed", e);
    }
  }
  return { sent: true };
}
