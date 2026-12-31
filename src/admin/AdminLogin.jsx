import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Moon,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { ADMIN_EMAIL, supabase } from '../lib/supabase';

export function AdminLogin({ isDark, onToggleTheme, isConfigured, externalError = '' }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!supabase) {
      setError('Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment.');
      return;
    }

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !password) {
      setError('Please enter both your email and password.');
      return;
    }

    // Immediate client-side check before even sending credentials (DB RLS also enforces this!)
    if (trimmedEmail !== ADMIN_EMAIL) {
      setError('Access denied. Only the authorized portfolio owner email can sign in.');
      return;
    }

    setSubmitting(true);
    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (signInError) {
        throw new Error(signInError.message || 'Invalid email or password.');
      }

      const signedInEmail = (data?.user?.email || '').trim().toLowerCase();
      if (signedInEmail !== ADMIN_EMAIL) {
        await supabase.auth.signOut();
        throw new Error('Access denied. This account is not authorized for admin access.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const displayedError = error || externalError;

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#FAF9F6] px-4 py-12 dark:bg-[#141210]">
      {/* Subtle Editorial Paper-Dot Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-dot-grid absolute inset-0 opacity-60" />
      </div>

      {/* Top Navigation Row */}
      <div className="mb-8 flex w-full max-w-md items-center justify-between">
        <a
          href={import.meta.env.BASE_URL || '/'}
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-[#52525B] transition-colors duration-200 hover:text-[#B45309] dark:text-[#A8A29E] dark:hover:text-[#F59E0B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Portfolio
        </a>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E5E4] bg-white text-[#18181B] shadow-xs transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
        >
          {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md rounded-2xl border border-[#E7E5E4] bg-white p-7 shadow-lg shadow-[#18181B]/5 sm:p-8 dark:border-[#2E2925] dark:bg-[#1C1917] dark:shadow-black/40">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#18181B] text-[#FAF9F6] shadow-xs dark:bg-[#D97706] dark:text-white">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#18181B] dark:text-[#F5F1EA]">
              Admin Sign In
            </h1>
            <p className="text-xs text-[#71717A] dark:text-[#A8A29E]">
              Private portfolio dashboard • Owner access only
            </p>
          </div>
        </div>

        {!isConfigured && (
          <div
            role="status"
            className="mb-5 flex items-start gap-2.5 rounded-xl border border-[#D97706]/35 bg-[#FEF3C7] p-3.5 text-xs leading-relaxed text-[#78350F] dark:border-[#F59E0B]/35 dark:bg-[#D97706]/15 dark:text-[#FCD34D]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309] dark:text-[#F59E0B]" aria-hidden="true" />
            <span>
              <strong>Supabase env vars missing:</strong> Add{' '}
              <code className="font-mono">VITE_SUPABASE_URL</code> and{' '}
              <code className="font-mono">VITE_SUPABASE_ANON_KEY</code> to your{' '}
              <code className="font-mono">.env</code> file (or Vercel Environment Variables), then rebuild.
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#18181B] dark:text-[#D6D3D1]"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="name@example.com"
              className="w-full rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#18181B] placeholder-[#71717A] transition-colors duration-200 focus:border-[#D97706] focus:bg-white focus:outline-none dark:border-[#2E2925] dark:bg-[#141210] dark:text-[#F5F1EA] dark:placeholder-[#78716C] dark:focus:border-[#F59E0B] dark:focus:bg-[#1C1917]"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#18181B] dark:text-[#D6D3D1]"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter your Supabase password"
                className="w-full rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] py-2.5 pr-10 pl-3.5 text-sm text-[#18181B] placeholder-[#71717A] transition-colors duration-200 focus:border-[#D97706] focus:bg-white focus:outline-none dark:border-[#2E2925] dark:bg-[#141210] dark:text-[#F5F1EA] dark:placeholder-[#78716C] dark:focus:border-[#F59E0B] dark:focus:bg-[#1C1917]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-[#71717A] transition-colors hover:text-[#18181B] dark:text-[#A8A29E] dark:hover:text-[#F5F1EA]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {displayedError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-[#DC2626]/30 bg-[#FEF2F2] p-3 text-xs leading-relaxed text-[#B91C1C] dark:border-[#F87171]/30 dark:bg-[#7F1D1D]/20 dark:text-[#FCA5A5]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{displayedError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || !isConfigured}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D97706] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors duration-200 hover:bg-[#B45309] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Verifying...
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" aria-hidden="true" />
                Sign In to Dashboard
              </>
            )}
          </button>
        </form>

        <div className="mt-6 flex items-center gap-2 border-t border-[#E7E5E4] pt-4 text-[11px] text-[#71717A] dark:border-[#2E2925] dark:text-[#A8A29E]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#D97706] dark:text-[#F59E0B]" aria-hidden="true" />
          <span>Protected by Supabase Auth &amp; PostgreSQL Row Level Security.</span>
        </div>
      </div>
    </div>
  );
}
