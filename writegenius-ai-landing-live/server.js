/* WriteGenius AI — tiny local server for the live AI demo.
 *
 * Serves this landing page and proxies the demo's Generate requests to
 * Google Gemini, so the page writes real AI content about any idea.
 *
 * Needs Node 18+ (uses built-in fetch, no npm install needed) and a free
 * Gemini API key from Google AI Studio (aistudio.google.com -> API Keys).
 *
 *   GEMINI_API_KEY=your-key node server.js
 *
 * Then open http://localhost:3000
 *
 * The key stays on the server. It is never sent to the browser and never
 * appears in the page files. Without a key (or without this server) the
 * page still works — the demo falls back to the built-in sample drafts.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const MODEL = 'gemini-3.5-flash-lite';
const API_KEY = process.env.GEMINI_API_KEY || '';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
};

function promptFor(tab, topic) {
  const t = (topic || '').trim();
  if (tab === 'social') {
    return 'Write a short social media post (under 80 words) with 3 to 5 hashtags about: ' + t;
  }
  if (tab === 'email') {
    return 'Write a short professional email (under 150 words) with a subject line about: ' + t;
  }
  return 'Write a short blog post (about 200 words) about: ' + t + '. Put the title on the first line.';
}

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(body);
}

async function handleGenerate(req, res) {
  let raw = '';
  req.on('data', (chunk) => { raw += chunk; });
  req.on('end', async () => {
    let payload = {};
    try { payload = JSON.parse(raw || '{}'); } catch (e) { /* bad JSON -> defaults */ }
    const tab = ['blog', 'social', 'email'].includes(payload.tab) ? payload.tab : 'blog';
    const topic = String(payload.topic || '').trim();
    if (!topic) return sendJson(res, 200, { ok: false, error: 'empty-topic' });
    if (!API_KEY) return sendJson(res, 200, { ok: false, error: 'no-key' });

    const url = 'https://generativelanguage.googleapis.com/v1beta/models/'
      + MODEL + ':generateContent?key=' + encodeURIComponent(API_KEY);
    try {
      const apiRes = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: promptFor(tab, topic) }] }],
          generationConfig: { maxOutputTokens: 1024, temperature: 0.7 },
        }),
      });
      if (!apiRes.ok) {
        return sendJson(res, 200, { ok: false, error: 'api-error', status: apiRes.status });
      }
      const data = await apiRes.json();
      const parts = (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) || [];
      const text = parts.map((p) => p.text || '').join('').trim();
      if (!text) return sendJson(res, 200, { ok: false, error: 'empty-response' });
      return sendJson(res, 200, { ok: true, text });
    } catch (e) {
      return sendJson(res, 200, { ok: false, error: 'network' });
    }
  });
}

function serveStatic(req, res) {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  let filePath = path.join(__dirname, urlPath === '/' ? 'index.html' : urlPath);
  // Block path traversal outside this folder.
  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403); return res.end('Forbidden');
  }
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not found');
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url.split('?')[0] === '/api/generate') {
    return handleGenerate(req, res);
  }
  if (req.method === 'GET') return serveStatic(req, res);
  res.writeHead(405); res.end('Method not allowed');
});

server.listen(PORT, () => {
  console.log('WriteGenius AI live demo running at http://localhost:' + PORT);
  console.log(API_KEY ? 'Gemini key: set (model ' + MODEL + ')' : 'Gemini key: NOT set — demo will show sample drafts until GEMINI_API_KEY is set.');
});
