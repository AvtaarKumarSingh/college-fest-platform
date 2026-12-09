import { NextRequest, NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  const cronSecret = process.env.CRON_SECRET?.trim();
  const providedSecret =
    req.headers.get('x-cron-secret')?.trim() ||
    req.headers.get('authorization')?.replace(/^Bearer\s+/i, '').trim();

  if (!cronSecret || providedSecret !== cronSecret) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const supabase = createServiceClient();
    const now = new Date().toISOString();

    const { data, error } = await supabase
      .from('registrations')
      .update({ status: 'expired', updated_at: now })
      .eq('status', 'pending_payment')
      .lt('pending_expires_at', now)
      .select('id');

    if (error) {
      console.error('[cron/expire-pending]', error);
      return NextResponse.json({ error: 'Failed to expire pending registrations' }, { status: 500 });
    }

    return NextResponse.json({ expiredCount: data?.length ?? 0 });
  } catch (err) {
    console.error('[cron/expire-pending]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
