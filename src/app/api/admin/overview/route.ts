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

    const [
      { data: events },
      { count: totalRegistrations },
      { count: totalCheckins },
      staffRes,
    ] = await Promise.all([
      eventsQuery.order('start_time', { ascending: true }),
      supabase.from('registrations').select('*', { count: 'exact', head: true }).eq('status', 'confirmed'),
      supabase.from('event_checkins').select('*', { count: 'exact', head: true }),
      staff.role === 'super_admin'
        ? supabase
            .from('staff_users')
            .select('id, email, full_name, role, is_active, staff_event_assignments(events(id, title, slug))')
            .in('role', ['club_coordinator', 'volunteer'])
            .order('role', { ascending: true })
            .order('full_name', { ascending: true })
        : Promise.resolve({ data: [] }),
    ]);

    const staffDirectory = (staffRes.data ?? []).map((member: {
      id: string;
      email: string;
      full_name: string;
      role: string;
      is_active: boolean;
      staff_event_assignments?: Array<{ events: { id: string; title: string; slug: string } | Array<{ id: string; title: string; slug: string }> | null }>;
    }) => ({
      id: member.id,
      email: member.email,
      full_name: member.full_name,
      role: member.role,
      is_active: member.is_active,
      assigned_events: (member.staff_event_assignments ?? [])
        .map((a) => (Array.isArray(a.events) ? a.events[0] : a.events))
        .filter((e): e is { id: string; title: string; slug: string } => Boolean(e)),
    }));

    return NextResponse.json({
      staff: { fullName: staff.full_name, role: staff.role },
      stats: {
        totalEvents: events?.length ?? 0,
        totalConfirmedRegistrations: totalRegistrations ?? 0,
        totalCheckins: totalCheckins ?? 0,
      },
      events: events ?? [],
      staffDirectory,
    });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json({ error: 'Failed to load overview' }, { status: 500 });
  }
}
