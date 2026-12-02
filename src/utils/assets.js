/**
 * Resolves relative paths from `public/` against Vite's `BASE_URL`
 * so assets work cleanly at both `/` (Vercel/Netlify) and `/repo-name/` (GitHub Pages).
 *
 * @param {string} path
 * @returns {string}
 */
export function resolveAssetPath(path) {
  if (!path) return '';
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('mailto:') || path.startsWith('data:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${cleanBase}${cleanPath}`;
}
