import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function krmMongoApiPlugin(): Plugin {
  return {
    name: 'krm-mongo-api',
    async configureServer(server) {
      // @ts-expect-error -- server/app.js is plain ESM JavaScript
      const { createApiApp } = await import('./server/app.js');
      const apiApp = createApiApp();

      server.middlewares.use((req, res, next) => {
        const url = (req as { url?: string }).url;
        if (url?.startsWith('/api')) {
          apiApp(req, res, next);
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), krmMongoApiPlugin()],
});
