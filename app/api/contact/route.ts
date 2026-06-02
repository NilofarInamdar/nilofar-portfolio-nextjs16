import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(req: NextRequest) {
  const { name, email, message, subject } = await req.json();

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email and message are required." },
      { status: 400 }
    );
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return NextResponse.json(
      { error: "Invalid email address." },
      { status: 400 }
    );
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: "niloinamdar156@gmail.com",
      pass: "tbfekigkniclunnq",
    },
  });

  const safeName    = esc(name);
  const safeEmail   = esc(email);
  const safeSubject = subject ? esc(subject) : "";
  const safeMsg     = esc(message).replace(/\n/g, "<br>");
  const replySubject = subject ? `Re: ${subject}` : `Re: Your message`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#060d1a;font-family:'Segoe UI',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 16px;">
  <tr><td align="center">
  <table width="560" cellpadding="0" cellspacing="0" style="background:#0b1626;border-radius:18px;overflow:hidden;border:1px solid rgba(56,189,248,0.18);max-width:100%;">

    <!-- ── HEADER ── -->
    <tr>
      <td style="background:linear-gradient(135deg,#0284c7 0%,#6366f1 100%);padding:28px 36px;">
        <table width="100%" cellpadding="0" cellspacing="0"><tr>
          <td>
            <div style="font-size:26px;font-weight:900;color:#fff;letter-spacing:-0.5px;font-family:'Segoe UI',sans-serif;">NI.</div>
            <div style="color:rgba(255,255,255,0.7);font-size:11px;letter-spacing:2.5px;text-transform:uppercase;margin-top:3px;">PORTFOLIO &middot; NEW MESSAGE</div>
          </td>
          <td align="right">
            <div style="background:rgba(255,255,255,0.18);border-radius:50px;padding:7px 16px;font-size:12px;color:#fff;white-space:nowrap;display:inline-block;">
              &#128235; Contact Form
            </div>
          </td>
        </tr></table>
      </td>
    </tr>

    <!-- ── BODY ── -->
    <tr>
      <td style="padding:36px 36px 28px;">
        <p style="color:#94a3b8;font-size:14px;margin:0 0 22px;line-height:1.6;">
          You received a new message through your portfolio contact form.
        </p>

        <!-- Sender info -->
        <table width="100%" cellpadding="0" cellspacing="0"
          style="background:rgba(56,189,248,0.06);border:1px solid rgba(56,189,248,0.18);border-radius:12px;margin-bottom:24px;">
          <tr><td style="padding:22px 24px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="vertical-align:top;padding-bottom:14px;width:50%;">
                  <div style="color:#475569;font-size:10px;letter-spacing:2px;text-transform:uppercase;margin-bottom:5px;">From</div>
                  <div style="color:#e2e8f0;font-size:15px;font-weight:600;">${safeName}</div>
                </td>
                <td style="vertical-align:top;padding-bottom:14px;">
                  <div style="color:#475569;font-size:10px;letter-spacing:2px;text-transform:uppercase;margin-bottom:5px;">Reply to</div>
                  <a href="mailto:${safeEmail}" style="color:#38bdf8;font-size:14px;text-decoration:none;">${safeEmail}</a>
                </td>
              </tr>
              ${safeSubject ? `
              <tr>
                <td colspan="2">
                  <div style="color:#475569;font-size:10px;letter-spacing:2px;text-transform:uppercase;margin-bottom:5px;">Subject</div>
                  <div style="color:#e2e8f0;font-size:14px;">${safeSubject}</div>
                </td>
              </tr>` : ""}
            </table>
          </td></tr>
        </table>

        <!-- Message -->
        <div style="color:#475569;font-size:10px;letter-spacing:2px;text-transform:uppercase;margin-bottom:12px;">Message</div>
        <div style="background:rgba(255,255,255,0.04);border-left:3px solid #38bdf8;border-radius:0 10px 10px 0;padding:18px 22px;color:#cbd5e1;font-size:14px;line-height:1.9;">
          ${safeMsg}
        </div>

        <!-- CTA -->
        <div style="text-align:center;margin-top:32px;">
          <a href="mailto:${safeEmail}?subject=${encodeURIComponent(replySubject)}"
            style="display:inline-block;background:linear-gradient(135deg,#0284c7,#0ea5e9);color:#fff;font-weight:700;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;padding:14px 30px;border-radius:10px;text-decoration:none;">
            Reply to ${safeName} &rarr;
          </a>
        </div>
      </td>
    </tr>

    <!-- ── FOOTER ── -->
    <tr>
      <td style="padding:18px 36px 22px;border-top:1px solid rgba(255,255,255,0.06);">
        <p style="color:#1e3a4a;font-size:11px;margin:0;text-align:center;line-height:1.6;">
          Sent via <strong style="color:#1e3a5f;">Nilofar Inamdar&rsquo;s portfolio</strong> contact form &middot; Do not reply to this notification directly.
        </p>
      </td>
    </tr>

  </table>
  </td></tr>
</table>
</body>
</html>`;

  const mailData = {
    subject: subject
      ? `[Portfolio] ${subject}`
      : `[Portfolio] New message from ${name}`,
    to: "niloinamdar156@gmail.com",
    from: `"Nilofar Portfolio" <niloinamdar156@gmail.com>`,
    replyTo: email,
    html,
  };

  try {
    await transporter.sendMail(mailData);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("SMTP Error:", err);
    return NextResponse.json(
      { error: "Failed to send email. Please try again." },
      { status: 500 }
    );
  }
}
