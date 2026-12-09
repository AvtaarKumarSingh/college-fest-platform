import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireStaffRole, AuthError, logAudit } from '@/lib/auth';
import { createServiceClient } from '@/lib/supabase/server';

const createEventSchema = z.object({
  title: z.string().min(3).max(140),
  slug: z.string().min(3).max(100),
  description: z.string().min(10),
  venue: z.string().min(2).max(120),
  start_time: z.string(),
  end_time: z.string(),
  capacity: z.number().int().min(1),
  fee_paise: z.number().int().min(0).default(0),
  category: z.string().default('competition'),
  status: z.enum(['draft', 'published', 'closed', 'cancelled']).default('draft'),
});

export async function POST(req: NextRequest) {
  try {
    const staff = await requireStaffRole(['super_admin', 'club_coordinator']);
    const body = await req.json();
    const parsed = createEventSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid event payload', details: parsed.error.flatten() }, { status: 400 });
    }

    const supabase = createServiceClient();
    const { data, error } = await supabase.from('events').insert(parsed.data).select().single();
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    await logAudit({
      actorId: staff.id,
      action: 'create_event',
      entityType: 'event',
      entityId: data.id,
      details: { title: data.title, status: data.status },
      ipAddress: req.headers.get('x-forwarded-for') ?? undefined,
    });

    return NextResponse.json({ event: data }, { status: 201 });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    console.error('[POST /api/admin/events]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
