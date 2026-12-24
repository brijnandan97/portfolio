import { Resend } from "resend";
import { NextRequest } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  budget?: string;
  country?: string;
  message?: string;
};

function escapeHtml(input: string) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: NextRequest) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const name = (payload.name ?? "").trim();
  const email = (payload.email ?? "").trim();
  const phone = (payload.phone ?? "").trim();
  const message = (payload.message ?? "").trim();
  const projectType = (payload.projectType ?? "").trim();
  const budget = (payload.budget ?? "").trim();
  const country = (payload.country ?? "").trim();

  if (!name || !email || !phone || !message) {
    return Response.json(
      { error: "Name, email, phone, and message are required." },
      { status: 400 }
    );
  }
  if (!isEmail(email)) {
    return Response.json({ error: "Please provide a valid email." }, { status: 400 });
  }
  // Loose phone check — at least 6 digits anywhere in the string
  const digitCount = (phone.match(/\d/g) ?? []).length;
  if (digitCount < 6) {
    return Response.json({ error: "Please provide a valid phone number." }, { status: 400 });
  }
  if (message.length > 5000 || name.length > 200 || phone.length > 40) {
    return Response.json({ error: "One of the fields is too long." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL ?? "brijnandan9711@gmail.com";
  // Default to Resend's sandbox sender — works without domain verification.
  // Switch to contact@brijsingla.dev once brijsingla.dev is verified in Resend.
  const fromEmail = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";

  if (!apiKey || apiKey === "your-resend-api-key-here") {
    console.error("[/api/contact] RESEND_API_KEY is missing or is the placeholder value. Set it in .env.local and restart the dev server.");
    return Response.json(
      { error: "Email service is not configured yet. Please reach out via email directly." },
      { status: 503 }
    );
  }

  const subject = `New inquiry · ${name}${projectType ? ` · ${projectType}` : ""}`;
  const now = new Date();
  const receivedAt = now.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });

  const metaRow = (label: string, value: string, href?: string) => `
    <tr>
      <td style="padding:12px 0; width:130px; vertical-align:top; font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace; font-size:11px; letter-spacing:0.12em; text-transform:uppercase; color:#8a8a8a;">${label}</td>
      <td style="padding:12px 0; vertical-align:top; font-size:16px; color:#141414;">
        ${href ? `<a href="${href}" style="color:#000000; text-decoration:none; border-bottom:1px solid #141414;">${value}</a>` : value}
      </td>
    </tr>`;

  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0; padding:0; background:#f0f0f0; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif; color:#141414;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f0f0f0; padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px; width:100%; background:#ffffff; border:1px solid #e5e5e5;">

        <!-- Header (black band with viewfinder brackets) -->
        <tr><td style="background:#000000; padding:40px 32px 36px; position:relative;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td style="color:#ffffff; font-size:24px; font-weight:700; letter-spacing:-0.02em;">brij<span style="color:#ffffff;">.</span></td>
              <td align="right" style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:10px; letter-spacing:0.18em; text-transform:uppercase; color:rgba(255,255,255,0.65);">
                <span style="display:inline-block; width:6px; height:6px; background:#ffffff; border-radius:50%; margin-right:8px; vertical-align:middle;"></span>REC · INQUIRY
              </td>
            </tr>
          </table>
          <div style="height:40px;"></div>
          <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:11px; letter-spacing:0.2em; text-transform:uppercase; color:rgba(255,255,255,0.6); margin-bottom:12px;">New project inquiry</div>
          <div style="font-size:36px; font-weight:800; letter-spacing:-0.025em; line-height:1.05; color:#ffffff;">Someone wants to work with you<span style="color:#ffffff;">.</span></div>
        </td></tr>

        <!-- Meta table -->
        <tr><td style="padding:28px 32px 8px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
            <tbody>
              ${metaRow("From", `<strong style="color:#000000;">${escapeHtml(name)}</strong>`)}
              ${metaRow("Email", escapeHtml(email), `mailto:${escapeHtml(email)}`)}
              ${phone ? metaRow("Phone", escapeHtml(phone), `tel:${escapeHtml(phone.replace(/\s+/g, ""))}`) : ""}
              ${projectType ? metaRow("Project", escapeHtml(projectType)) : ""}
              ${country ? metaRow("Country", escapeHtml(country)) : ""}
              ${budget ? metaRow("Budget", escapeHtml(budget)) : ""}
              ${metaRow("Received", receivedAt)}
            </tbody>
          </table>
        </td></tr>

        <!-- Divider -->
        <tr><td style="padding:16px 32px 0;"><div style="border-top:1px solid #e5e5e5;"></div></td></tr>

        <!-- Message body -->
        <tr><td style="padding:24px 32px 32px;">
          <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:11px; letter-spacing:0.12em; text-transform:uppercase; color:#8a8a8a; margin-bottom:14px;">Message</div>
          <div style="font-size:16px; line-height:1.65; color:#141414; white-space:pre-wrap; padding:20px; background:#fafafa; border-left:3px solid #000000;">${escapeHtml(message)}</div>
        </td></tr>

        <!-- CTAs -->
        <tr><td style="padding:0 32px 36px;">
          <table role="presentation" cellpadding="0" cellspacing="0">
            <tr>
              <td style="padding-right:8px;">
                <a href="mailto:${escapeHtml(email)}?subject=${encodeURIComponent(`Re: your inquiry — ${name}`)}" style="display:inline-block; background:#000000; color:#ffffff; padding:12px 22px; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif; font-weight:600; font-size:13px; letter-spacing:0.06em; text-transform:uppercase; text-decoration:none; border-radius:0;">Reply</a>
              </td>
              ${phone ? `<td style="padding-right:8px;">
                <a href="tel:${escapeHtml(phone.replace(/\s+/g, ""))}" style="display:inline-block; background:#ffffff; color:#000000; padding:12px 22px; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif; font-weight:600; font-size:13px; letter-spacing:0.06em; text-transform:uppercase; text-decoration:none; border:1px solid #000000; border-radius:0;">Call</a>
              </td>` : ""}
            </tr>
          </table>
        </td></tr>

        <!-- Footer -->
        <tr><td style="background:#fafafa; padding:20px 32px; border-top:1px solid #e5e5e5;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:10px; letter-spacing:0.14em; text-transform:uppercase; color:#8a8a8a;">
                Sent from brijsingla.dev · contact form
              </td>
              <td align="right" style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:10px; letter-spacing:0.14em; text-transform:uppercase; color:#8a8a8a;">
                BS<span style="color:#000000;">.</span>
              </td>
            </tr>
          </table>
        </td></tr>

      </table>

      <!-- Tiny legal under the card -->
      <div style="max-width:600px; margin:16px auto 0; padding:0 16px; font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:10px; letter-spacing:0.1em; color:#999999; text-transform:uppercase;">
        You're receiving this because a visitor submitted the contact form at brijsingla.dev
      </div>
    </td></tr>
  </table>
</body></html>`;
  const text = [
    `New project inquiry from ${name} <${email}>`,
    phone ? `Phone: ${phone}` : "",
    projectType ? `Project type: ${projectType}` : "",
    country ? `Country: ${country}` : "",
    budget ? `Budget: ${budget}` : "",
    "",
    "Message:",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: `Brij Singla Portfolio <${fromEmail}>`,
      to: [toEmail],
      replyTo: email,
      subject,
      html,
      text,
    });

    if (error) {
      console.error("[/api/contact] Resend error:", error);
      // Common cause: from-address domain not verified in Resend.
      const hint =
        /domain|verify|not.*verified|forbidden/i.test(error.message ?? "")
          ? " (Hint: verify your sending domain in Resend, or use onboarding@resend.dev.)"
          : "";
      return Response.json(
        { error: (error.message ?? "Failed to send email.") + hint },
        { status: 502 }
      );
    }

    console.log(`[/api/contact] Email sent to ${toEmail} (id: ${data?.id})`);
    return Response.json({ ok: true, id: data?.id });
  } catch (err) {
    console.error("Contact API error:", err);
    const msg = err instanceof Error ? err.message : "Failed to send email.";
    return Response.json({ error: msg }, { status: 500 });
  }
}
