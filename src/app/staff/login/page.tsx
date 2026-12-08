'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';

export default function StaffLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createBrowserSupabaseClient();
    const { error: authErr } = await supabase.auth.signInWithPassword({ email, password });

    if (authErr) {
      setError(authErr.message);
      setLoading(false);
      return;
    }

    router.push('/admin');
    router.refresh();
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0d0914]/90 backdrop-blur-md p-8 shadow-[0_0_50px_rgba(251,34,158,0.12)]">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#fb229e]">
          Ignitia 2026 Portal
        </p>
        <h1 className="mt-2 font-calistoga text-3xl text-white">Staff Sign In</h1>
        <p className="mt-1.5 text-sm text-white/65">
          For Super Admins, Club Coordinators, and Event Volunteers.
        </p>

        {error && (
          <div className="mt-5 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-6 space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-white/70">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="staff@ignitia.in"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#fb229e] focus:outline-none focus:ring-1 focus:ring-[#fb229e]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-white/70">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#fb229e] focus:outline-none focus:ring-1 focus:ring-[#fb229e]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-[#fb229e] to-[#e7581f] px-4 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-[#fb229e]/20 transition hover:brightness-110 disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
