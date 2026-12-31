import { AlertCircle, Database, RefreshCw } from 'lucide-react';

/**
 * Clean inline status card styled in the Warm Editorial palette.
 */
export function DataNotice({ variant = 'empty', title, message, onRetry }) {
  const isError = variant === 'error';
  const isSetup = variant === 'setup';

  const borderClass = isError
    ? 'border-[#DC2626]/35 bg-[#FEF2F2] dark:border-[#991B1B]/60 dark:bg-[#2A1715]'
    : isSetup
      ? 'border-[#D97706]/40 bg-[#FEF3C7]/60 dark:border-[#B45309]/60 dark:bg-[#292218]'
      : 'border-[#E7E5E4] bg-white dark:border-[#2E2925] dark:bg-[#1C1917]';

  const iconClass = isError
    ? 'text-[#B91C1C] dark:text-[#FCA5A5]'
    : isSetup
      ? 'text-[#B45309] dark:text-[#FBBF24]'
      : 'text-[#D97706] dark:text-[#F59E0B]';

  return (
    <div
      role={isError ? 'alert' : 'status'}
      className={`flex flex-col items-start justify-between gap-4 rounded-2xl border p-6 shadow-[0_1px_2px_rgba(24,24,27,0.04)] sm:flex-row sm:items-center ${borderClass}`}
    >
      <div className="flex items-start gap-3">
        {isError ? (
          <AlertCircle className={`mt-0.5 h-5 w-5 shrink-0 ${iconClass}`} aria-hidden="true" />
        ) : (
          <Database className={`mt-0.5 h-5 w-5 shrink-0 ${iconClass}`} aria-hidden="true" />
        )}
        <div>
          <h4 className="font-sans text-sm font-semibold text-[#18181B] dark:text-[#F5F1EA]">
            {title}
          </h4>
          <p className="mt-1 text-xs leading-relaxed text-[#71717A] dark:text-[#A8A29E]">
            {message}
          </p>
        </div>
      </div>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2 text-xs font-semibold text-[#18181B] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] dark:border-[#3A342E] dark:bg-[#24201C] dark:text-[#F5F1EA] dark:hover:bg-[#2E261C]"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Retry
        </button>
      )}
    </div>
  );
}
