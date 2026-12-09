import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createServiceClient } from '@/lib/supabase/server';
import { decryptPII, generateRandomToken, sha256Hex } from '@/lib/crypto';
import { checkRateLimit } from '@/lib/rate-limit';
import { generateTicketPdfBytes } from '@/lib/pdf/ticket';
import { sendTicketEmail } from '@/lib/email/mailer';

const recoverSchema = z.object({
  email: z.string().email(),
  registrationCode: z.string().min(4).max(32),
});

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('cf-connecting-ip') ?? 'unknown';
    const rl = checkRateLimit(`recover:${ip}`, 5, 60_000);
    if (!rl.allowed) {
      return NextResponse.json({ error: 'Too many recovery attempts. Please wait.' }, { status: 429 });
    }

    const body = await req.json();
    const parsed = recoverSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Valid email and registration code are required' }, { status: 400 });
    }

    const emailHash = await sha256Hex(parsed.data.email);
    const supabase = createServiceClient();

    const { data: reg } = await supabase
      .from('registrations')
      .select('id, registration_code, team_name, status, events(title, venue, start_time)')
      .eq('registration_code', parsed.data.registrationCode.trim().toUpperCase())
      .eq('email_hash', emailHash)
      .maybeSingle();

    if (!reg || reg.status !== 'confirmed') {
      return NextResponse.json(
        { error: 'No confirmed registration found matching that email and code.' },
        { status: 404 }
      );
    }

    const { data: ticket } = await supabase
      .from('tickets')
      .select('id, ticket_number, status')
      .eq('registration_id', reg.id)
      .maybeSingle();

    if (!ticket || ticket.status !== 'active') {
      return NextResponse.json(
        { error: 'Ticket is either not issued, already used, or revoked.' },
        { status: 400 }
      );
    }

    const { data: pData } = await supabase
      .from('participant_data')
      .select('encrypted_payload, iv, auth_tag')
      .eq('registration_id', reg.id)
      .single();

    if (!pData) {
      return NextResponse.json({ error: 'Participant record missing' }, { status: 500 });
    }

    const participant = await decryptPII<{ fullName: string; email: string }>(
      pData.encrypted_payload,
      pData.iv,
      pData.auth_tag
    );

    // Rotate QR token on recovery so old lost QR cannot be abused
    const newQrToken = generateRandomToken(32);
    const newQrHash = await sha256Hex(newQrToken);

    await supabase
      .from('tickets')
      .update({ qr_token_hash: newQrHash })
      .eq('id', ticket.id);

    const eventInfo = Array.isArray(reg.events) ? reg.events[0] : reg.events;
    const eventDate = eventInfo?.start_time
      ? new Date(eventInfo.start_time).toLocaleString('en-IN', {
          dateStyle: 'medium',
          timeStyle: 'short',
        })
      : 'TBA';

    const pdfBytes = await generateTicketPdfBytes({
      ticketNumber: ticket.ticket_number,
      registrationCode: reg.registration_code,
      participantName: participant.fullName,
      eventTitle: eventInfo?.title ?? 'Fest Event',
      eventVenue: eventInfo?.venue ?? 'Main Campus',
      eventDateTime: eventDate,
      teamName: reg.team_name,
      qrToken: newQrToken,
    });

    let emailSent = false;
    try {
      const mailRes = await sendTicketEmail({
        to: participant.email,
        participantName: participant.fullName,
        eventTitle: eventInfo?.title ?? 'Fest Event',
        ticketNumber: ticket.ticket_number,
        registrationCode: reg.registration_code,
        pdfBytes,
      });
      emailSent = mailRes.sent;
    } catch (mailErr) {
      console.error('[POST /api/tickets/recover] email error:', mailErr);
    }

    const pdfBase64 = Buffer.from(pdfBytes).toString('base64');
    const filename = `ticket-${ticket.ticket_number}.pdf`;

    return NextResponse.json({
      recovered: true,
      emailSent,
      ticketNumber: ticket.ticket_number,
      filename,
      pdfBase64,
      message: emailSent
        ? 'Your PDF ticket is ready to download and has also been emailed to you.'
        : 'Your PDF ticket has been regenerated and is ready to download.',
    });
  } catch (err) {
    console.error('[POST /api/tickets/recover]', err);
    return NextResponse.json({ error: 'Ticket recovery failed' }, { status: 500 });
  }
}
