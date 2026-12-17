import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { publicRoutes } from './src/data/routes.ts'
import { googleReviewsResponse } from './server/google-reviews.ts'
import type { IncomingMessage, ServerResponse } from 'node:http'

// Public indexing is opt-in, while previews remain noindex.
function siteMetadata(indexable: boolean, siteOrigin: string): Plugin {
  return {
    name: 'iv-site-metadata',
    transformIndexHtml(html) {
      if (!indexable) return html;
      return html.replace('content="noindex, nofollow"', 'content="index, follow"').replace(
        '</head>',
        `  <link rel="canonical" href="${siteOrigin}/" />\n    <meta property="og:image" content="${siteOrigin}/marca/horizontal.webp" />\n  </head>`,
      );
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: indexable
        ? `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`
        : 'User-agent: *\nAllow: /\n' });
      if (indexable) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source:
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        publicRoutes.map(path => `  <url><loc>${siteOrigin}${path}</loc></url>`).join('\n') + '\n</urlset>\n' });
    },
  }
}

// Same API contract in dev and preview, without exposing secrets to Vite's client.
function localReviews(settings: Record<string, string>): Plugin {
  const middleware = (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    if (req.url?.split('?')[0] !== '/api/reviews') return next();
    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      if (typeof value === 'string') headers.set(key, value);
      else if (Array.isArray(value)) value.forEach(item => headers.append(key, item));
    }
    void googleReviewsResponse(new Request('http://localhost/api/reviews', {
      method: req.method || 'GET', headers,
    }), settings).then(async response => {
      res.statusCode = response.status;
      response.headers.forEach((value, key) => res.setHeader(key, value));
      res.end(await response.text());
    }).catch(() => {
      res.statusCode = 500;
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ status: 'unavailable' }));
    });
  };
  return {
    name: 'iv-local-reviews-api',
    configureServer(server) { server.middlewares.use(middleware); },
    configurePreviewServer(server) { server.middlewares.use(middleware); },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const indexable = env.VITE_INDEXABLE === 'true';
  const origin = new URL(env.VITE_SITE_URL || 'https://isabella-valoes-site.vercel.app');
  if (origin.protocol !== 'https:' || origin.username || origin.password || origin.pathname !== '/' || origin.search || origin.hash) {
    throw new Error('VITE_SITE_URL deve ser uma origem HTTPS válida, sem caminho.');
  }
  return { plugins: [react(), tailwindcss(), siteMetadata(indexable, origin.origin), localReviews(loadEnv(mode, process.cwd(), 'GOOGLE_'))] };
})
