export interface SendTicketEmailInput {
  to: string;
  participantName: string;
  eventTitle: string;
  ticketNumber: string;
  registrationCode: string;
  downloadUrl?: string;
  pdfBytes?: Uint8Array;
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendTicketEmail(input: SendTicketEmailInput): Promise<{ sent: boolean; provider: string }> {
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'noreply@fest.example.com';
  const subject = `Your Ticket for ${input.eventTitle} (#${input.ticketNumber})`;

  const safeName = escapeHtml(input.participantName);
  const safeTitle = escapeHtml(input.eventTitle);
  const safeRegCode = escapeHtml(input.registrationCode);
  const safeTicketNum = escapeHtml(input.ticketNumber);
  const safeDownloadUrl = input.downloadUrl ? escapeHtml(input.downloadUrl) : null;

  const html = `
    <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color: #18181b;">
      <h2 style="color: #e85926;">Ignitia 2026 — Registration Confirmed</h2>
      <p>Hi ${safeName},</p>
      <p>Your registration for <strong>${safeTitle}</strong> is confirmed.</p>
      <p><strong>Registration ID:</strong> ${safeRegCode}<br/>
         <strong>Ticket Number:</strong> ${safeTicketNum}</p>
      ${
        safeDownloadUrl
          ? `<p><a href="${safeDownloadUrl}" style="display: inline-block; padding: 10px 18px; background: #e85926; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: 600;">Download Your PDF Ticket</a></p>`
          : `<p>Your official PDF ticket with your unique entry QR code is attached to this email. Please present it at the venue.</p>`
      }
      <p style="font-size: 12px; color: #71717a;">Do not share your QR code with anyone. It is valid for single entry only.</p>
    </div>
  `;

  // 1. HTTPS Email Relay (Cloudflare Workers compatible)
  const webhookUrl = process.env.EMAIL_HTTPS_WEBHOOK_URL;
  if (webhookUrl) {
    const attachments = input.pdfBytes
      ? [
          {
            filename: `ticket-${input.ticketNumber}.pdf`,
            content:
              typeof Buffer !== 'undefined'
                ? Buffer.from(input.pdfBytes).toString('base64')
                : btoa(String.fromCharCode(...input.pdfBytes)),
            contentType: 'application/pdf',
          },
        ]
      : [];

    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(process.env.EMAIL_HTTPS_API_KEY
          ? { Authorization: `Bearer ${process.env.EMAIL_HTTPS_API_KEY}` }
          : {}),
      },
      body: JSON.stringify({
        from,
        to: input.to,
        subject,
        html,
        ...(attachments.length > 0 ? { attachments } : {}),
      }),
    });

    if (!res.ok) {
      throw new Error(`HTTPS email relay failed with status ${res.status}`);
    }
    return { sent: true, provider: 'https-relay' };
  }

  // 2. Safe dev fallback when HTTPS email relay is not configured
  console.warn(`[mailer] Email not sent (configure EMAIL_HTTPS_WEBHOOK_URL for Workers/Gmail relay) for ${input.to}`);
  return { sent: false, provider: 'unconfigured' };
}
