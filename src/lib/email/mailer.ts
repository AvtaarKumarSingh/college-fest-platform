export interface SendTicketEmailInput {
  to: string;
  participantName: string;
  eventTitle: string;
  ticketNumber: string;
  registrationCode: string;
  pdfBytes: Uint8Array;
}

export async function sendTicketEmail(input: SendTicketEmailInput): Promise<{ sent: boolean; provider: string }> {
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'noreply@fest.example.com';
  const subject = `Your Ticket for ${input.eventTitle} (#${input.ticketNumber})`;
  const html = `
    <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color: #18181b;">
      <h2 style="color: #e85926;">Ignitia 2026 — Registration Confirmed</h2>
      <p>Hi ${input.participantName},</p>
      <p>Your registration for <strong>${input.eventTitle}</strong> is confirmed.</p>
      <p><strong>Registration ID:</strong> ${input.registrationCode}<br/>
         <strong>Ticket Number:</strong> ${input.ticketNumber}</p>
      <p>Your official PDF ticket with your unique entry QR code is attached to this email. Please present it at the venue.</p>
      <p style="font-size: 12px; color: #71717a;">Do not share your QR code with anyone. It is valid for single entry only.</p>
    </div>
  `;

  // 1. HTTPS Email Relay (Cloudflare Workers compatible)
  const webhookUrl = process.env.EMAIL_HTTPS_WEBHOOK_URL;
  if (webhookUrl) {
    const base64Pdf =
      typeof Buffer !== 'undefined'
        ? Buffer.from(input.pdfBytes).toString('base64')
        : btoa(String.fromCharCode(...input.pdfBytes));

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
        attachments: [
          {
            filename: `ticket-${input.ticketNumber}.pdf`,
            content: base64Pdf,
            contentType: 'application/pdf',
          },
        ],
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
