import { createAuthServerClient, createServiceClient } from './supabase/server';

export type StaffRole = 'super_admin' | 'club_coordinator' | 'volunteer';

export interface StaffSession {
  id: string;
  email: string;
  full_name: string;
  role: StaffRole;
  assigned_event_ids: string[];
}

export async function getStaffSession(): Promise<StaffSession | null> {
  const supabase = await createAuthServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) return null;

  const service = createServiceClient();
  const { data: staff, error: staffError } = await service
    .from('staff_users')
    .select('id, email, full_name, role, is_active')
    .eq('id', user.id)
    .single();

  if (staffError || !staff || !staff.is_active) return null;

  const { data: assignments } = await service
    .from('staff_event_assignments')
    .select('event_id')
    .eq('staff_id', staff.id);

  return {
    id: staff.id,
    email: staff.email,
    full_name: staff.full_name,
    role: staff.role as StaffRole,
    assigned_event_ids: (assignments ?? []).map((a) => a.event_id),
  };
}

export async function requireStaffRole(
  allowedRoles: StaffRole[],
  eventId?: string
): Promise<StaffSession> {
  const session = await getStaffSession();
  if (!session) {
    throw new AuthError('Unauthorized: Please sign in', 401);
  }
  if (!allowedRoles.includes(session.role)) {
    throw new AuthError('Forbidden: Insufficient permissions', 403);
  }
  if (
    eventId &&
    session.role !== 'super_admin' &&
    !session.assigned_event_ids.includes(eventId)
  ) {
    throw new AuthError('Forbidden: Not assigned to this event', 403);
  }
  return session;
}

export class AuthError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function logAudit(params: {
  actorId: string | null;
  action: string;
  entityType: string;
  entityId: string;
  details?: Record<string, unknown>;
  ipAddress?: string;
}) {
  const service = createServiceClient();
  await service.from('audit_logs').insert({
    actor_id: params.actorId,
    action: params.action,
    entity_type: params.entityType,
    entity_id: params.entityId,
    details: params.details ?? null,
    ip_address: params.ipAddress ?? null,
  });
}
