import { NextResponse } from 'next/server';
import { requireStaffRole, AuthError } from '@/lib/auth';
import { createServiceClient } from '@/lib/supabase/server';

export async function GET() {
  try {
    const staff = await requireStaffRole(['super_admin', 'club_coordinator']);
    const supabase = createServiceClient();

    let eventsQuery = supabase.from('events').select('id, title, slug, status, capacity, registered_count, fee_paise, start_time');
    if (staff.role !== 'super_admin' && staff.assigned_event_ids.length > 0) {
      eventsQuery = eventsQuery.in('id', staff.assigned_event_ids);
    }

    const [{ data: events }, { count: totalRegistrations }, { count: totalCheckins }] = await Promise.all([
      eventsQuery.order('start_time', { ascending: true }),
      supabase.from('registrations').select('*', { count: 'exact', head: true }).eq('status', 'confirmed'),
      supabase.from('event_checkins').select('*', { count: 'exact', head: true }),
    ]);

    return NextResponse.json({
      staff: { fullName: staff.full_name, role: staff.role },
      stats: {
        totalEvents: events?.length ?? 0,
        totalConfirmedRegistrations: totalRegistrations ?? 0,
        totalCheckins: totalCheckins ?? 0,
      },
      events: events ?? [],
    });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json({ error: 'Failed to load overview' }, { status: 500 });
  }
}
