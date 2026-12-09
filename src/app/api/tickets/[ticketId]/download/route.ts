import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { createServiceClient } from '@/lib/supabase/server';
import { decryptPII } from '@/lib/crypto';
import { generateTicketPdfBytes } from '@/lib/pdf/ticket';
import { signTicketDownloadToken } from '@/lib/tickets/issue';

interface DecryptedParticipant {
  fullName: string;
  email: string;
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ ticketId: string }> }
) {
  try {
    const { ticketId } = await context.params;
    const token = req.nextUrl.searchParams.get('token')?.trim();

    if (!ticketId || !token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const expectedToken = signTicketDownloadToken(ticketId);
    const expectedBuf = Buffer.from(expectedToken, 'utf8');
    const actualBuf = Buffer.from(token, 'utf8');

    const isValidToken =
      expectedBuf.length === actualBuf.length &&
      crypto.timingSafeEqual(expectedBuf, actualBuf);

    if (!isValidToken) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const supabase = createServiceClient();

    const { data: ticket, error: ticketErr } = await supabase
      .from('tickets')
      .select('id, ticket_number, registration_id, status')
      .eq('id', ticketId)
      .single();

    if (ticketErr || !ticket) {
      return NextResponse.json({ error: 'Ticket not found' }, { status: 404 });
    }

    const { data: reg, error: regErr } = await supabase
      .from('registrations')
      .select('id, registration_code, team_name, events(title, venue, start_time)')
      .eq('id', ticket.registration_id)
      .single();

    if (regErr || !reg) {
      return NextResponse.json({ error: 'Registration not found' }, { status: 404 });
    }

    const { data: pData, error: pErr } = await supabase
      .from('participant_data')
      .select('encrypted_payload, iv, auth_tag')
      .eq('registration_id', ticket.registration_id)
      .single();

    if (pErr || !pData) {
      return NextResponse.json({ error: 'Participant data not found' }, { status: 404 });
    }

    const participant = await decryptPII<DecryptedParticipant>(
      pData.encrypted_payload,
      pData.iv,
      pData.auth_tag
    );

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
      qrToken: ticket.ticket_number,
    });

    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="ticket-${ticket.ticket_number}.pdf"`,
        'Cache-Control': 'private, max-age=3600',
      },
    });
  } catch (err) {
    console.error('[GET /api/tickets/[ticketId]/download]', err);
    return NextResponse.json({ error: 'Failed to generate ticket PDF' }, { status: 500 });
  }
}
