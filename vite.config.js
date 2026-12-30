import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __dirname = dirname(fileURLToPath(import.meta.url));

/**
 * Lets `/admin` and `/admin/` serve `admin.html` cleanly during `npm run dev`
 * and `npm run preview`, matching the rewrite rules in `vercel.json` and `public/_redirects`.
 */
function adminRewritePlugin() {
  const rewriteMiddleware = (req, _res, next) => {
    if (req.url) {
      const [pathname, search] = req.url.split('?');
      if (pathname === '/admin' || pathname === '/admin/') {
        req.url = `/admin.html${search ? `?${search}` : ''}`;
      }
    }
    next();
  };

  return {
    name: 'admin-route-rewrite',
    configureServer(server) {
      server.middlewares.use(rewriteMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewriteMiddleware);
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_');

  return {
    plugins: [react(), tailwindcss(), adminRewritePlugin()],
    // Uses VITE_BASE_PATH when deploying to a subpath like GitHub Pages (/repo-name/),
    // and defaults to '/' for Vercel, Netlify, and local development.
    base: env.VITE_BASE_PATH || '/',
    build: {
      outDir: 'dist',
      sourcemap: false,
      rollupOptions: {
        input: {
          main: resolve(__dirname, 'index.html'),
          admin: resolve(__dirname, 'admin.html'),
        },
      },
    },
  };
});
