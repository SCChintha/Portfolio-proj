import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

/**
 * Admin email allowed to access the private Admin Panel.
 * Real security is enforced at the database layer by Supabase RLS (`public.is_admin()`).
 */
export const ADMIN_EMAIL = (
  import.meta.env.VITE_ADMIN_EMAIL || 'saicharan.chintha2889@gmail.com'
)
  .trim()
  .toLowerCase();

/**
 * True only when both VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are configured
 * (and not still set to `.env.example` placeholder strings).
 */
export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    /^https:\/\/.+\.supabase\.co/i.test(supabaseUrl) &&
    !supabaseUrl.includes('YOUR_PROJECT_REF') &&
    !supabaseAnonKey.includes('YOUR_SUPABASE_ANON'),
);

/**
 * Guardrail: prevents accidentally leaking a Supabase `service_role` secret key
 * into frontend env variables.
 */
function looksLikeServiceRoleKey(key) {
  if (!key) return false;
  if (key.startsWith('sb_secret_')) return true;
  if (!key.startsWith('eyJ')) return false;
  try {
    const payloadSegment = key.split('.')[1];
    if (!payloadSegment) return false;
    const base64 = payloadSegment.replace(/-/g, '+').replace(/_/g, '/');
    const json = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, '='));
    const parsed = JSON.parse(json);
    return parsed?.role === 'service_role';
  } catch {
    return false;
  }
}

const isSafeKey = isSupabaseConfigured && !looksLikeServiceRoleKey(supabaseAnonKey);

if (isSupabaseConfigured && !isSafeKey) {
  console.error(
    '[Supabase] Refusing to initialize client: VITE_SUPABASE_ANON_KEY appears to be a service_role key. ' +
      'Use only the public anon key in frontend env vars.',
  );
}

/**
 * Shared Supabase client (null when env vars are missing so the UI renders a
 * clean setup message instead of crashing to a blank page).
 */
export const supabase = isSafeKey
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    })
  : null;
