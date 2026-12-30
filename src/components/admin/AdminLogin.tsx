import { type FormEvent, useState } from 'react';
import { ArrowLeft, Lock, ShieldAlert } from 'lucide-react';
import { verifyIsAdmin } from '../../lib/profileService';
import { isSupabaseConfigured, supabase } from '../../lib/supabase';

interface AdminLoginProps {
  onAuthenticated: (email: string) => void;
  onExit: () => void;
}

export function AdminLogin({ onAuthenticated, onExit }: AdminLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isSupabaseConfigured || !supabase) {
      setError('Supabase is not configured yet. Use Local Preview Mode below or configure .env.local.');
      return;
    }

    setLoading(true);
    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError || !data.user) {
        setError(signInError?.message ?? 'Invalid email or password.');
        return;
      }

      const isAdmin = await verifyIsAdmin(data.user.id);
      if (!isAdmin) {
        await supabase.auth.signOut();
        setError('This account is not authorized as a portfolio administrator.');
        return;
      }

      onAuthenticated(data.user.email ?? email.trim());
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F9FC] px-6 py-12">
      <div className="w-full max-w-md">
        <button
          type="button"
          onClick={onExit}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#697586] transition-colors hover:text-[#142B49]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </button>

        <div className="corporate-card rounded-2xl p-8 sm:p-10">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#142B49] text-white">
            <Lock className="h-5 w-5" />
          </div>

          <h1 className="mt-6 font-heading text-2xl font-bold text-[#142B49]">
            Admin Panel Sign In
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#697586]">
            Sign in with your authorized administrator credentials to manage profile details,
            photographs, hero content, and publishing.
          </p>

          {!isSupabaseConfigured && (
            <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
              <div className="flex items-start gap-2">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <div>
                  <p className="font-semibold">Supabase Not Connected Yet</p>
                  <p className="mt-1">
                    Add <code className="rounded bg-amber-100 px-1">VITE_SUPABASE_URL</code> and{' '}
                    <code className="rounded bg-amber-100 px-1">VITE_SUPABASE_ANON_KEY</code> to{' '}
                    <code className="rounded bg-amber-100 px-1">.env.local</code> and run{' '}
                    <code className="rounded bg-amber-100 px-1">supabase/schema.sql</code> for full
                    cloud persistence and secure authentication.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onAuthenticated('Local Preview Admin')}
                className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-[#142B49] px-4 py-2 text-xs font-semibold text-white hover:bg-[#203F63]"
              >
                Open Admin Panel in Local Preview Mode
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#203F63]"
              >
                Email Address
              </label>
              <input
                id="admin-email"
                type="email"
                required
                disabled={!isSupabaseConfigured}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full rounded-lg border border-[#D8E5F2] bg-[#F7F9FC] px-4 py-3 text-sm text-[#202A35] focus:border-[#4779A8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4779A8]/20 disabled:opacity-60"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#203F63]"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                disabled={!isSupabaseConfigured}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-lg border border-[#D8E5F2] bg-[#F7F9FC] px-4 py-3 text-sm text-[#202A35] focus:border-[#4779A8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4779A8]/20 disabled:opacity-60"
              />
            </div>

            {error && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={!isSupabaseConfigured || loading}
              className="inline-flex w-full items-center justify-center rounded-lg bg-[#142B49] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#203F63] disabled:opacity-50"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
