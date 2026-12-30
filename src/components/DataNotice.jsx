import { AlertCircle, Database, RefreshCw } from 'lucide-react';

/**
 * Clean inline status card shown when a live Supabase section is unconfigured,
 * fails to load, or currently has zero published entries.
 */
export function DataNotice({ variant = 'empty', title, message, onRetry }) {
  const isError = variant === 'error';
  const isSetup = variant === 'setup';

  const borderClass = isError
    ? 'border-rose-300 bg-rose-50/70 dark:border-rose-500/35 dark:bg-rose-500/10'
    : isSetup
      ? 'border-amber-300 bg-amber-50/70 dark:border-amber-500/35 dark:bg-amber-500/10'
      : 'border-slate-300 bg-white dark:border-slate-800 dark:bg-slate-900/70';

  const iconClass = isError
    ? 'text-rose-600 dark:text-rose-400'
    : isSetup
      ? 'text-amber-700 dark:text-amber-300'
      : 'text-indigo-600 dark:text-teal-400';

  return (
    <div
      role={isError ? 'alert' : 'status'}
      className={`flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed p-6 sm:flex-row sm:items-center ${borderClass}`}
    >
      <div className="flex items-start gap-3">
        {isError ? (
          <AlertCircle className={`mt-0.5 h-5 w-5 shrink-0 ${iconClass}`} aria-hidden="true" />
        ) : (
          <Database className={`mt-0.5 h-5 w-5 shrink-0 ${iconClass}`} aria-hidden="true" />
        )}
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{title}</h4>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {message}
          </p>
        </div>
      </div>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-teal-400/60"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Retry
        </button>
      )}
    </div>
  );
}
