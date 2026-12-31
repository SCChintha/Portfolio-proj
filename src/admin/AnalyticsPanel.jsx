import { useCallback, useEffect, useMemo, useState } from 'react';
import { BarChart3, Download, Eye, MousePointerClick, RefreshCw, TrendingUp } from 'lucide-react';
import { supabase } from '../lib/supabase';

const RANGES = [
  { days: 7, label: '7D' },
  { days: 14, label: '14D' },
  { days: 30, label: '30D' },
];

function getDayKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function AnalyticsPanel() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [rangeDays, setRangeDays] = useState(14);

  const loadAnalytics = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    setError('');

    try {
      const { data, error: fetchError } = await supabase
        .from('analytics_events')
        .select('id, event_type, path, referrer, created_at')
        .order('created_at', { ascending: false })
        .limit(5000);

      if (fetchError) throw new Error(fetchError.message);
      setEvents(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load analytics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  const stats = useMemo(() => {
    const totalViews = events.filter((e) => e.event_type === 'page_view').length;
    const totalResume = events.filter((e) => e.event_type === 'resume_click').length;
    const todayKey = getDayKey(new Date());

    const dayBuckets = new Map();
    for (let i = rangeDays - 1; i >= 0; i -= 1) {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - i);
      const key = getDayKey(d);
      dayBuckets.set(key, {
        key,
        label: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        shortLabel: d.toLocaleDateString(undefined, { day: 'numeric' }),
        views: 0,
        resumes: 0,
      });
    }

    let todayViews = 0;
    let rangeViews = 0;
    let rangeResumes = 0;
    const referrers = new Map();

    for (const ev of events) {
      const dt = new Date(ev.created_at);
      const key = getDayKey(dt);
      if (ev.event_type === 'page_view' && key === todayKey) todayViews += 1;

      if (dayBuckets.has(key)) {
        const bucket = dayBuckets.get(key);
        if (ev.event_type === 'page_view') {
          bucket.views += 1;
          rangeViews += 1;
        } else if (ev.event_type === 'resume_click') {
          bucket.resumes += 1;
          rangeResumes += 1;
        }
      }

      if (ev.event_type === 'page_view') {
        let source = 'Direct';
        if (ev.referrer) {
          try {
            source = new URL(ev.referrer).hostname.replace(/^www\./, '');
          } catch {
            source = ev.referrer.slice(0, 40);
          }
        }
        referrers.set(source, (referrers.get(source) || 0) + 1);
      }
    }

    const daily = Array.from(dayBuckets.values());
    const maxVal = Math.max(1, ...daily.map((d) => Math.max(d.views, d.resumes)));
    const ctr = totalViews > 0 ? ((totalResume / totalViews) * 100).toFixed(1) : '0.0';
    const topReferrers = Array.from(referrers.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    return {
      totalViews,
      totalResume,
      todayViews,
      rangeViews,
      rangeResumes,
      ctr,
      daily,
      maxVal,
      topReferrers,
    };
  }, [events, rangeDays]);

  if (error) {
    return (
      <div
        role="alert"
        className="rounded-2xl border border-dashed border-amber-300 bg-amber-50/70 p-6 text-sm text-amber-950 dark:border-amber-500/35 dark:bg-amber-500/10 dark:text-amber-200"
      >
        <p className="font-bold">Analytics table is not set up yet</p>
        <p className="mt-1 text-xs leading-relaxed">
          Run <code className="font-mono">supabase/upgrade_v2.sql</code> in Supabase SQL Editor,
          then click <strong>Refresh</strong>. ({error})
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Range & Refresh Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
          {RANGES.map((r) => (
            <button
              key={r.days}
              type="button"
              onClick={() => setRangeDays(r.days)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                rangeDays === r.days
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={loadAnalytics}
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-300 disabled:opacity-60 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
          Refresh Analytics
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <Eye className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            Total Page Views
          </div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-slate-50">
            {loading ? '…' : stats.totalViews}
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            {stats.todayViews} today &bull; {stats.rangeViews} in {rangeDays}d
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <Download className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
            Resume Clicks
          </div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-slate-50">
            {loading ? '…' : stats.totalResume}
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            {stats.rangeResumes} in {rangeDays}d
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <MousePointerClick className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            Resume Click Rate
          </div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-slate-50">
            {loading ? '…' : `${stats.ctr}%`}
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Clicks / total views
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <TrendingUp className="h-4 w-4 text-purple-600 dark:text-purple-400" aria-hidden="true" />
            Total Events Logged
          </div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-slate-50">
            {loading ? '…' : events.length}
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Session-deduplicated views
          </p>
        </div>
      </div>

      {/* Bar Chart Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/80">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-indigo-600 dark:text-teal-400" aria-hidden="true" />
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Page Views &amp; Resume Clicks (Last {rangeDays} Days)
            </h3>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-indigo-500" aria-hidden="true" />
              Page Views
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-teal-400" aria-hidden="true" />
              Resume Clicks
            </span>
          </div>
        </div>

        {loading ? (
          <div className="h-56 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/60" />
        ) : (
          <div className="overflow-x-auto pb-2">
            <div className="flex h-56 min-w-[420px] items-end gap-2 border-b border-slate-200 px-1 pt-6 dark:border-slate-800">
              {stats.daily.map((day) => {
                const viewPct = Math.round((day.views / stats.maxVal) * 100);
                const resumePct = Math.round((day.resumes / stats.maxVal) * 100);

                return (
                  <div
                    key={day.key}
                    title={`${day.label}: ${day.views} views, ${day.resumes} resume clicks`}
                    className="group flex flex-1 flex-col items-center gap-2"
                  >
                    <div className="flex h-44 w-full items-end justify-center gap-1">
                      <div
                        style={{ height: `${day.views > 0 ? Math.max(viewPct, 6) : 2}%` }}
                        className={`w-full max-w-3.5 rounded-t-md transition-all ${
                          day.views > 0
                            ? 'bg-indigo-500 group-hover:bg-indigo-400'
                            : 'bg-slate-200 dark:bg-slate-800'
                        }`}
                      />
                      <div
                        style={{ height: `${day.resumes > 0 ? Math.max(resumePct, 6) : 2}%` }}
                        className={`w-full max-w-3.5 rounded-t-md transition-all ${
                          day.resumes > 0
                            ? 'bg-teal-400 group-hover:bg-teal-300'
                            : 'bg-slate-200/70 dark:bg-slate-800/70'
                        }`}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-slate-600 dark:text-slate-400">
                      {day.shortLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Top Referrers + Recent Events */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/80">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Top Traffic Sources
          </h3>
          {stats.topReferrers.length === 0 ? (
            <p className="text-xs text-slate-600 dark:text-slate-400">
              No page views recorded yet. Visit your public portfolio to start tracking.
            </p>
          ) : (
            <ul className="space-y-3">
              {stats.topReferrers.map(([source, count]) => {
                const pct = stats.totalViews > 0 ? Math.round((count / stats.totalViews) * 100) : 0;
                return (
                  <li key={source} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className="truncate text-slate-800 dark:text-slate-200">{source}</span>
                      <span className="font-mono text-slate-600 dark:text-slate-400">
                        {count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        style={{ width: `${Math.max(pct, 4)}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-teal-400"
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/80">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Recent Events
          </h3>
          {events.length === 0 ? (
            <p className="text-xs text-slate-600 dark:text-slate-400">No events logged yet.</p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {events.slice(0, 8).map((ev) => (
                <li key={ev.id} className="flex items-center justify-between gap-2 py-2.5 text-xs">
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      ev.event_type === 'resume_click'
                        ? 'bg-teal-100 text-teal-800 dark:bg-teal-500/20 dark:text-teal-300'
                        : 'bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-300'
                    }`}
                  >
                    {ev.event_type === 'resume_click' ? 'Resume Click' : 'Page View'}
                  </span>
                  <span className="truncate text-slate-600 dark:text-slate-400">{ev.path}</span>
                  <span className="shrink-0 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                    {new Date(ev.created_at).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
