import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const ALLOWED_STATIC = new Set(['/index.html', '/favicon.svg', '/qr.svg']);

app.use((req, res, next) => {
  if (req.method === 'GET' || req.method === 'HEAD') {
    if (ALLOWED_STATIC.has(req.path)) {
      return res.sendFile(path.join(__dirname, req.path.slice(1)));
    }
  }
  next();
});

app.use((req, res) => {
  if (req.method === 'GET' || req.method === 'HEAD') {
    return res.sendFile(path.join(__dirname, 'index.html'));
  }
  res.status(404).end();
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
