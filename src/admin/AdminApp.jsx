import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { ADMIN_EMAIL, isSupabaseConfigured, supabase } from '../lib/supabase';
import { AdminDashboard } from './AdminDashboard';
import { AdminLogin } from './AdminLogin';

function getInitialTheme() {
  if (typeof document === 'undefined') return false;
  return document.documentElement.classList.contains('dark');
}

export function AdminApp() {
  const [isDark, setIsDark] = useState(getInitialTheme);
  const [session, setSession] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(Boolean(supabase));
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);

    try {
      localStorage.setItem('portfolio-theme-editorial', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#141210' : '#FAF9F6');
    }
  }, [isDark]);

  useEffect(() => {
    if (!supabase) {
      setCheckingAuth(false);
      return undefined;
    }

    let active = true;

    const enforceAdminSession = async (nextSession) => {
      if (!active) return;
      if (!nextSession) {
        setSession(null);
        setCheckingAuth(false);
        return;
      }

      const signedInEmail = (nextSession.user?.email || '').trim().toLowerCase();
      if (signedInEmail !== ADMIN_EMAIL) {
        await supabase.auth.signOut();
        if (active) {
          setSession(null);
          setAuthError('Access denied. This admin panel is restricted to the portfolio owner.');
          setCheckingAuth(false);
        }
        return;
      }

      setAuthError('');
      setSession(nextSession);
      setCheckingAuth(false);
    };

    supabase.auth
      .getSession()
      .then(({ data }) => enforceAdminSession(data?.session || null))
      .catch(() => {
        if (active) {
          setSession(null);
          setCheckingAuth(false);
        }
      });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      enforceAdminSession(nextSession);
    });

    return () => {
      active = false;
      listener?.subscription?.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
  };

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] text-[#18181B] dark:bg-[#141210] dark:text-[#F5F1EA]">
        <div className="flex items-center gap-2.5 text-sm font-medium">
          <Loader2 className="h-5 w-5 animate-spin text-[#D97706]" aria-hidden="true" />
          Checking admin session...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#18181B] transition-colors duration-200 dark:bg-[#141210] dark:text-[#F5F1EA]">
      {session ? (
        <AdminDashboard
          user={session.user}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onLogout={handleLogout}
        />
      ) : (
        <AdminLogin
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          isConfigured={isSupabaseConfigured && Boolean(supabase)}
          externalError={authError}
        />
      )}
    </div>
  );
}

export default AdminApp;
