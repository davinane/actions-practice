import assert from 'node:assert/strict';
import { once } from 'node:events';
import { after, before, test } from 'node:test';
import { add, createApp } from '../src/app.js';

let server;
let baseUrl;

before(async () => {
  server = createApp();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server?.listening) {
    await new Promise((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    });
  }
});

test('add returns the sum of two numbers', () => {
  assert.equal(add(2, 3), 5);
  assert.equal(add(-2, 3), 1);
});

test('GET / returns a greeting', async () => {
  const response = await fetch(baseUrl);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { message: 'Hello, GitHub Actions!' });
});

test('GET /health reports a healthy API', async () => {
  const response = await fetch(`${baseUrl}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: 'ok' });
});

test('GET /api/add returns the correct result', async () => {
  const response = await fetch(`${baseUrl}/api/add?a=7&b=5`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { result: 12 });
});

test('GET /api/add rejects invalid or missing numbers', async () => {
  for (const query of ['a=hello&b=5', 'a=7', 'a=&b=5', 'a=1e308&b=1e308']) {
    const response = await fetch(`${baseUrl}/api/add?${query}`);
    assert.equal(response.status, 400);
    assert.equal(typeof (await response.json()).error, 'string');
  }
});

test('unknown routes return 404', async () => {
  const response = await fetch(`${baseUrl}/missing`);
  assert.equal(response.status, 404);
  await response.json();
});

test('unsupported methods return 405', async () => {
  const response = await fetch(baseUrl, { method: 'POST' });
  assert.equal(response.status, 405);
  await response.json();
});
