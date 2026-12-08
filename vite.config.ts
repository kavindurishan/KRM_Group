import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function krmMongoApiPlugin(): Plugin {
  const attachApi = async (middlewares: {
    use: (fn: (req: unknown, res: unknown, next: () => void) => void) => void;
  }) => {
    // @ts-expect-error -- server/app.js is plain ESM JavaScript
    const { createApiApp } = await import('./server/app.js');
    const apiApp = createApiApp();

    middlewares.use((req, res, next) => {
      const url = (req as { url?: string }).url;
      if (url?.startsWith('/api')) {
        apiApp(req, res, next);
        return;
      }
      next();
    });
  };

  return {
    name: 'krm-mongo-api',
    async configureServer(server) {
      await attachApi(server.middlewares);
    },
    async configurePreviewServer(server) {
      await attachApi(server.middlewares);
    },
  };
}

function resolveSiteOrigin(): string {
  const env =
    (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};

  const explicit = env.VITE_SITE_URL?.trim();
  if (explicit) {
    const withProtocol = /^https?:\/\//i.test(explicit) ? explicit : `https://${explicit}`;
    return withProtocol.replace(/\/+$/, '');
  }

  const vercelHost =
    env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_BRANCH_URL || env.VERCEL_URL;

  if (vercelHost?.trim()) {
    return `https://${vercelHost.trim().replace(/^https?:\/\//i, '').replace(/\/+$/, '')}`;
  }

  return '';
}

function krmSocialMetaPlugin(): Plugin {
  return {
    name: 'krm-social-meta',
    transformIndexHtml(html) {
      const siteUrl = resolveSiteOrigin();
      const ogUrlTags = siteUrl
        ? `<meta property="og:url" content="${siteUrl}/" />\n    <link rel="canonical" href="${siteUrl}/" />`
        : '';

      return html
        .replace('<!-- __OG_URL_META__ -->', ogUrlTags)
        .replaceAll('__SITE_URL__', siteUrl);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), krmSocialMetaPlugin(), krmMongoApiPlugin()],
  server: {
    watch: {
      ignored: ['**/server/data/**'],
    },
  },
});
