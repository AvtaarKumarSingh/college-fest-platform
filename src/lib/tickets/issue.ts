/**
 * Ignitia 2027 — PSIT Kanpur Fest Platform
 * Author: Pranjal Yadav (github.com/pranjal2410719) · Team Braynix (braynix.in)
 */

import crypto from 'crypto';
import { createServiceClient } from '../supabase/server';
import { decryptPII, generateRandomToken, sha256Hex } from '../crypto';
import { sendTicketEmail } from '../email/mailer';

interface DecryptedParticipant {
  fullName: string;
  email: string;
  rollNumber: string;
  department: string;
  academicYear: string;
  phone?: string;
}

export function signTicketDownloadToken(ticketId: string): string {
  const secret =
    process.env.TICKET_DOWNLOAD_SECRET ||
    process.env.RAZORPAY_KEY_SECRET ||
    'dev-ticket-download-secret';
  return crypto.createHmac('sha256', secret).update(ticketId).digest('hex');
}

export async function issueAndEmailTicket(registrationId: string): Promise<{
  ticketNumber: string;
  emailSent: boolean;
}> {
  const supabase = createServiceClient();

  // Check if ticket already exists (idempotent)
  const { data: existingTicket } = await supabase
    .from('tickets')
    .select('id, ticket_number, email_sent_at')
    .eq('registration_id', registrationId)
    .maybeSingle();

  if (existingTicket) {
    if (existingTicket.email_sent_at) {
      return {
        ticketNumber: existingTicket.ticket_number,
        emailSent: true,
      };
    }

    // F-05: Ticket exists but email_sent_at is null -> retry sending email
    const { data: reg } = await supabase
      .from('registrations')
      .select('registration_code, events(title)')
      .eq('id', registrationId)
      .single();

    const { data: pData } = await supabase
      .from('participant_data')
      .select('encrypted_payload, iv, auth_tag')
      .eq('registration_id', registrationId)
      .single();

    if (reg && pData) {
      const participant = await decryptPII<DecryptedParticipant>(
        pData.encrypted_payload,
        pData.iv,
        pData.auth_tag
      );
      const eventInfo = Array.isArray(reg.events) ? reg.events[0] : reg.events;
      const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
      const token = signTicketDownloadToken(existingTicket.id);
      const downloadUrl = `${appUrl}/api/tickets/${existingTicket.id}/download?token=${token}`;

      let emailSent = false;
      try {
        const mailRes = await sendTicketEmail({
          to: participant.email,
          participantName: participant.fullName,
          eventTitle: eventInfo?.title ?? 'Fest Event',
          ticketNumber: existingTicket.ticket_number,
          registrationCode: reg.registration_code,
          downloadUrl,
        });
        emailSent = mailRes.sent;
        if (emailSent) {
          await supabase
            .from('tickets')
            .update({ email_sent_at: new Date().toISOString() })
            .eq('id', existingTicket.id);
        }
      } catch (err) {
        console.error('[issueAndEmailTicket] Email retry failed:', err);
      }

      return {
        ticketNumber: existingTicket.ticket_number,
        emailSent,
      };
    }

    return {
      ticketNumber: existingTicket.ticket_number,
      emailSent: false,
    };
  }

  // Fetch registration, event, and encrypted participant data
  const { data: reg, error: regErr } = await supabase
    .from('registrations')
    .select('id, registration_code, event_id, team_name, status, events(title)')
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

  const { data: insertedTicket, error: insertErr } = await supabase
    .from('tickets')
    .insert({
      registration_id: registrationId,
      event_id: reg.event_id,
      ticket_number: ticketNumber,
      qr_token_hash: qrTokenHash,
      status: 'active',
    })
    .select('id')
    .single();

  if (insertErr || !insertedTicket) {
    throw new Error(`Failed to create ticket: ${insertErr?.message ?? 'unknown error'}`);
  }

  const eventInfo = Array.isArray(reg.events) ? reg.events[0] : reg.events;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const token = signTicketDownloadToken(insertedTicket.id);
  const downloadUrl = `${appUrl}/api/tickets/${insertedTicket.id}/download?token=${token}`;

  let emailSent = false;
  try {
    const mailRes = await sendTicketEmail({
      to: participant.email,
      participantName: participant.fullName,
      eventTitle: eventInfo?.title ?? 'Fest Event',
      ticketNumber,
      registrationCode: reg.registration_code,
      downloadUrl,
    });
    emailSent = mailRes.sent;
    if (emailSent) {
      await supabase
        .from('tickets')
        .update({ email_sent_at: new Date().toISOString() })
        .eq('id', insertedTicket.id);
    }
  } catch (err) {
    console.error('[issueAndEmailTicket] Email delivery failed:', err);
  }

  return {
    ticketNumber,
    emailSent,
  };
}
