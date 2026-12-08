'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    const supabase = createBrowserSupabaseClient();
    supabase.auth.signOut().finally(() => {
      router.push('/staff/login');
    });
  }, [router]);

  return (
    <div className="py-20 text-center text-sm text-zinc-600">
      Signing out...
    </div>
  );
}
