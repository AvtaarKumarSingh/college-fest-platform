import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireStaffRole, AuthError } from '@/lib/auth';
import { createServiceClient } from '@/lib/supabase/server';
import { sha256Hex } from '@/lib/crypto';

const verifySchema = z.object({
  qrToken: z.string().min(10),
  eventId: z.string().uuid(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = verifySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ status: 'invalid', message: 'Invalid QR payload' }, { status: 400 });
    }

    const staff = await requireStaffRole(
      ['volunteer', 'club_coordinator', 'super_admin'],
      parsed.data.eventId
    );

    const qrHash = await sha256Hex(parsed.data.qrToken.trim());
    const supabase = createServiceClient();

    const { data: ticket } = await supabase
      .from('tickets')
      .select('id, ticket_number, event_id, status, registration_id, registrations(status, registration_code, team_name)')
      .eq('qr_token_hash', qrHash)
      .maybeSingle();

    if (!ticket) {
      return NextResponse.json({ status: 'invalid', message: 'Ticket not recognized' }, { status: 404 });
    }

    if (ticket.event_id !== parsed.data.eventId) {
      return NextResponse.json(
        { status: 'wrong_event', message: 'Ticket belongs to a different event' },
        { status: 400 }
      );
    }

    if (ticket.status === 'revoked') {
      return NextResponse.json(
        { status: 'revoked', message: 'This ticket has been revoked', ticketNumber: ticket.ticket_number },
        { status: 403 }
      );
    }

    const reg = Array.isArray(ticket.registrations) ? ticket.registrations[0] : ticket.registrations;
    if (!reg || reg.status !== 'confirmed') {
      return NextResponse.json(
        { status: 'unpaid', message: 'Registration payment is not confirmed' },
        { status: 402 }
      );
    }

    if (ticket.status === 'used') {
      return NextResponse.json(
        { status: 'already_used', message: 'Ticket has already been checked in', ticketNumber: ticket.ticket_number },
        { status: 409 }
      );
    }

    // Atomic check-in via UNIQUE(ticket_id) on event_checkins
    const { error: checkinErr } = await supabase.from('event_checkins').insert({
      ticket_id: ticket.id,
      event_id: parsed.data.eventId,
      checked_in_by: staff.id,
    });

    if (checkinErr) {
      return NextResponse.json(
        { status: 'already_used', message: 'Ticket has already been checked in', ticketNumber: ticket.ticket_number },
        { status: 409 }
      );
    }

    await supabase.from('tickets').update({ status: 'used' }).eq('id', ticket.id);

    return NextResponse.json({
      status: 'valid',
      message: 'Check-in recorded successfully',
      ticketNumber: ticket.ticket_number,
      registrationCode: reg.registration_code,
      teamName: reg.team_name,
    });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ status: 'unauthorized', message: err.message }, { status: err.status });
    }
    console.error('[POST /api/scanner/verify]', err);
    return NextResponse.json({ status: 'error', message: 'Verification failed' }, { status: 500 });
  }
}
