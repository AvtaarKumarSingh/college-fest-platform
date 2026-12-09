import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createServiceClient } from '@/lib/supabase/server';
import { checkRateLimit } from '@/lib/rate-limit';

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(160),
  subject: z.string().min(3).max(160),
  message: z.string().min(10).max(2000),
});

export async function POST(req: NextRequest) {
  const ip = req.headers.get('cf-connecting-ip') ?? 'unknown';
  if (!checkRateLimit(`contact:${ip}`, 5, 60_000).allowed) {
    return NextResponse.json({ error: 'Too many messages. Please wait.' }, { status: 429 });
  }

  const body = await req.json();
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid form fields' }, { status: 400 });
  }

  const supabase = createServiceClient();
  const { error } = await supabase.from('contact_messages').insert(parsed.data);
  if (error) {
    return NextResponse.json({ error: 'Failed to save message' }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
