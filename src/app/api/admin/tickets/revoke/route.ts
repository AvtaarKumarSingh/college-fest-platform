import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireStaffRole, AuthError, logAudit } from '@/lib/auth';
import { createServiceClient } from '@/lib/supabase/server';

const revokeSchema = z.object({
  ticketNumber: z.string().min(4),
  reason: z.string().min(3).max(300),
});

export async function POST(req: NextRequest) {
  try {
    const staff = await requireStaffRole(['super_admin']);
    const body = await req.json();
    const parsed = revokeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    const supabase = createServiceClient();
    const { data: ticket, error } = await supabase
      .from('tickets')
      .update({
        status: 'revoked',
        revoked_at: new Date().toISOString(),
        revoked_reason: parsed.data.reason,
      })
      .eq('ticket_number', parsed.data.ticketNumber.trim())
      .select('id, ticket_number')
      .single();

    if (error || !ticket) {
      return NextResponse.json({ error: 'Ticket not found' }, { status: 404 });
    }

    await logAudit({
      actorId: staff.id,
      action: 'revoke_ticket',
      entityType: 'ticket',
      entityId: ticket.id,
      details: { ticketNumber: ticket.ticket_number, reason: parsed.data.reason },
      ipAddress: req.headers.get('x-forwarded-for') ?? undefined,
    });

    return NextResponse.json({ revoked: true, ticketNumber: ticket.ticket_number });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json({ error: 'Failed to revoke ticket' }, { status: 500 });
  }
}
