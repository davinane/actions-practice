import { createServer } from 'node:http';

export function add(a, b) {
  return a + b;
}

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

export function createApp() {
  return createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');

    if (req.method !== 'GET') {
      return sendJson(res, 405, { error: 'Method not allowed' });
    }

    switch (url.pathname) {
      case '/':
        return sendJson(res, 200, { message: 'Hello, GitHub Actions!' });

      case '/health':
        return sendJson(res, 200, { status: 'ok' });

      case '/api/add': {
        const a = url.searchParams.get('a');
        const b = url.searchParams.get('b');
        if (a === null || b === null || a.trim() === '' || b.trim() === '' ||
            !Number.isFinite(Number(a)) || !Number.isFinite(Number(b))) {
          return sendJson(res, 400, { error: 'Provide two valid numbers: a and b' });
        }
        const result = add(Number(a), Number(b));
        if (!Number.isFinite(result)) {
          return sendJson(res, 400, { error: 'Result is outside the supported range' });
        }
        return sendJson(res, 200, { result });
      }

      default:
        return sendJson(res, 404, { error: 'Route not found' });
    }
  });
}
