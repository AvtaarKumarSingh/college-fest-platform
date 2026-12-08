/**
 * Ignitia 2027 — PSIT Kanpur Fest Platform
 * Author: Pranjal Yadav (github.com/pranjal2410719) · Team Braynix (braynix.in)
 */

import { createServiceClient } from '../supabase/server';
import { decryptPII, generateRandomToken, sha256Hex } from '../crypto';
import { generateTicketPdfBytes } from '../pdf/ticket';
import { sendTicketEmail } from '../email/mailer';

interface DecryptedParticipant {
  fullName: string;
  email: string;
  rollNumber: string;
  department: string;
  academicYear: string;
  phone?: string;
}

export async function issueAndEmailTicket(registrationId: string): Promise<{
  ticketNumber: string;
  emailSent: boolean;
  pdfBase64?: string;
}> {
  const supabase = createServiceClient();

  // Check if ticket already exists (idempotent)
  const { data: existingTicket } = await supabase
    .from('tickets')
    .select('id, ticket_number, email_sent_at')
    .eq('registration_id', registrationId)
    .maybeSingle();

  if (existingTicket) {
    return {
      ticketNumber: existingTicket.ticket_number,
      emailSent: Boolean(existingTicket.email_sent_at),
    };
  }

  // Fetch registration, event, and encrypted participant data
  const { data: reg, error: regErr } = await supabase
    .from('registrations')
    .select('id, registration_code, event_id, team_name, status, events(title, venue, start_time)')
    .eq('id', registrationId)
    .single();

  if (regErr || !reg) {
    throw new Error('Registration not found');
  }

  const { data: pData, error: pErr } = await supabase
    .from('participant_data')
    .select('encrypted_payload, iv, auth_tag')
    .eq('registration_id', registrationId)
    .single();

  if (pErr || !pData) {
    throw new Error('Participant data not found');
  }

  const participant = await decryptPII<DecryptedParticipant>(
    pData.encrypted_payload,
    pData.iv,
    pData.auth_tag
  );

  // Generate cryptographically random QR token; store only its SHA-256 hash
  const rawQrToken = generateRandomToken(32);
  const qrTokenHash = await sha256Hex(rawQrToken);
  const ticketNumber = `IGN-${registrationId.slice(0, 6).toUpperCase()}-${generateRandomToken(2).toUpperCase()}`;

  const { error: insertErr } = await supabase.from('tickets').insert({
    registration_id: registrationId,
    event_id: reg.event_id,
    ticket_number: ticketNumber,
    qr_token_hash: qrTokenHash,
    status: 'active',
  });

  if (insertErr) {
    throw new Error(`Failed to create ticket: ${insertErr.message}`);
  }

  const eventInfo = Array.isArray(reg.events) ? reg.events[0] : reg.events;
  const eventDate = eventInfo?.start_time
    ? new Date(eventInfo.start_time).toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    : 'TBA';

  // Generate PDF in memory (never stored in DB or disk)
  const pdfBytes = await generateTicketPdfBytes({
    ticketNumber,
    registrationCode: reg.registration_code,
    participantName: participant.fullName,
    eventTitle: eventInfo?.title ?? 'Fest Event',
    eventVenue: eventInfo?.venue ?? 'Main Campus',
    eventDateTime: eventDate,
    teamName: reg.team_name,
    qrToken: rawQrToken,
  });

  let emailSent = false;
  try {
    const mailRes = await sendTicketEmail({
      to: participant.email,
      participantName: participant.fullName,
      eventTitle: eventInfo?.title ?? 'Fest Event',
      ticketNumber,
      registrationCode: reg.registration_code,
      pdfBytes,
    });
    emailSent = mailRes.sent;
    if (emailSent) {
      await supabase
        .from('tickets')
        .update({ email_sent_at: new Date().toISOString() })
        .eq('ticket_number', ticketNumber);
    }
  } catch (err) {
    console.error('[issueAndEmailTicket] Email delivery failed:', err);
  }

  return {
    ticketNumber,
    emailSent,
    pdfBase64: Buffer.from(pdfBytes).toString('base64'),
  };
}
