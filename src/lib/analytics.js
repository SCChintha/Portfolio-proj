import { supabase } from './supabase';

const SESSION_PV_KEY = 'portfolio_pv_logged_v1';

/**
 * Records a page view once per browser tab session so refreshes / StrictMode
 * do not artificially inflate counts. Fire-and-forget: never blocks rendering.
 */
export function trackPageView() {
  if (!supabase || typeof window === 'undefined') return;

  try {
    if (window.sessionStorage.getItem(SESSION_PV_KEY) === '1') return;
    window.sessionStorage.setItem(SESSION_PV_KEY, '1');
  } catch {
    // Continue even if sessionStorage is restricted
  }

  const path = (window.location.pathname || '/').slice(0, 200);
  const referrer = (document.referrer || '').slice(0, 500);

  // Do NOT chain .select() — anon visitors only have INSERT permission on analytics_events.
  supabase
    .from('analytics_events')
    .insert([{ event_type: 'page_view', path, referrer }])
    .then(({ error }) => {
      if (error) {
        // Silently ignore before upgrade_v2.sql is run or when blocked by extensions
      }
    });
}

/**
 * Records a resume download / open click. Fire-and-forget.
 */
export function trackResumeClick() {
  if (!supabase || typeof window === 'undefined') return;

  const path = (window.location.pathname || '/').slice(0, 200);

  supabase
    .from('analytics_events')
    .insert([{ event_type: 'resume_click', path, referrer: '' }])
    .then(({ error }) => {
      if (error) {
        // Silently ignore before upgrade_v2.sql is run
      }
    });
}
