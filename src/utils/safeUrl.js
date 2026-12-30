import { resolveAssetPath } from './assets';

/**
 * Validates URLs entered via the Admin Panel so only `https:`, `http:`,
 * or safe relative asset paths are placed into `href` / `src` attributes.
 * Blocks `javascript:`, `vbscript:`, and `data:` URIs.
 *
 * @param {string} raw
 * @returns {string}
 */
export function sanitizeUrl(raw) {
  if (!raw || typeof raw !== 'string') return '';
  const value = raw.trim();
  if (!value) return '';

  if (/^https?:\/\//i.test(value)) {
    try {
      const parsed = new URL(value);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : '';
    } catch {
      return '';
    }
  }

  // Reject any other explicit URI scheme (e.g. javascript:, data:, file:)
  if (/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(value)) {
    return '';
  }

  return resolveAssetPath(value);
}
