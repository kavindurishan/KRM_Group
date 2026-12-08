import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { createApiApp } from './app.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.resolve(__dirname, '../dist');

const app = createApiApp();
const port = Number(process.env.PORT || 5000);

// Serve built Vite frontend in production when dist/ exists
if (fs.existsSync(distPath)) {
  const indexHtmlPath = path.join(distPath, 'index.html');
  const rawIndexHtml = fs.existsSync(indexHtmlPath)
    ? fs.readFileSync(indexHtmlPath, 'utf8')
    : null;

  app.use(express.static(distPath, { index: false }));
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api') && rawIndexHtml) {
      const protoHeader = req.headers['x-forwarded-proto'];
      const proto = Array.isArray(protoHeader)
        ? protoHeader[0]
        : (protoHeader || req.protocol || 'https').split(',')[0].trim();
      const host = req.get('host');
      const html = host
        ? rawIndexHtml.replaceAll('content="/og-image.png"', `content="${proto}://${host}/og-image.png"`)
        : rawIndexHtml;
      res.type('html').send(html);
      return;
    }
    next();
  });
}

app.listen(port, () => {
  console.log(`KRM Group API & Server running at http://localhost:${port}`);
});
